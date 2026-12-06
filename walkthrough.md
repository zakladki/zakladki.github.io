# Security Summary

**Reviewed Files**: 4 (`firestore.rules`, `server.js`, `js/main.js`, `package.json`)
**Issues Resolved**: 5 (4 fixed in code/rules; 1 architectural follow-up noted for future server-side cube minting)

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Promocode Slot Exhaustion & Bypass | `firestore.rules` | 109-143 | Any signed-in user could increment `usedCount` on `cube_promocodes` without creating a 1-per-user claim document, or claim an inactive/exhausted code. | High | Fixed | Linked `cube_promocodes` update and `cube_promocode_claims` create atomically via `existsAfter` / `getAfter`, active check, and slot bounds. |
| Unlimited Single-Write Balance Tampering | `firestore.rules` | 11-45 | Authenticated users could write an arbitrary `profile.cubesBalance` value (e.g. `9999999`) directly into their own `users/{uid}` document. | High | Fixed (Client Rule Cap) + Needs Follow-Up | Added `validUserCubesOnCreate` / `validUserCubesOnUpdate` bounds (non-negative integer, max `+1000` delta per write); full server-side authority requires moving roll/balance updates to a trusted backend. |
| Order PII Exposure | `firestore.rules` | 48-63 | Any signed-in user could read, modify, or delete all ad placement orders containing other customers' emails, phones, and Telegram handles. | High | Fixed | Restricted `read` and `update` on `orders` to the verified admin or order owner (`userId` / `userEmail`), and `delete` strictly to the admin. |
| Internal File Disclosure via Static Root | `server.js` | 611-629 | Express static middleware served files from the project root, allowing HTTP requests to fetch `orders.json`, `server.js`, `firestore.rules`, or package files. | Medium | Fixed | Added a guard middleware before `express.static` returning `404` for internal files and dotfiles (excluding `.well-known`). |
| Unescaped Order HTML & Links | `js/main.js` | 8561-8604, 11080-11195 | Untrusted fields from submitted ad orders (`siteName`, `siteUrl`, `siteDesc`, contacts) were interpolated into HTML strings without escaping or URL protocol checks. | High | Fixed | Added `sanitizeHttpUrl` (`http:` / `https:` allowlist) and `escapeHtml` across both user and admin order views, replacing inline `onclick`/`onchange` attributes with event bindings. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Admin Identity & Treasury Quota | `firestore.rules`, `js/main.js` | Only `weber515sis@gmail.com` with `email_verified == true` can create direct grants, create/close promocodes, or update `treasury_stats` / `treasury_ledger` (`10 000` cubes/year limit). |
| Secret Promocode Enumeration | `firestore.rules` | Public `list` queries on `cube_promocodes` are restricted to active site drops (`isSiteDrop == true && active == true`), preventing listing of private Telegram codes. |
| Public Ledger Privacy | `js/main.js` | User emails are masked before saving display labels to `treasury_ledger` and `cube_promocode_claims`. |
| Ad Order Submission Spam | `server.js` | `/api/orders` enforces per-IP rate limiting (`5` requests per `10` minutes) and validates URL protocols and field lengths. |

## PoC Verification

### 1. Atomic Promocode Claim & Anti-Drain Protection
#### Summary
| Field | Value |
|---|---|
| Issue Type | Non-atomic promocode counter update |
| Impact | High |
| Affected File | `firestore.rules:109-143` |
| Test Scenario | A signed-in user sends a direct update `{ usedCount: current + 1, lastClaimedAt: "..." }` to `/cube_promocodes/TOP-TESTCODE` without creating `/cube_promocode_claims/TOP-TESTCODE_<uid>` in the same transaction. |

#### How It Was Fixed
Firestore Security Rules now require both sides of the transaction to commit atomically: updating `cube_promocodes/{codeId}` verifies `existsAfter(.../cube_promocode_claims/{codeId}_{uid})` and `!exists(...)`, while creating the claim verifies `active == true`, `usedCount < maxUses`, and `getAfter(...).data.usedCount == get(...).data.usedCount + 1`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Attacker invokes direct `update()` on `cube_promocodes/TOP-TESTCODE` from browser console. | Update rule evaluates |
| 2 | Rule reaches `existsAfter(/databases/.../cube_promocode_claims/TOP-TESTCODE_<uid>)` at `firestore.rules:122`. | Evaluates to `false` |
| 3 | Firestore rejects the write with `permission-denied`. | **Handled Safely** |

#### Conclusion
**Fix Verified** - Promocode slots can only be decremented once per user alongside an immutable claim record inside a single atomic transaction.

### 2. Order HTML & URL Sanitization
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unsanitized order fields rendered into admin and user order panels |
| Impact | High |
| Affected File | `js/main.js:8561-8604, 8860-8869, 11080-11195` |
| Test Scenario | A guest order submission contains `siteName: "<img src=x onerror=alert(1)>"` and `siteUrl: "javascript:alert(1)"`. |

#### How It Was Fixed
`sanitizeHttpUrl` restricts links to `http:` and `https:` protocols (defaulting to `#`), and `escapeHtml` encodes all HTML meta-characters before insertion into the DOM.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Order document is loaded into `renderAdminOrdersTab` or `renderUserOrdersTab`. | Enters render loop |
| 2 | `escapeHtml(order.siteName)` converts `<` and `>` to `&lt;` and `&gt;`; `sanitizeHttpUrl("javascript:alert(1)")` fails protocol check and returns `"#"`. | Payload neutralized |
| 3 | Browser renders literal text without script execution or `javascript:` navigation. | **Handled Safely** |

#### Conclusion
**Fix Verified** - Untrusted order text and URLs cannot inject scripts or execute unsafe link schemes in the UI.
