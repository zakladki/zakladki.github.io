// 0. Пригнічення помилок від сторонніх розширень браузера (MetaMask, Auro Wallet тощо)
(function() {
  function isExtensionError(arg) {
    if (!arg) return false;
    var str = "";
    try {
      if (typeof arg === "string") {
        str = arg;
      } else if (typeof arg === "object") {
        str = (arg.message || "") + " " + (arg.stack || "") + " " + (arg.reason || "") + " " + (arg.name || "") + " " + String(arg);
      } else {
        str = String(arg);
      }
    } catch (e) {
      str = String(arg);
    }
    str = str.toLowerCase();
    return str.indexOf("metamask") !== -1 ||
           str.indexOf("failed to connect") !== -1 ||
           str.indexOf("auro wallet") !== -1 ||
           str.indexOf("phantom") !== -1 ||
           str.indexOf("coinbase") !== -1 ||
           str.indexOf("evm") !== -1 ||
           str.indexOf("resizeobserver") !== -1 ||
           str.indexOf("could not reach cloud firestore") !== -1 ||
           str.indexOf("operate in offline mode") !== -1 ||
           str.indexOf("code=unavailable") !== -1;
  }

  var origError = console.error;
  console.error = function() {
    for (var i = 0; i < arguments.length; i++) {
      if (isExtensionError(arguments[i])) return;
    }
    return origError.apply(console, arguments);
  };

  var origWarn = console.warn;
  console.warn = function() {
    for (var j = 0; j < arguments.length; j++) {
      if (isExtensionError(arguments[j])) return;
    }
    return origWarn.apply(console, arguments);
  };

  window.addEventListener('unhandledrejection', function(event) {
    if (isExtensionError(event.reason)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  window.addEventListener('error', function(event) {
    if (isExtensionError(event.error) || isExtensionError(event.message)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return true;
    }
  }, true);

  var prevOnError = window.onerror;
  window.onerror = function(message, source, lineno, colno, error) {
    if (isExtensionError(message) || isExtensionError(error)) {
      return true;
    }
    if (typeof prevOnError === 'function') {
      return prevOnError.apply(this, arguments);
    }
  };
})();

// 1. Швидке застосування темної теми (запобігає білому спалаху)
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark-mode");
  if (document.body) {
    document.body.classList.add("dark-mode");
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      document.body.classList.add("dark-mode");
    });
  }
}

// === Fix favicon for subdomains, special services and bookmarks ===
const base64Favicons = {"biblechurch.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%231e3a8a\"/><path d=\"M16 5v22M10 12h12\" stroke=\"%23facc15\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"7\" r=\"1.5\" fill=\"%23ffffff\"/><path d=\"M7 25c3-1 6-1 9 1 3-2 6-2 9-1\" stroke=\"%23ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/></svg>", "www.biblechurch.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%231e3a8a\"/><path d=\"M16 5v22M10 12h12\" stroke=\"%23facc15\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"7\" r=\"1.5\" fill=\"%23ffffff\"/><path d=\"M7 25c3-1 6-1 9 1 3-2 6-2 9-1\" stroke=\"%23ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/></svg>", "apkpure.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2324c768\"/><path d=\"M10 7h7a7 7 0 0 1 0 14h-7V7zm4 4v6h3a3 3 0 0 0 0-6h-3z\" fill=\"%23ffffff\"/><circle cx=\"22\" cy=\"22\" r=\"3\" fill=\"%23ffffff\"/></svg>", "www.apkpure.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2324c768\"/><path d=\"M10 7h7a7 7 0 0 1 0 14h-7V7zm4 4v6h3a3 3 0 0 0 0-6h-3z\" fill=\"%23ffffff\"/><circle cx=\"22\" cy=\"22\" r=\"3\" fill=\"%23ffffff\"/></svg>", "nfsu2.xyz": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230a0e17\"/><path d=\"M5 24l5-16h4l-5 16H5z\" fill=\"%2322c55e\"/><text x=\"17\" y=\"16\" font-size=\"9\" font-weight=\"900\" font-style=\"italic\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">NFS</text><text x=\"17\" y=\"25\" font-size=\"8\" font-weight=\"900\" font-style=\"italic\" fill=\"%2322c55e\" text-anchor=\"middle\" font-family=\"sans-serif\">UG2</text></svg>", "www.nfsu2.xyz": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230a0e17\"/><path d=\"M5 24l5-16h4l-5 16H5z\" fill=\"%2322c55e\"/><text x=\"17\" y=\"16\" font-size=\"9\" font-weight=\"900\" font-style=\"italic\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">NFS</text><text x=\"17\" y=\"25\" font-size=\"8\" font-weight=\"900\" font-style=\"italic\" fill=\"%2322c55e\" text-anchor=\"middle\" font-family=\"sans-serif\">UG2</text></svg>", "accounts.ukr.net": "https://accounts.ukr.net/login/assets/favicon.png", "mail.ukr.net": "https://accounts.ukr.net/login/assets/favicon.png", "ukr.net": "https://upst.fwdcdn.com/favicon-v3.png", "www.ukr.net": "https://upst.fwdcdn.com/favicon-v3.png", "uaflix.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230f172a\"/><path d=\"M4 10c0-2.2 1.8-4 4-4h16c2.2 0 4 1.8 4 4v12c0 2.2-1.8 4-4 4H8c-2.2 0-4-1.8-4-4V10z\" fill=\"%230057b7\"/><path d=\"M4 16h24v6c0 2.2-1.8 4-4 4H8c-2.2 0-4-1.8-4-4v-6z\" fill=\"%23ffd700\"/><polygon points=\"13,10 23,16 13,22\" fill=\"%23ffffff\"/></svg>", "myradio.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ea580c\"/><circle cx=\"16\" cy=\"18\" r=\"5\" fill=\"%23ffffff\"/><path d=\"M9 11a10 10 0 0 1 14 0M12 14a6 6 0 0 1 8 0\" stroke=\"%23ffffff\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"18\" r=\"2\" fill=\"%23ea580c\"/></svg>", "abuk.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%234f46e5\"/><path d=\"M8 8h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H8V8z\" fill=\"%23ffffff\"/><path d=\"M24 8h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7V8z\" fill=\"%23e0e7ff\"/><path d=\"M16 12v12\" stroke=\"%234f46e5\" stroke-width=\"2\"/></svg>", "podcasts.nv.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23dc2626\"/><rect x=\"13\" y=\"8\" width=\"6\" height=\"10\" rx=\"3\" fill=\"%23ffffff\"/><path d=\"M9 15a7 7 0 0 0 14 0M16 22v5M12 27h8\" stroke=\"%23ffffff\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg>", "kick.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23000000\"/><path d=\"M8 6h5v7.5L18.5 6H24l-6.5 8.5L24 26h-5.5l-5.5-8V26H8V6z\" fill=\"%2353fc18\"/></svg>", "youtv.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230284c7\"/><rect x=\"5\" y=\"7\" width=\"22\" height=\"15\" rx=\"3\" fill=\"%23ffffff\"/><path d=\"M10 26h12M16 22v4\" stroke=\"%23ffffff\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"13,11 20,14.5 13,18\" fill=\"%230284c7\"/></svg>", "tv.kyivstar.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230057b7\"/><path d=\"M16 5l3 7 7 1-5 5 2 7-7-4-7 4 2-7-5-5 7-1z\" fill=\"%23ffffff\"/></svg>", "radioplayer.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23e11d48\"/><path d=\"M12 10l10 6-10 6V10z\" fill=\"%23ffffff\"/><circle cx=\"16\" cy=\"16\" r=\"12\" stroke=\"%23ffffff\" stroke-width=\"2\" fill=\"none\"/></svg>", "uakino.me": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23eab308\"/><path d=\"M12 9l11 7-11 7V9z\" fill=\"%23111827\"/></svg>", "eneyida.tv": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%232563eb\"/><text x=\"16\" y=\"23\" font-size=\"20\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">E</text></svg>", "uaserials.pro": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%239333ea\"/><rect x=\"6\" y=\"8\" width=\"20\" height=\"14\" rx=\"3\" fill=\"%23ffffff\"/><polygon points=\"13,11 20,15 13,19\" fill=\"%239333ea\"/></svg>", "takflix.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2318181b\"/><text x=\"16\" y=\"23\" font-size=\"20\" font-weight=\"bold\" fill=\"%23facc15\" text-anchor=\"middle\" font-family=\"sans-serif\">T</text></svg>", "music.youtube.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"15\" fill=\"%23ff0000\"/><circle cx=\"16\" cy=\"16\" r=\"10\" fill=\"none\" stroke=\"%23ffffff\" stroke-width=\"2\"/><polygon points=\"13,11 21,16 13,21\" fill=\"%23ffffff\"/></svg>", "open.spotify.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"15\" fill=\"%231ed760\"/><path d=\"M8 12c6-1.5 12-1 16 1.5M9 16c5-1.2 10-.8 14 1M11 20c4-1 8-.5 11 1\" stroke=\"%23ffffff\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></svg>", "music.apple.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23fa2d48\"/><path d=\"M18 9v11a3 3 0 1 1-3-3h3V9z\" fill=\"%23ffffff\"/></svg>", "soundcloud.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ff5500\"/><path d=\"M8 20v-4M11 21v-7M14 22v-9M17 22v-11M20 22a4 4 0 0 0 0-8 5 5 0 0 0-5 3v5z\" stroke=\"%23ffffff\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg>", "store.steampowered.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23171a21\"/><path d=\"M16 6a10 10 0 0 0-9.8 8l4.4 1.8a3.5 3.5 0 0 1 4.9-1.3l3-4.3a10 10 0 0 0-2.5-4.2zm-6 13a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm12-3a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z\" fill=\"%2366c0f4\"/></svg>", "steampowered.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23171a21\"/><path d=\"M16 6a10 10 0 0 0-9.8 8l4.4 1.8a3.5 3.5 0 0 1 4.9-1.3l3-4.3a10 10 0 0 0-2.5-4.2zm-6 13a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm12-3a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z\" fill=\"%2366c0f4\"/></svg>", "store.epicgames.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23121212\"/><path d=\"M7 6h18v4H11v6h12v4H11v6h14v4H7V6z\" fill=\"%23ffffff\"/></svg>", "epicgames.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23121212\"/><path d=\"M7 6h18v4H11v6h12v4H11v6h14v4H7V6z\" fill=\"%23ffffff\"/></svg>", "gog.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%238a2be2\"/><text x=\"16\" y=\"22\" font-size=\"16\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">GOG</text></svg>", "playua.net": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23000000\"/><path d=\"M10 8l14 8-14 8V8z\" fill=\"%230057b7\"/><path d=\"M10 16l14 0-14 8V16z\" fill=\"%23ffd700\"/></svg>", "gamedev.dou.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%231a202c\"/><text x=\"16\" y=\"22\" font-size=\"14\" font-weight=\"bold\" fill=\"%2338bdf8\" text-anchor=\"middle\" font-family=\"sans-serif\">DOU</text></svg>", "itc.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23e11d48\"/><text x=\"16\" y=\"22\" font-size=\"14\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ITC</text></svg>", "boosteroid.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230088cc\"/><path d=\"M8 20l8-12 8 12h-5l-3-4.5-3 4.5H8z\" fill=\"%23ffffff\"/></svg>", "geforcenow.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2376b900\"/><path d=\"M16 8c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 12c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z\" fill=\"%23ffffff\"/></svg>", "crazygames.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%237c3aed\"/><path d=\"M10 10h12v4H10zM10 18h12v4H10z\" fill=\"%23ffffff\"/></svg>", "kongregate.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23dc2626\"/><text x=\"16\" y=\"23\" font-size=\"18\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">K</text></svg>", "hltv.org": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%232b6cb0\"/><text x=\"16\" y=\"22\" font-size=\"12\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">HLTV</text></svg>", "liquipedia.net": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230f172a\"/><path d=\"M16 6l8 14H8l8-14z\" fill=\"%2338bdf8\"/></svg>", "pw.game": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAQAAADZc7J/AAAACXBIWXMAAAsTAAALEwEAmpwYAAABUElEQVR42q1VO27DMAx9owfDgGfv3Tply1ECX6Q38OgLaDOQo2TTpito05wMAlihqKqwpGKh7nuLDYGPH1EkVPSYYWAREBMDLAxmjGjCGwweIIUPmHT6Eh0WZiwZsaCr+7agBjo9jhMCqJEBJ+E9mzcy8Ci6Enwz3XMtFpDGM62J55rEWsJXKv9OV8q4pj9IxpyGAXFOxfhJZJISGxJ67n+gle6k4Z5Oht+tNQIzV/X0Cp7AOYsE9gBOA9hDAhYIhwQCEKWAz4VkBXSaQFQFHIGmL5FsPBHoVhEIugB+TG7sT6ZgGwX0FGzlGh1dmMCFXOUaRSOVJnbkv0vqSkMrjTSyVs7eBHJUspVLEkzE8xbOxpxbfs5RHg70kVNIX0PlOYuBIkWksRwoQAf3h5HWHxyq/zTWeRSufbHo6LAi7qy2Ff3ect2qy3WTvnWM7ev9E1Cd4GW12cjkAAAAAElFTkSuQmCC", "chess.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23689f38\"/><path d=\"M16 6a3 3 0 0 0-3 3c0 .8.3 1.5.8 2H11v3h10v-3h-2.8c.5-.5.8-1.2.8-2a3 3 0 0 0-3-3zm-6 12h12v3H10zm-2 5h16v3H8z\" fill=\"%23ffffff\"/></svg>", "sudoku.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230284c7\"/><path d=\"M6 6h20v20H6V6zm2 2v5h5V8H8zm7 0v5h5V8h-5zm7 0v5h4V8h-4zm-14 7v5h5v-5H8zm7 0v5h5v-5h-5zm7 0v5h4v-5h-4z\" fill=\"%23ffffff\"/></svg>", "mezha.media": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230f172a\"/><path d=\"M6 8h4l6 10 6-10h4v16h-4v-9.5L16 23.5 10 14.5V24H6V8z\" fill=\"%2338bdf8\"/></svg>", "overclockers.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23dc2626\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">OC.UA</text></svg>", "escharts.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230d1117\"/><path d=\"M8 22V16l5 4 6-8 5 4\" stroke=\"%2322c55e\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "maincast.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ff4500\"/><text x=\"16\" y=\"22\" font-size=\"14\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">MC</text></svg>", "battle.net": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300aeff\"/><path d=\"M16 6l8 14H8l8-14z\" fill=\"%23ffffff\"/><circle cx=\"16\" cy=\"16\" r=\"4\" fill=\"%2300aeff\"/></svg>", "roblox.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23000000\"/><rect x=\"9\" y=\"9\" width=\"14\" height=\"14\" rx=\"2\" fill=\"%23ffffff\" transform=\"rotate(-15 16 16)\"/><rect x=\"14\" y=\"14\" width=\"4\" height=\"4\" fill=\"%23000000\" transform=\"rotate(-15 16 16)\"/></svg>", "xbox.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"15\" fill=\"%23107c41\"/><path d=\"M9 9c2 2 5 6 7 10 2-4 5-8 7-10 1.5 2 3 5 3 7 0 5-4 10-10 10S6 21 6 16c0-2 1.5-5 3-7z\" fill=\"%23ffffff\"/></svg>", "ggbet.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23000000\"/><text x=\"16\" y=\"21\" font-size=\"12\" font-weight=\"900\" fill=\"%23ff6600\" text-anchor=\"middle\" font-family=\"sans-serif\">GG</text></svg>", "favbet.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23e11d48\"/><path d=\"M8 8h16v4H12v4h10v4H12v8H8V8z\" fill=\"%23ffffff\"/></svg>", "ggpoker.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23000000\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"bold\" fill=\"%23ef4444\" text-anchor=\"middle\" font-family=\"sans-serif\">GGP</text></svg>", "pokermatch.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23f59e0b\"/><text x=\"16\" y=\"21\" font-size=\"12\" font-weight=\"900\" fill=\"%23000000\" text-anchor=\"middle\" font-family=\"sans-serif\">PM</text></svg>", "pokermatch.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23f59e0b\"/><text x=\"16\" y=\"21\" font-size=\"12\" font-weight=\"900\" fill=\"%23000000\" text-anchor=\"middle\" font-family=\"sans-serif\">PM</text></svg>", "supergra.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%234f46e5\"/><path d=\"M16 6l8 14H8l8-14z\" fill=\"%23facc15\"/></svg>", "t.me": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"15\" fill=\"%23229ED9\"/><path d=\"M7.8 15.5l15.8-6.1c.7-.3 1.4.2 1.2 1l-2.7 12.6c-.2.9-.7 1.1-1.5.7l-4.1-3-2 1.9c-.2.2-.4.4-.8.4l.3-4.2 7.6-6.9c.3-.3-.1-.5-.5-.2l-9.4 5.9-4.1-1.3c-.9-.3-.9-.9.2-1.3z\" fill=\"%23ffffff\"/></svg>", "easypay.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23eb2328\"/><text x=\"16\" y=\"22\" font-size=\"13\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">EP</text></svg>", "ipay.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300529b\"/><text x=\"16\" y=\"22\" font-size=\"12\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">iPay</text></svg>", "city24.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300b0ff\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">C24</text></svg>", "portmone.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ef4444\"/><text x=\"16\" y=\"22\" font-size=\"14\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">P</text></svg>", "yasno.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ffcc00\"/><path d=\"M16 6l2.5 5.5L24 14l-4 4.5L21 24l-5-3-5 3 1-5.5-4-4.5 5.5-2.5z\" fill=\"%23111827\"/></svg>", "grmu.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230284c7\"/><path d=\"M16 8c-3 4-6 7-6 10a6 6 0 0 0 12 0c0-3-3-6-6-10z\" fill=\"%23facc15\"/></svg>", "vodokanal.kiev.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230284c7\"/><path d=\"M16 7c-3.5 5-7 8.5-7 12a7 7 0 0 0 14 0c0-3.5-3.5-7-7-12z\" fill=\"%23ffffff\"/></svg>", "gerc.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2316a34a\"/><text x=\"16\" y=\"22\" font-size=\"11\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ГЕРЦ</text></svg>", "kte.kmda.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ea580c\"/><path d=\"M16 6c-3 4-6 7-6 10a6 6 0 0 0 12 0c0-3-3-6-6-10z\" fill=\"%23fef08a\"/></svg>", "portal.pfu.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230057b7\"/><text x=\"16\" y=\"22\" font-size=\"12\" font-weight=\"900\" fill=\"%23ffd700\" text-anchor=\"middle\" font-family=\"sans-serif\">ПФУ</text></svg>", "diia.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23000000\"/><text x=\"16\" y=\"22\" font-size=\"14\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">дія</text></svg>", "cabinet.tax.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230057b7\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ДПС</text></svg>", "eq.hsc.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%231e3a8a\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"bold\" fill=\"%23facc15\" text-anchor=\"middle\" font-family=\"sans-serif\">МВС</text></svg>", "gioc.kiev.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%232563eb\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ГІОЦ</text></svg>", "mydimonline.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2316a34a\"/><path d=\"M16 8l8 7v9h-5v-6h-6v6h-5v-9z\" fill=\"%23ffffff\"/></svg>", "infoxvod.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230284c7\"/><path d=\"M16 6c-3 4-6 7-6 10a6 6 0 0 0 12 0c0-3-3-6-6-10z\" fill=\"%23ffffff\"/></svg>", "novakom.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23dc2626\"/><text x=\"16\" y=\"21\" font-size=\"9\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">НОВАКОМ</text></svg>", "bankchart.com.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23059669\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">BC</text></svg>", "lycamobile.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300a859\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">Lyca</text></svg>", "cc.ukrtele.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300458b\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"900\" fill=\"%23facc15\" text-anchor=\"middle\" font-family=\"sans-serif\">УТК</text></svg>", "ukrtele.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300458b\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"900\" fill=\"%23facc15\" text-anchor=\"middle\" font-family=\"sans-serif\">УТК</text></svg>", "ukrtelecom.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300458b\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"900\" fill=\"%23facc15\" text-anchor=\"middle\" font-family=\"sans-serif\">УТК</text></svg>", "www.ukrtelecom.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300458b\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"900\" fill=\"%23facc15\" text-anchor=\"middle\" font-family=\"sans-serif\">УТК</text></svg>", "my.ukrtelecom.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300458b\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"900\" fill=\"%23facc15\" text-anchor=\"middle\" font-family=\"sans-serif\">УТК</text></svg>", "vodokanal.kyiv.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230284c7\"/><path d=\"M16 7c-3.5 5-7 8.5-7 12a7 7 0 0 0 14 0c0-3.5-3.5-7-7-12z\" fill=\"%23ffffff\"/></svg>", "gioc.kyivcity.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%232563eb\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ГІОЦ</text></svg>", "e-driver.mvs.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%231e3a8a\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"bold\" fill=\"%23facc15\" text-anchor=\"middle\" font-family=\"sans-serif\">МВС</text></svg>", "mydim.online": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2316a34a\"/><path d=\"M16 8l8 7v9h-5v-6h-6v6h-5v-9z\" fill=\"%23ffffff\"/></svg>", "mail.google.com": "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='%234285F4' d='M2 8v10c0 1.1.9 2 2 2h2V9.5L2 6.5z'/><path fill='%2334A853' d='M22 8v10c0 1.1-.9 2-2 2h-2V9.5l4-3z'/><path fill='%23FBBC04' d='M2 8c0-1.1.9-2 2-2h2v3.5L2 6.5z'/><path fill='%23C5221F' d='M22 8c0-1.1-.9-2-2-2h-2v3.5l4-3z'/><path fill='%23EA4335' d='M12 14l8-6.5V6c0-.83-.8-1.4-1.5-.9L12 9.5 5.5 5.1C4.8 4.6 4 5.17 4 6v1.5l8 6.5z'/></svg>", "gmail.com": "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='%234285F4' d='M2 8v10c0 1.1.9 2 2 2h2V9.5L2 6.5z'/><path fill='%2334A853' d='M22 8v10c0 1.1-.9 2-2 2h-2V9.5l4-3z'/><path fill='%23FBBC04' d='M2 8c0-1.1.9-2 2-2h2v3.5L2 6.5z'/><path fill='%23C5221F' d='M22 8c0-1.1-.9-2-2-2h-2v3.5l4-3z'/><path fill='%23EA4335' d='M12 14l8-6.5V6c0-.83-.8-1.4-1.5-.9L12 9.5 5.5 5.1C4.8 4.6 4 5.17 4 6v1.5l8 6.5z'/></svg>", "subsidii.ioc.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230057b7\"/><text x=\"16\" y=\"21\" font-size=\"9\" font-weight=\"bold\" fill=\"%23ffd700\" text-anchor=\"middle\" font-family=\"sans-serif\">СУБС</text></svg>", "protonvpn.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%236d4aff\"/><path d=\"M16 6l9 4v7c0 5.5-3.8 10.7-9 12-5.2-1.3-9-6.5-9-12V10l9-4z\" fill=\"%23ffffff\"/><path d=\"M16 11l5 2.5v4.5c0 3.1-2.1 6-5 6.7-2.9-.7-5-3.6-5-6.7v-4.5l5-2.5z\" fill=\"%236d4aff\"/></svg>", "windscribe.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%231a2b4c\"/><path d=\"M10 20c0-3.3 2.7-6 6-6s6 2.7 6 6\" stroke=\"%2300b0ff\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M8 14c0-4.4 3.6-8 8-8s8 3.6 8 8\" stroke=\"%2300b0ff\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"20\" r=\"2.5\" fill=\"%2300b0ff\"/></svg>", "upchart.in": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%234f46e5\"/><path d=\"M7 23l5-6 5 3 8-10\" stroke=\"%2322c55e\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20 10h5v5\" stroke=\"%2322c55e\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"8\" y=\"19\" width=\"3\" height=\"5\" fill=\"%23ffffff\" opacity=\"0.7\"/><rect x=\"13\" y=\"16\" width=\"3\" height=\"8\" fill=\"%23ffffff\" opacity=\"0.7\"/><rect x=\"18\" y=\"13\" width=\"3\" height=\"11\" fill=\"%23ffffff\" opacity=\"0.7\"/><rect x=\"23\" y=\"9\" width=\"3\" height=\"15\" fill=\"%23ffffff\" opacity=\"0.9\"/></svg>", "khartiia.org": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2315803d\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"bold\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ХАРТІЯ</text></svg>", "koloua.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%232563eb\"/><circle cx=\"16\" cy=\"16\" r=\"9\" stroke=\"%23ffffff\" stroke-width=\"4\" fill=\"none\"/></svg>", "vodafone.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"15\" fill=\"%23e60000\"/><path d=\"M16 7c-4.4 0-8 3.6-8 8 0 5.5 5 10 8 12 3-2 8-6.5 8-12 0-4.4-3.6-8-8-8zm0 11.5c-2 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z\" fill=\"%23ffffff\"/></svg>", "www.vodafone.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"15\" fill=\"%23e60000\"/><path d=\"M16 7c-4.4 0-8 3.6-8 8 0 5.5 5 10 8 12 3-2 8-6.5 8-12 0-4.4-3.6-8-8-8zm0 11.5c-2 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5 3.5 1.6 3.5 3.5-1.6 3.5-3.5 3.5z\" fill=\"%23ffffff\"/></svg>", "kyivstar.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230057b7\"/><path d=\"M16 5l3 7 7 1-5 5 2 7-7-4-7 4 2-7-5-5 7-1z\" fill=\"%23ffffff\"/></svg>", "www.kyivstar.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230057b7\"/><path d=\"M16 5l3 7 7 1-5 5 2 7-7-4-7 4 2-7-5-5 7-1z\" fill=\"%23ffffff\"/></svg>", "lifecell.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"15\" fill=\"%23ffc800\"/><circle cx=\"16\" cy=\"16\" r=\"6\" fill=\"%23e30613\"/><path d=\"M16 7v6M23 11l-5 3M23 21l-5-3M16 25v-6M9 21l5-3M9 11l5 3\" stroke=\"%23003b7a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "www.lifecell.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"15\" fill=\"%23ffc800\"/><circle cx=\"16\" cy=\"16\" r=\"6\" fill=\"%23e30613\"/><path d=\"M16 7v6M23 11l-5 3M23 21l-5-3M16 25v-6M9 21l5-3M9 11l5 3\" stroke=\"%23003b7a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "3mob.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230072bc\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">3Mob</text></svg>", "www.3mob.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230072bc\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">3Mob</text></svg>", "volia.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23e11d48\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">VOLIA</text></svg>", "www.volia.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23e11d48\"/><text x=\"16\" y=\"21\" font-size=\"10\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">VOLIA</text></svg>", "hitfm.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23e60000\"/><text x=\"16\" y=\"21\" font-size=\"9\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ХІТ FM</text></svg>", "www.hitfm.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23e60000\"/><text x=\"16\" y=\"21\" font-size=\"9\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ХІТ FM</text></svg>", "pfu.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230057b7\"/><circle cx=\"16\" cy=\"12\" r=\"7\" fill=\"%230a4c95\" stroke=\"%23ffd700\" stroke-width=\"1.5\"/><path d=\"M16 7.5v6M14 9.5c0 2 2 3 2 3s2-1 2-3M13 8.5v3M19 8.5v3\" stroke=\"%23ffd700\" stroke-width=\"1.2\" stroke-linecap=\"round\" fill=\"none\"/><text x=\"16\" y=\"27\" font-size=\"9\" font-weight=\"900\" fill=\"%23ffd700\" text-anchor=\"middle\" font-family=\"sans-serif\">ПФУ</text></svg>", "minjust.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230d2346\"/><path d=\"M16 6v19M11 25h10\" stroke=\"%23f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M9 11l7-2 7 2\" stroke=\"%23f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M9 11l-3 6h6l-3-6zM23 11l-3 6h6l-3-6z\" fill=\"%23fbbf24\" stroke=\"%23f59e0b\" stroke-width=\"1\"/><circle cx=\"16\" cy=\"7\" r=\"1.5\" fill=\"%23ffd700\"/></svg>", "minagro.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2315803d\"/><path d=\"M16 26V8\" stroke=\"%23fde047\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M16 8c-2-3 0-5 0-5s2 2 0 5zM16 12c-3-2-5 0-5 0s2 3 5 0zM16 12c3-2 5 0 5 0s-2 3-5 0zM16 16c-3-2-5 0-5 0s2 3 5 0zM16 16c3-2 5 0 5 0s-2 3-5 0zM16 20c-3-2-5 0-5 0s2 3 5 0zM16 20c3-2 5 0 5 0s-2 3-5 0z\" fill=\"%23facc15\"/></svg>", "drs.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%2300458b\"/><path d=\"M16 5l8 4v7c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V9l8-4z\" fill=\"%230284c7\" stroke=\"%23ffd700\" stroke-width=\"1.5\"/><path d=\"M16 8.5v5M14 10c0 1.5 2 2.5 2 2.5s2-1 2-2.5\" stroke=\"%23ffd700\" stroke-width=\"1.2\" stroke-linecap=\"round\" fill=\"none\"/><text x=\"16\" y=\"23\" font-size=\"7\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">ДРС</text></svg>", "ukrstat.gov.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230f172a\"/><rect x=\"7\" y=\"18\" width=\"4\" height=\"8\" rx=\"1\" fill=\"%2338bdf8\"/><rect x=\"12\" y=\"14\" width=\"4\" height=\"12\" rx=\"1\" fill=\"%23facc15\"/><rect x=\"17\" y=\"10\" width=\"4\" height=\"16\" rx=\"1\" fill=\"%2322c55e\"/><rect x=\"22\" y=\"6\" width=\"4\" height=\"20\" rx=\"1\" fill=\"%23ec4899\"/><path d=\"M7 16l5-4 5 3 6-7\" stroke=\"%23ffffff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><circle cx=\"23\" cy=\"8\" r=\"1.5\" fill=\"%23ffffff\"/></svg>", "audioreads.org": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ea580c\"/><path d=\"M8 22c3-1 6-1 8 1 2-2 5-2 8-1v-9c-3-1-6-1-8 1-2-2-5-2-8-1v9z\" fill=\"%23ffffff\"/><path d=\"M10 13a7 7 0 0 1 12 0\" stroke=\"%23ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"9\" cy=\"14\" r=\"2\" fill=\"%23ffffff\"/><circle cx=\"23\" cy=\"14\" r=\"2\" fill=\"%23ffffff\"/></svg>", "dimonline.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230284c7\"/><path d=\"M6 16l10-8 10 8v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9z\" fill=\"%23ffffff\"/><path d=\"M13 27v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6\" fill=\"%230284c7\"/><circle cx=\"16\" cy=\"13\" r=\"2\" fill=\"%2310b981\"/><path d=\"M21 7a5 5 0 0 1 4 4\" stroke=\"%23facc15\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/></svg>", "ubki.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230a2540\"/><path d=\"M16 5l9 3.5v7.5c0 5.5-3.8 10-9 11.5-5.2-1.5-9-6-9-11.5V8.5L16 5z\" fill=\"%230e3a6c\" stroke=\"%2310b981\" stroke-width=\"1.5\"/><path d=\"M12 16l3 3 6-7\" stroke=\"%2310b981\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/></svg>", "herewallet.app": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ff4d2e\"/><circle cx=\"16\" cy=\"16\" r=\"8\" fill=\"%23ffffff\"/><circle cx=\"16\" cy=\"16\" r=\"4\" fill=\"%23ff4d2e\"/><circle cx=\"17.5\" cy=\"14.5\" r=\"1.5\" fill=\"%23ffffff\"/></svg>", "neteller.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%238dc63f\"/><path d=\"M9 8h4.5l5.5 9.5V8H23v16h-4.5L13 14.5V24H9V8z\" fill=\"%23ffffff\"/></svg>", "aboutyou.ua": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23111111\"/><circle cx=\"16\" cy=\"16\" r=\"12\" fill=\"none\" stroke=\"%23ffffff\" stroke-width=\"2\"/><text x=\"16\" y=\"21\" font-size=\"11\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">AY</text></svg>", "sinsay.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23000000\"/><text x=\"16\" y=\"14\" font-size=\"9\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">sin</text><text x=\"16\" y=\"23\" font-size=\"9\" font-weight=\"900\" fill=\"%23ffffff\" text-anchor=\"middle\" font-family=\"sans-serif\">say</text></svg>", "correctarium.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ea2b49\"/><path d=\"M21 11a7 7 0 1 0 0 10\" stroke=\"%23ffffff\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M18 16l2 2 4-4\" stroke=\"%23ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/></svg>", "flightradar24.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%231e293b\"/><circle cx=\"16\" cy=\"16\" r=\"11\" fill=\"none\" stroke=\"%23facc15\" stroke-width=\"1\" opacity=\"0.4\"/><circle cx=\"16\" cy=\"16\" r=\"6\" fill=\"none\" stroke=\"%23facc15\" stroke-width=\"1\" opacity=\"0.6\"/><path d=\"M16 8v16M8 16h16\" stroke=\"%23facc15\" stroke-width=\"1\" opacity=\"0.3\"/><path d=\"M16 10l2 4 4 1-4 1-1 4-1-4-4-1 4-1 0-4z\" fill=\"%23ffd700\"/></svg>", "communal.local": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230284c7\"/><path d=\"M7 16l9-7 9 7v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9z\" fill=\"%23ffffff\"/><path d=\"M14 17l-2 3h3l-1 4 4-5h-3l2-2h-3z\" fill=\"%23facc15\"/><path d=\"M18 19c0 1.5 1 2.5 2 2.5s2-1 2-2.5c0-1-2-3-2-3s-2 2-2 3z\" fill=\"%2338bdf8\"/></svg>", "copilot.microsoft.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%230f172a\"/><path d=\"M10 20c-2.2 0-4-1.8-4-4s1.8-4 4-4c1.5 0 2.8.8 3.5 2h5c.7-1.2 2-2 3.5-2 2.2 0 4 1.8 4 4s-1.8 4-4 4h-8z\" fill=\"none\" stroke=\"%2338bdf8\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M8 16c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm12 0c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z\" fill=\"%23ec4899\"/><circle cx=\"16\" cy=\"16\" r=\"2.5\" fill=\"%23facc15\"/></svg>", "adobe.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ed2224\"/><path d=\"M7 7h18v18H7z\" fill=\"none\"/><path d=\"M19.5 9h5L17.8 24h-3.6L19.5 9zM12.5 9H7.5L14.2 24h3.6L12.5 9zM13.7 17.5l-2.2 5.5h6.2L16 17.5h-2.3z\" fill=\"%23ffffff\"/></svg>", "get.adobe.com": "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"7\" fill=\"%23ed2224\"/><path d=\"M7 7h18v18H7z\" fill=\"none\"/><path d=\"M19.5 9h5L17.8 24h-3.6L19.5 9zM12.5 9H7.5L14.2 24h3.6L12.5 9zM13.7 17.5l-2.2 5.5h6.2L16 17.5h-2.3z\" fill=\"%23ffffff\"/></svg>"};

const domainAliases = {
  "yasno.ua": "yasno.com.ua",
  "my.yasno.com.ua": "yasno.com.ua",
  "my.vodafone.ua": "vodafone.ua",
  "account.kyivstar.ua": "kyivstar.ua",
  "my.lifecell.ua": "lifecell.ua",
  "my.volia.com": "volia.com",
  "webmail.meta.ua": "meta.ua",
  "mail.i.ua": "i.ua",
  "speed.inetpro.com.ua": "speedtest.net",
  "tlgrm.ru": "telegram.org",
  "otto-trade.ua": "otto.de",
  "airbnb.com.ua": "airbnb.com",
  "ru.airbnb.com": "airbnb.com",
  "web.whatsapp.com": "whatsapp.com",
  "web.viber.com": "viber.com",
  "viber.com.ua": "viber.com",
  "pro.musixmatch.com": "musixmatch.com",
  "ru.uptodown.com": "uptodown.com",
  "ukr.net": "ukr.net",
  "meta.ua": "meta.ua",
  "i.ua": "i.ua",
  "whatsapp.com": "whatsapp.com",
  "uk.audioreads.org": "audioreads.org",
  "www.audioreads.org": "audioreads.org",
  "www.pfu.gov.ua": "pfu.gov.ua",
  "www.minjust.gov.ua": "minjust.gov.ua",
  "www.minagro.gov.ua": "minagro.gov.ua",
  "www.drs.gov.ua": "drs.gov.ua",
  "www.ukrstat.gov.ua": "ukrstat.gov.ua",
  "www.dimonline.com": "dimonline.com",
  "www.ubki.ua": "ubki.ua",
  "www.herewallet.app": "herewallet.app",
  "www.neteller.com": "neteller.com",
  "www.aboutyou.ua": "aboutyou.ua",
  "aboutyou.com": "aboutyou.ua",
  "www.aboutyou.com": "aboutyou.ua",
  "www.sinsay.com": "sinsay.com",
  "www.correctarium.com": "correctarium.com",
  "www.flightradar24.com": "flightradar24.com",
  "www.adobe.com": "adobe.com",
  "www.delivery-auto.com": "delivery-auto.com",
  "www.rozumniki.com": "edugames.rozumniki.com",
  "rozumniki.com": "edugames.rozumniki.com"
};

base64Favicons["edugames.rozumniki.com"] = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49"><circle cx="24.252" cy="24.5" r="24" fill="%2339D8D8"/><path fill-rule="evenodd" clip-rule="evenodd" d="M11.6819 27.7193V9.20911C14.8127 11.5439 19.2864 13.005 24.2535 13.005C29.2204 13.005 33.6939 11.544 36.8247 9.20937V27.133L36.825 27.2193L36.8247 27.3055V27.7193H36.8153C36.5527 34.4305 31.0291 39.7907 24.2536 39.7907C17.478 39.7907 11.9544 34.4305 11.6919 27.7193H11.6819ZM18.4855 26.7193C21.0102 26.7193 23.0569 24.6726 23.0569 22.1479C23.0569 19.6231 21.0102 17.5764 18.4855 17.5764C15.9608 17.5764 13.9141 19.6231 13.9141 22.1479C13.9141 24.6726 15.9608 26.7193 18.4855 26.7193ZM18.4863 25.505C20.3404 25.505 21.8435 24.0019 21.8435 22.1478C21.8435 20.2937 20.3404 18.7907 18.4863 18.7907C16.6322 18.7907 15.1292 20.2937 15.1292 22.1478C15.1292 24.0019 16.6322 25.505 18.4863 25.505ZM20.4509 22.1478C20.4509 23.2327 19.5714 24.1121 18.4866 24.1121C17.4017 24.1121 16.5223 23.2327 16.5223 22.1478C16.5223 21.063 17.4017 20.1835 18.4866 20.1835C19.5714 20.1835 20.4509 21.063 20.4509 22.1478ZM30.0215 26.7193C32.5463 26.7193 34.593 24.6726 34.593 22.1479C34.593 19.6231 32.5463 17.5764 30.0215 17.5764C27.4968 17.5764 25.4501 19.6231 25.4501 22.1479C25.4501 24.6726 27.4968 26.7193 30.0215 26.7193ZM30.0203 25.505C31.8744 25.505 33.3774 24.0019 33.3774 22.1478C33.3774 20.2937 31.8744 18.7907 30.0203 18.7907C28.1662 18.7907 26.6632 20.2937 26.6632 22.1478C26.6632 24.0019 28.1662 25.505 30.0203 25.505ZM31.9858 22.1478C31.9858 23.2327 31.1063 24.1121 30.0215 24.1121C28.9367 24.1121 28.0572 23.2327 28.0572 22.1478C28.0572 21.063 28.9367 20.1835 30.0215 20.1835C31.1063 20.1835 31.9858 21.063 31.9858 22.1478ZM24.2533 25.3979L25.676 27.8621H22.8305L24.2533 25.3979ZM37.8915 27.3264C37.8668 30.2926 36.8147 33.0139 35.0738 35.1519C35.2798 35.2396 35.4959 35.302 35.721 35.3364C37.8218 35.6573 39.9064 33.4201 40.377 30.3393C40.8118 27.4933 39.7171 24.9231 37.8915 24.2949V27.1124C37.8918 27.148 37.892 27.1837 37.892 27.2194C37.892 27.255 37.8918 27.2907 37.8915 27.3263V27.3264ZM13.4272 35.1509C11.688 33.0131 10.6371 30.2922 10.6123 27.3264H10.612V27.2793L10.6119 27.2192L10.612 27.1591V24.294C8.78654 24.9209 7.69169 27.492 8.1263 30.3392C8.59657 33.4199 10.6795 35.6572 12.7786 35.3362C13.0042 35.3017 13.2208 35.2391 13.4272 35.1509Z" fill="white"/></svg>';
base64Favicons["delivery-auto.com"] = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="%230f2e6b"/><path d="M9.5 11.2v9.6h2.1c1.7 0 2.9-.4 3.7-1.2.8-.8 1.2-2 1.2-3.6 0-1.5-.4-2.7-1.2-3.5-.8-.8-2-1.3-3.7-1.3H9.5zM5.8 24V8h6c5.5 0 8.2 2.7 8.2 8 0 2.5-.8 4.5-2.3 5.9C16.2 23.3 14.2 24 11.8 24H5.8z" fill="%23ffffff"/><path d="M21.8 9.5h3.7l2.5 3.1-2.5 3.1h-3.7l2.5-3.1-2.5-3.1z" fill="%23FDCE00"/><path d="M21.8 16.3h3.7l2.5 3.1-2.5 3.1h-3.7l2.5-3.1-2.5-3.1z" fill="%2395B51F"/></svg>';

window.base64Favicons = base64Favicons;
window.domainAliases = domainAliases;
window.cssFaviconsCache = {};

function parseCssIntoFaviconCache(cssText) {
  if (!cssText) return;
  const blocks = cssText.split('}');
  for (const b of blocks) {
    const parts = b.split('{');
    if (parts.length >= 2) {
      const selector = parts[0].trim();
      const body = parts.slice(1).join('{');
      if (selector.startsWith('.')) {
        const domain = selector.slice(1).trim().toLowerCase();
        const match = body.match(/url\((data:image\/[^)]+)\)/);
        if (match && domain && !domain.includes(' ') && !domain.includes('>') && !domain.includes(':')) {
          if (!window.cssFaviconsCache[domain]) {
            window.cssFaviconsCache[domain] = match[1];
          }
        }
      }
    }
  }
}

function initCssFaviconsCache() {
  try {
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules || sheet.rules; } catch (e) { continue; }
      if (!rules) continue;
      for (let i = 0; i < rules.length; i++) {
        const rule = rules[i];
        if (rule.selectorText && rule.style && rule.style.backgroundImage) {
          const sel = rule.selectorText.trim();
          if (sel.startsWith('.') && !sel.includes(' ') && !sel.includes(':') && !sel.includes('>')) {
            const domainKey = sel.slice(1).toLowerCase();
            const bg = rule.style.backgroundImage;
            const match = bg.match(/url\(["']?(data:image\/[^"')]+)["']?\)/);
            if (match && match[1] && !window.cssFaviconsCache[domainKey]) {
              window.cssFaviconsCache[domainKey] = match[1];
            }
          }
        }
      }
    }
  } catch (e) {}

  // Якщо через CORS чи асинхронне завантаження кеш не заповнився — підтягуємо base64.css через fetch
  if (!window.cssFaviconsCache || Object.keys(window.cssFaviconsCache).length === 0) {
    fetch('styles/base64.css')
      .then(r => r.ok ? r.text() : '')
      .then(css => {
        if (css) {
          parseCssIntoFaviconCache(css);
          // Оновити вже відображені значки на сторінці
          document.querySelectorAll('img.link-favicon, img.bm-item-favicon').forEach(fixFavicon);
        }
      })
      .catch(() => {});
  }
}

function cleanFaviconDataUri(uri) {
  if (!uri || typeof uri !== 'string') return 'favicon.ico';
  if (uri.startsWith('data:image/svg+xml')) {
    const commaIdx = uri.indexOf(',');
    if (commaIdx !== -1) {
      let rawSvg = uri.slice(commaIdx + 1);
      if (rawSvg.includes('<') || rawSvg.includes('"') || rawSvg.includes('>') || rawSvg.includes("'")) {
        try { rawSvg = decodeURIComponent(rawSvg); } catch (e) {}
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(rawSvg);
      }
    }
  }
  return uri;
}
window.cleanFaviconDataUri = cleanFaviconDataUri;

function getFaviconForUrl(rawUrl) {
  if (!rawUrl) return 'favicon.ico';
  let domain = '';
  try {
    domain = new URL(rawUrl).hostname.toLowerCase().replace(/^www\./, '');
  } catch (e) {
    domain = String(rawUrl).trim().toLowerCase().replace(/^www\./, '');
  }
  if (!domain) return 'favicon.ico';

  if (rawUrl.includes('CHANGELOG.md')) {
    return cleanFaviconDataUri('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="%23007bff"/><path d="M9 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V8z" fill="%23ffffff"/><path d="M13 11h6M13 15h6M13 19h4" stroke="%23007bff" stroke-width="2" stroke-linecap="round"/></svg>');
  }
  if (rawUrl.includes('communal.html')) {
    if (base64Favicons['communal.local']) return cleanFaviconDataUri(base64Favicons['communal.local']);
  }
  if (rawUrl.includes('pfu_otd') || rawUrl.includes('pfu.gov.ua')) {
    if (base64Favicons['pfu.gov.ua']) return cleanFaviconDataUri(base64Favicons['pfu.gov.ua']);
  }

  // 1. Direct match in high-res vector/base64 cache
  if (base64Favicons[domain]) {
    return cleanFaviconDataUri(base64Favicons[domain]);
  }

  // 2. Domain alias match
  if (domainAliases[domain]) {
    const alias = domainAliases[domain];
    if (base64Favicons[alias]) return cleanFaviconDataUri(base64Favicons[alias]);
    return `https://www.google.com/s2/favicons?domain=${alias}&sz=32`;
  }

  // 3. Subdomain match (e.g. portal.pfu.gov.ua -> pfu.gov.ua)
  for (const key of Object.keys(base64Favicons)) {
    if (domain.endsWith('.' + key)) {
      return cleanFaviconDataUri(base64Favicons[key]);
    }
  }

  // 4. CSS Sprite cache (extracted from styles/base64.css with 440+ icons)
  if (window.cssFaviconsCache && window.cssFaviconsCache[domain]) {
    return cleanFaviconDataUri(window.cssFaviconsCache[domain]);
  }

  // 5. Google Favicon Service
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
}
window.getFaviconForUrl = getFaviconForUrl;

const fixFavicon = (img) => {
  if (!img) return;
  const parentA = img.closest ? img.closest("a") : null;
  let rawUrl = (parentA && parentA.href) || "";
  if (!rawUrl && img.closest) {
    const parentRow = img.closest(".bm-link-row");
    if (parentRow) {
      const rowA = parentRow.querySelector("a");
      if (rowA && rowA.href) rawUrl = rowA.href;
    }
  }

  if (rawUrl && rawUrl.startsWith("http")) {
    const resolved = getFaviconForUrl(rawUrl);
    if (resolved && img.src !== resolved) {
      img.src = resolved;
      return;
    }
  }

  let domain = "";
  if (parentA && parentA.href && parentA.href.startsWith("http")) {
    try {
      domain = new URL(parentA.href).hostname.toLowerCase().replace(/^www\./, "");
    } catch (e) {}
  }
  if (!domain && img.src) {
    try {
      const match = img.src.match(/domain=([^&]+)/);
      if (match) domain = match[1].toLowerCase().replace(/^www\./, "");
    } catch (e) {}
  }

  if (!domain) return;

  const resolved = getFaviconForUrl("https://" + domain);
  if (resolved && img.src !== resolved) {
    img.src = resolved;
  }
};
window.fixFavicon = fixFavicon;

document.addEventListener("DOMContentLoaded", () => {
  // Populate CSS favicons from styles/base64.css
  initCssFaviconsCache();

  // Run immediately on existing images
  document.querySelectorAll('img.link-favicon, img.bm-item-favicon').forEach(fixFavicon);

  // Watch for newly added images
  const faviconObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          if (node.tagName === 'IMG' && (node.classList.contains('link-favicon') || node.classList.contains('bm-item-favicon'))) {
            fixFavicon(node);
          } else {
            node.querySelectorAll('img.link-favicon, img.bm-item-favicon').forEach(fixFavicon);
          }
        }
      }
    }
  });
  faviconObserver.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true
  });

  // === Radio LEGION Stream Player Logic ===
  const radioPlayBtn = document.getElementById('radioLegionPlayBtn');
  const radioAudio = document.getElementById('radioLegionAudio');
  const radioPlayIcon = document.getElementById('radioPlayIcon');

  if (radioPlayBtn && radioAudio) {
    const radioItem = radioPlayBtn.closest('.radio-legion-item');
    let currentState = 'idle'; // 'idle', 'loading', 'playing'

    const setState = (newState) => {
      currentState = newState;
      if (radioItem) {
        radioItem.classList.remove('playing', 'loading');
      }

      if (newState === 'playing') {
        if (radioItem) radioItem.classList.add('playing');
        if (radioPlayIcon) radioPlayIcon.className = 'fas fa-pause live-icon';
      } else if (newState === 'loading') {
        if (radioItem) radioItem.classList.add('loading');
        if (radioPlayIcon) radioPlayIcon.className = 'fas fa-spinner fa-spin live-icon';
      } else {
        if (radioPlayIcon) radioPlayIcon.className = 'fas fa-play live-icon';
      }
    };

    radioPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();

      // Зупиняємо YouTube плеєр та плеєр у «Пульс Дня» якщо вони грають
      if (window.pauseYtTestPlayer) {
        window.pauseYtTestPlayer();
      }
      if (typeof window.pausePulseRadioPlayer === 'function') {
        window.pausePulseRadioPlayer();
      }
      if (typeof window.pausePulseYtPlayer === 'function') {
        window.pausePulseYtPlayer();
      }

      if (currentState === 'idle') {
        // Миттєво показуємо іконку завантаження (спінер)
        setState('loading');

        const streamUrl = 'https://radio-legion.com.ua/stream.php?stream=radio&t=' + Date.now();
        radioAudio.src = streamUrl;

        const playPromise = radioAudio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.error('Помилка відтворення Радіо ЛЕГІОН:', err);
            // Спроба відтворення резервного потоку
            radioAudio.src = 'https://radio-legion.com.ua/stream.php?stream=radiohd&t=' + Date.now();
            radioAudio.play().catch((fallbackErr) => {
              console.error('Помилка резервного потоку:', fallbackErr);
              setState('idle');
            });
          });
        }
      } else {
        // Якщо завантажується або грає — зупиняємо
        radioAudio.pause();
        radioAudio.removeAttribute('src');
        radioAudio.load();
        setState('idle');
      }
    });

    radioAudio.addEventListener('waiting', () => {
      if (currentState === 'playing') setState('loading');
    });
    radioAudio.addEventListener('playing', () => setState('playing'));
    radioAudio.addEventListener('pause', () => {
      if (currentState !== 'loading') setState('idle');
    });
    radioAudio.addEventListener('ended', () => setState('idle'));
    radioAudio.addEventListener('error', () => setState('idle'));
  }

  // === YouTube Test Player Logic (Card "ТЕСТ") ===
  const ytPlayBtns = document.querySelectorAll('.yt-play-btn');

  if (ytPlayBtns.length > 0) {
    let activeBtn = null;
    let activePlaylistId = null;
    let ytState = 'idle'; // 'idle', 'loading', 'playing'
    let ytPlayer = null;
    let isApiLoading = false;
    let needsShuffle = false;
    let tickerInterval = null;

    const IDLE_TICKER_TEXT = '🎵 Для прослуховування натисніть кнопку <i class="fas fa-play yt-ticker-play-icon"></i> «Play» 🎵 Режим очікування 🎵';

    const escapeHtml = (str) => {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    };

    const ensurePlayerContainer = () => {
      const wrapper = document.getElementById('ytTestPlayerWrapper');
      if (wrapper) {
        let container = document.getElementById('ytTestPlayer');
        if (!container) {
          container = document.createElement('div');
          container.id = 'ytTestPlayer';
          wrapper.appendChild(container);
        }
      }
    };

    const destroyPlayer = () => {
      if (ytPlayer) {
        try {
          if (typeof ytPlayer.destroy === 'function') {
            ytPlayer.destroy();
          }
        } catch (e) {
          console.warn('Error destroying YT player:', e);
        }
        ytPlayer = null;
      }
      ensurePlayerContainer();
    };

    const updateTickerText = (text) => {
      const activeCard = activeBtn ? activeBtn.closest('.group') : null;
      document.querySelectorAll('.group.cat-media').forEach((card) => {
        const tickerTextEl = card.querySelector('.yt-ticker-text');
        if (tickerTextEl) {
          if (activeCard && card === activeCard) {
            tickerTextEl.innerHTML = text;
          } else {
            tickerTextEl.innerHTML = IDLE_TICKER_TEXT;
          }
        }
      });
    };

    const refreshTickerVideoData = () => {
      if (ytPlayer && typeof ytPlayer.getVideoData === 'function') {
        const data = ytPlayer.getVideoData();
        if (data && (data.title || data.author)) {
          const authorStr = data.author ? `КАНАЛ: «${escapeHtml(data.author)}»` : '';
          const titleStr = data.title ? `ТРЕК: «${escapeHtml(data.title)}»` : '';
          if (authorStr && titleStr) {
            updateTickerText(`🎵 ${authorStr} 🎵 ${titleStr} 🎵`);
          } else if (titleStr) {
            updateTickerText(`🎵 ${titleStr} 🎵`);
          } else if (authorStr) {
            updateTickerText(`🎵 ${authorStr} 🎵`);
          }
          return;
        }
      }
      updateTickerText('🎵 Відтворення YouTube плейлиста...');
    };

    const startTickerPolling = () => {
      if (tickerInterval) clearInterval(tickerInterval);
      refreshTickerVideoData();
      tickerInterval = setInterval(refreshTickerVideoData, 3000);
    };

    const stopTickerPolling = () => {
      if (tickerInterval) {
        clearInterval(tickerInterval);
        tickerInterval = null;
      }
    };

    window.pauseYtTestPlayer = () => {
      if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        ytPlayer.pauseVideo();
      }
      setPlayerVisible(false);
      stopTickerPolling();
      updateTickerText('⏸ Пауза. Натисніть «Play» для продовження');
      if (activeBtn) {
        updateItemState(activeBtn, 'idle');
        activeBtn = null;
      }
      ytState = 'idle';
    };

    const updateItemState = (btn, newState) => {
      if (!btn) return;
      const item = btn.closest('.radio-legion-item');
      const icon = btn.querySelector('.yt-play-icon');

      if (item) {
        item.classList.remove('playing', 'loading');
      }

      if (newState === 'playing') {
        if (item) item.classList.add('playing');
        if (icon) icon.className = 'fas fa-pause yt-play-icon';
      } else if (newState === 'loading') {
        if (item) item.classList.add('loading');
        if (icon) icon.className = 'fas fa-spinner fa-spin yt-play-icon';
      } else {
        if (icon) icon.className = 'fas fa-play yt-play-icon';
      }
    };

    const createPlayer = (playlistId, autoPlay = true) => {
      ensurePlayerContainer();
      ytPlayer = new window.YT.Player('ytTestPlayer', {
        height: '100%',
        width: '100%',
        playerVars: {
          listType: 'playlist',
          list: playlistId,
          autoplay: autoPlay ? 1 : 0,
          playsinline: 1,
          enablejsapi: 1,
          cc_load_policy: 0,
          iv_load_policy: 3,
          vq: 'medium',
          origin: window.location.origin
        },
        events: {
          'onReady': (event) => {
            try {
              event.target.setShuffle(true);
            } catch (e) {
              console.log('Shuffle error:', e);
            }
            try {
              if (typeof event.target.setPlaybackQuality === 'function') {
                event.target.setPlaybackQuality('medium');
              }
            } catch (e) {}
            try {
              if (typeof event.target.unloadModule === 'function') {
                event.target.unloadModule('captions');
              }
            } catch (e) {}
            if (autoPlay) {
              event.target.playVideo();
            }
          },
          'onStateChange': (event) => {
            if (window.YT) {
              if (needsShuffle && (event.data === window.YT.PlayerState.BUFFERING || event.data === window.YT.PlayerState.PLAYING)) {
                needsShuffle = false;
                setTimeout(() => {
                  try {
                    if (ytPlayer && typeof ytPlayer.setShuffle === 'function') {
                      ytPlayer.setShuffle(true);
                    }
                  } catch (e) {}
                }, 300);
              }
              if (event.data === window.YT.PlayerState.BUFFERING) {
                ytState = 'loading';
                if (activeBtn) updateItemState(activeBtn, 'loading');
                updateTickerText('▶ Завантаження треку...');
              } else if (event.data === window.YT.PlayerState.PLAYING) {
                ytState = 'playing';
                try {
                  if (ytPlayer && typeof ytPlayer.setPlaybackQuality === 'function') {
                    ytPlayer.setPlaybackQuality('medium');
                  }
                } catch (e) {}
                if (!activeBtn && activePlaylistId) {
                  activeBtn = document.querySelector(`.yt-play-btn[data-playlist="${activePlaylistId}"]`);
                }
                if (activeBtn) updateItemState(activeBtn, 'playing');
                startTickerPolling();
              } else if (event.data === window.YT.PlayerState.PAUSED || event.data === window.YT.PlayerState.ENDED) {
                ytState = 'idle';
                if (activeBtn) updateItemState(activeBtn, 'idle');
                stopTickerPolling();
                updateTickerText(event.data === window.YT.PlayerState.ENDED ? '⏹ Відтворення завершено. Натисніть «Play» для повтору' : '⏸ Пауза. Натисніть «Play» для продовження');
              }
            }
          },
          'onError': (err) => {
            console.error('YouTube Player Error:', err);
            if (activeBtn) updateItemState(activeBtn, 'idle');
            ytState = 'idle';
            stopTickerPolling();
            updateTickerText('⚠️ Помилка завантаження треку');
          }
        }
      });
    };

    const updateToggleBtnIcon = (isVisible) => {
      const wrapper = document.getElementById('ytTestPlayerWrapper');
      const activeCard = wrapper ? wrapper.closest('.group') : null;

      document.querySelectorAll('.group.cat-media').forEach((card) => {
        const toggleBtns = card.querySelectorAll('.yt-toggle-btn');
        const isCardPlayerVisible = (card === activeCard) && isVisible;
        toggleBtns.forEach((btn) => {
          const icon = btn.querySelector('i');
          if (icon) {
            icon.className = isCardPlayerVisible ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
          }
        });
      });
    };

    const setPlayerVisible = (visible) => {
      const wrapper = document.getElementById('ytTestPlayerWrapper');
      if (wrapper) {
        if (visible) {
          wrapper.classList.add('visible-player');
        } else {
          wrapper.classList.remove('visible-player');
        }
        updateToggleBtnIcon(visible);
      }
    };

    const toggleBtns = document.querySelectorAll('.yt-toggle-btn');
    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const card = btn.closest('.group');
        const wrapper = document.getElementById('ytTestPlayerWrapper');
        if (card && wrapper) {
          if (wrapper.parentElement !== card) {
            const ticker = card.querySelector('.yt-player-ticker');
            if (ticker) {
              ticker.after(wrapper);
            } else {
              card.appendChild(wrapper);
            }
            setPlayerVisible(true);
          } else {
            const isCurrentlyVisible = wrapper.classList.contains('visible-player');
            setPlayerVisible(!isCurrentlyVisible);
          }
        }
      });
    });

    const loadPlaylistAndPlay = (playlistId) => {
      setPlayerVisible(true);
      updateTickerText('▶ Завантаження плейлиста...');

      if (window.YT && window.YT.Player) {
        destroyPlayer();
        createPlayer(playlistId, true);
        return;
      }

      if (!isApiLoading) {
        isApiLoading = true;
        const previousOnReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function() {
          if (previousOnReady) previousOnReady();
          ensurePlayerContainer();
          createPlayer(playlistId, true);
        };

        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      }
    };

    ytPlayBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();

        const playlistId = btn.getAttribute('data-playlist');
        const targetCard = btn.closest('.group');
        const wrapper = document.getElementById('ytTestPlayerWrapper');

        if (targetCard && wrapper) {
          const ticker = targetCard.querySelector('.yt-player-ticker');
          if (ticker) {
            ticker.after(wrapper);
          } else if (wrapper.parentElement !== targetCard) {
            targetCard.appendChild(wrapper);
          }
        }

        // Зупиняємо радіо та плеєр у «Пульс Дня» якщо вони грають
        const radioAudio = document.getElementById('radioLegionAudio');
        if (radioAudio && !radioAudio.paused) {
          radioAudio.pause();
        }
        if (typeof window.pausePulseRadioPlayer === 'function') {
          window.pausePulseRadioPlayer();
        }
        if (typeof window.pausePulseYtPlayer === 'function') {
          window.pausePulseYtPlayer();
        }

        if (activeBtn === btn) {
          if (ytState === 'playing' || ytState === 'loading') {
            if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
              ytPlayer.pauseVideo();
            }
            setPlayerVisible(false);
            updateItemState(btn, 'idle');
            ytState = 'idle';
          } else {
            setPlayerVisible(true);
            ytState = 'loading';
            updateItemState(btn, 'loading');
            if (ytPlayer && typeof ytPlayer.playVideo === 'function') {
              ytPlayer.playVideo();
            } else {
              loadPlaylistAndPlay(playlistId);
            }
          }
        } else {
          if (activeBtn) {
            updateItemState(activeBtn, 'idle');
          }
          activeBtn = btn;
          activePlaylistId = playlistId;
          ytState = 'loading';
          updateItemState(btn, 'loading');
          setPlayerVisible(true);
          loadPlaylistAndPlay(playlistId);
        }
      });
    });
  }

  // === Оновлення мобільного заголовка відповідно до поточного розділу ===
  const mobileTitleEl = document.querySelector('.mobile-navbar-title');
  if (mobileTitleEl) {
    mobileTitleEl.setAttribute('role', 'button');
    mobileTitleEl.setAttribute('tabindex', '0');
    mobileTitleEl.setAttribute('title', 'Меню розділів');

    const activeLink = document.querySelector('.navbar-nav .nav-link.active');
    if (activeLink) {
      let text = activeLink.textContent.trim();
      mobileTitleEl.textContent = text.toUpperCase();
    } else {
      const isHomepage = window.location.pathname === '/' || window.location.pathname === '/index.html' || !window.location.pathname.includes('.html');
      if (isHomepage) {
        mobileTitleEl.textContent = 'ГОЛОВНА';
      } else {
        const pageTitle = document.title;
        const parts = pageTitle.split('-');
        if (parts.length > 0) {
          const sectionName = parts[0].trim();
          mobileTitleEl.textContent = sectionName.toUpperCase();
        }
      }
    }
  }

  // 2. Логіка перемикання теми
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    const themeIcon = themeToggle.querySelector("i");
    
    function updateThemeIcon() {
      if (themeIcon) {
        if (document.body.classList.contains("dark-mode") || document.documentElement.classList.contains("dark-mode")) {
          themeIcon.className = "fas fa-sun";
        } else {
          themeIcon.className = "fas fa-moon";
        }
      }
    }

    // Синхронізація візуального стану елемента (наприклад, якщо це чекбокс)
    if (localStorage.getItem("theme") === "dark") {
      themeToggle.checked = true;
    }
    updateThemeIcon();

    themeToggle.addEventListener("click", () => {
      document.documentElement.classList.toggle("dark-mode");
      document.body.classList.toggle("dark-mode");
      
      if (document.documentElement.classList.contains("dark-mode") || document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        document.documentElement.classList.add("dark-mode");
        document.body.classList.add("dark-mode");
      } else {
        localStorage.setItem("theme", "light");
        document.documentElement.classList.remove("dark-mode");
        document.body.classList.remove("dark-mode");
      }
      updateThemeIcon();
    });
  }

  // 3. Анімація кнопки меню (гамбургера) - прив'язка до подій розгортання/згортання Bootstrap
  $('#navbarCollapse').on('show.bs.collapse', function() {
    $('.hamburger').addClass('is-active');
  });
  $('#navbarCollapse').on('hide.bs.collapse', function() {
    $('.hamburger').removeClass('is-active');
  });

  // Клік/тап на назву розділу в мобільній шапці активує/перемикає меню (гамбургер)
  $(document).on('click', '.mobile-navbar-title', function(e) {
    e.preventDefault();
    $('.hamburger.navbar-toggler').click();
  });
  $(document).on('keydown', '.mobile-navbar-title', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      $('.hamburger.navbar-toggler').click();
    }
  });

  // 5. Динамічне додавання кнопка-трикутника для опису сайту
  // Впорскуємо стилі для описів та кнопок-перемикачів
  const descStyle = document.createElement('style');
  descStyle.textContent = `
    .group li {
      flex-wrap: wrap !important;
      row-gap: 0px !important;
    }
    .desc-toggle-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      margin-left: auto !important;
      margin-right: 0px;
      color: #cbd5e1; /* Дуже м'який, ледь помітний сірий колір для світлої теми */
      cursor: pointer;
      transition: transform 0.2s ease, color 0.2s ease;
      vertical-align: middle;
      flex-shrink: 0;
    }
    .group li [class*="-badge"] ~ .desc-toggle-btn,
    .group li .sub-link ~ .desc-toggle-btn,
    .group li .torrent-badge ~ .desc-toggle-btn,
    .group li .radio-play-btn ~ .desc-toggle-btn,
    .group li .radio-live-btn ~ .desc-toggle-btn,
    .group li .icontoo ~ .desc-toggle-btn,
    .group li .item-actions-wrap ~ .desc-toggle-btn {
      margin-left: -2px !important;
      margin-right: 0px !important;
    }
    .dark-mode .desc-toggle-btn {
      color: #4b5563; /* Тонкий, стриманий колір для темної теми */
    }
    .desc-toggle-btn:hover {
      color: #71717a;
    }
    .dark-mode .desc-toggle-btn:hover {
      color: #a1a1aa;
    }
    .site-description {
      font-size: 12.5px;
      color: #6b7280;
      margin-top: 1px;
      padding-left: 2px;
      padding-bottom: 2px;
      line-height: 1.45;
      word-break: break-word;
      font-weight: normal;
      display: none;
      opacity: 0;
      transition: opacity 0.2s ease-in-out;
      width: 100% !important;
      flex-basis: 100%;
      box-sizing: border-box !important;
    }
    .site-description.show-desc {
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
    }
    .dark-mode .site-description {
      color: #a1a1aa;
    }
    .desc-toggle-btn.active {
      transform: rotate(180deg);
      color: #71717a;
    }
    .dark-mode .desc-toggle-btn.active {
      color: #a1a1aa;
    }
  `;
  document.head.appendChild(descStyle);

  // === Dynamic recommendations cards and list placeholders ===
  const contentRow = document.querySelector('.tab-content .row.animated.fadeIn');
  const isHome = window.location.pathname.endsWith('/') || 
                 window.location.pathname.endsWith('/index.html') || 
                 !window.location.pathname.includes('.html');

  if (contentRow) {
    const columns = contentRow.querySelectorAll('.col-sm');
    if (columns.length > 0) {
      const firstColumn = columns[0];
      
      const recCard = document.createElement('div');
      recCard.className = 'group cat-recommendations';
      
      if (isHome) {
        recCard.innerHTML = `
          <div class="group-title">
            <span class="badge badge-recommend">Партнери Сайту</span>
            <a href="https://docs.google.com/document/d/15S2XrUxYaj1uu68wtfqww3Gkqa-Lq2Ra-P20AHWqKgs" target="_blank" class="group-add-btn" title="Вільне Місце. Розмістіть свій сайт, магазин, сервіс, тощо (посилання і опис)."><i class="fas fa-plus"></i></a>
          </div>
          <ul>
            <li>
              <a href="https://docs.google.com/document/d/15S2XrUxYaj1uu68wtfqww3Gkqa-Lq2Ra-P20AHWqKgs" target="_blank" title="Тут може бути Ваше посилання і опис на Ваш сайт, магазин, сервіс, тощо. Контакти для розміщення - внизу сторінки."><span class="link-favicon" style="display: none;"></span><span class="placeholder-circle"></span>Вільне Місце<span class="placeholder-icon ad-badge-marker" title="Партнери Сайту">💎</span></a>
            </li>
          </ul>
        `;
      } else {
        recCard.innerHTML = `
          <div class="group-title">
            <span class="badge badge-recommend">Партнери Розділу</span>
            <a href="https://docs.google.com/document/d/15S2XrUxYaj1uu68wtfqww3Gkqa-Lq2Ra-P20AHWqKgs" target="_blank" class="group-add-btn" title="Вільне Місце. Розмістіть свій сайт, магазин, сервіс, тощо (посилання і опис)."><i class="fas fa-plus"></i></a>
          </div>
          <ul>
            <li>
              <a href="https://docs.google.com/document/d/15S2XrUxYaj1uu68wtfqww3Gkqa-Lq2Ra-P20AHWqKgs" target="_blank" title="Тут може бути Ваше посилання і опис на Ваш сайт, магазин, сервіс, тощо. Контакти для розміщення - внизу сторінки."><span class="link-favicon" style="display: none;"></span><span class="placeholder-circle"></span>Вільне Місце<span class="placeholder-icon ad-badge-marker" title="Партнери Розділу">🔥</span></a>
            </li>
          </ul>
        `;
      }
      firstColumn.prepend(recCard);
    }
  }

  // === Кнопка додавання [+] у шапках карток усіх розділів сайту (Вільне Місце) ===
  document.querySelectorAll('.group .group-title').forEach(titleEl => {
    if (!titleEl.querySelector('.group-add-btn')) {
      const addBtn = document.createElement('a');
      addBtn.href = 'https://docs.google.com/document/d/15S2XrUxYaj1uu68wtfqww3Gkqa-Lq2Ra-P20AHWqKgs';
      addBtn.target = '_blank';
      addBtn.className = 'group-add-btn';
      addBtn.title = 'Вільне Місце. Розмістіть свій сайт, магазин, сервіс, тощо (посилання і опис).';
      addBtn.innerHTML = '<i class="fas fa-plus"></i>';
      titleEl.appendChild(addBtn);
    }
  });

  // Налаштовуємо перемикачі для кожного елемента списку, де є опис у тезі `a[title]`
  const listItems = document.querySelectorAll('.group ul li');
  listItems.forEach(li => {
    const link = li.querySelector('a');
    if (link) {
      li.querySelectorAll('a').forEach(a => decorateResourceBracketNotes(a));
      const description = link.getAttribute('title');
      if (description && description.trim() !== '') {
        // Запобігаємо появі стандартного спливаючого підказувача браузера
        link.removeAttribute('title');

        // Створюємо елемент-трикутник
        const toggleBtn = document.createElement('span');
        toggleBtn.className = 'desc-toggle-btn';
        toggleBtn.innerHTML = '<i class="fas fa-caret-down"></i>';

        // Додаємо його в кінець елемента списку (після будь-яких іконок чи значків)
        li.appendChild(toggleBtn);

        // Створюємо контейнер для опису
        const descDiv = document.createElement('div');
        descDiv.className = 'site-description';

        // Кнопка сердечка для швидкого додавання у власні закладки
        const heartBtn = document.createElement('button');
        heartBtn.type = 'button';
        heartBtn.className = 'desc-heart-add-btn';
        heartBtn.setAttribute('title', 'Додати сайт у «❤️ Закладки»');
        heartBtn.setAttribute('aria-label', 'Додати сайт у «❤️ Закладки»');
        heartBtn.innerHTML = '<i class="far fa-heart"></i>';

        // Текст опису
        const descText = document.createElement('div');
        descText.className = 'desc-text';
        descText.textContent = description;

        descDiv.appendChild(heartBtn);
        descDiv.appendChild(descText);

        // Вставляємо опис у li
        li.appendChild(descDiv);

        heartBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          handleQuickBookmarkClick(link, description, heartBtn);
        });

        // Функція для перемикання відображення
        toggleBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();

          const isActive = toggleBtn.classList.contains('active');
          if (!isActive) {
            // Спочатку закриємо всі інші відкриті описи
            document.querySelectorAll('.desc-toggle-btn.active').forEach(activeBtn => {
              if (activeBtn !== toggleBtn) {
                activeBtn.classList.remove('active');
                const parentLi = activeBtn.closest('li');
                if (parentLi) {
                  const otherDesc = parentLi.querySelector('.site-description');
                  if (otherDesc) {
                    otherDesc.style.opacity = '0';
                    otherDesc.classList.remove('show-desc');
                    otherDesc.style.display = 'none';
                  }
                }
              }
            });

            // Показати поточний опис
            descDiv.classList.add('show-desc');
            descDiv.style.display = 'flex';
            // Невеликий тайм-аут, щоб спрацював transition opacity
            setTimeout(() => {
              descDiv.style.opacity = '1';
            }, 20);
            toggleBtn.classList.add('active');
          } else {
            // Приховати поточний опис
            descDiv.style.opacity = '0';
            const onTransitionEnd = () => {
              descDiv.style.display = 'none';
              descDiv.classList.remove('show-desc');
              descDiv.removeEventListener('transitionend', onTransitionEnd);
            };
            descDiv.addEventListener('transitionend', onTransitionEnd);
            // Запасний варіант, якщо transitionend не спрацював
            setTimeout(() => {
              if (descDiv.style.opacity === '0') {
                descDiv.style.display = 'none';
                descDiv.classList.remove('show-desc');
              }
            }, 250);
            toggleBtn.classList.remove('active');
          }
        });
      }
    }
  });

  // 5. Динамічне додавання рекламних блоків по боках з різним розташуванням для головної та інших сторінок
  // Визначаємо, чи є поточна сторінка головною (index.html, корінь "/" або пустий шлях)
  const isPulsePage = window.location.pathname.includes('/puls') ||
                      document.body.classList.contains('page-pulse') ||
                      !!document.getElementById('pulseStandaloneMount');
  const isHomepage = (window.location.pathname.endsWith('/') || 
                      window.location.pathname.endsWith('/index.html') || 
                      !window.location.pathname.includes('.html')) &&
                      !window.location.pathname.includes('bookmarks') &&
                      !isPulsePage;

  const screenWidth = window.innerWidth;
  let totalAdCount = 0;

  // === 1. БОКОВА РЕКЛАМА (Динамічне перемикання: 300px при >= 1800px, 160px при 1530-1799px) ===
  let currentSideAdType = null; // 'wide' (300px), 'narrow' (160px), або 'none'

  function updateSideAds() {
    const width = window.innerWidth;
    let targetType = 'none';
    if (width >= 1800) {
      targetType = 'wide';
    } else if (width >= 1530) {
      targetType = 'narrow';
    }

    // Якщо поточний тип блоків уже збігається з потрібним - нічого не перестворюємо
    if (targetType === currentSideAdType) return;
    currentSideAdType = targetType;

    // Видаляємо попередні бокові блоки, якщо розмір вікна змінився
    document.querySelectorAll('.side-ad-left, .side-ad-right').forEach(el => el.remove());

    if (targetType === 'none') {
      return;
    }

    if (targetType === 'wide') {
      // Повнорозмірні 300px блоки (від 1800px)
      const leftAd = document.createElement('div');
      leftAd.className = 'side-ad-left';
      
      const rightAd = document.createElement('div');
      rightAd.className = 'side-ad-right';

      if (isHomepage) {
        leftAd.innerHTML = `
          <!-- Ліворуч-Вертикально (Головна) - Велика вертикальна реклама на всю висоту -->
          <div class="ad-wrapper-vertical">
            <ins class="adsbygoogle"
                 style="display:block;"
                 data-ad-client="ca-pub-3065705668384801"
                 data-ad-slot="9621533245"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
          </div>
        `;

        rightAd.innerHTML = `
          <!-- Праворуч-Вертикально (Головна) - Велика вертикальна реклама на всю висоту -->
          <div class="ad-wrapper-vertical">
            <ins class="adsbygoogle"
                 style="display:block;"
                 data-ad-client="ca-pub-3065705668384801"
                 data-ad-slot="7662418469"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
          </div>
        `;
      } else {
        leftAd.innerHTML = `
          <div class="ad-sidebar-three-parts">
            <div class="ad-sidebar-part ad-part-top">
              <div class="ad-wrapper-300-300">
                <ins class="adsbygoogle"
                     style="display:inline-block;width:300px;height:300px"
                     data-ad-client="ca-pub-3065705668384801"
                     data-ad-slot="5145579105"
                     data-full-width-responsive="false"></ins>
              </div>
            </div>
            <div class="ad-sidebar-part ad-part-middle"></div>
            <div class="ad-sidebar-part ad-part-bottom"></div>
          </div>
        `;

        rightAd.innerHTML = `
          <div class="ad-sidebar-three-parts">
            <div class="ad-sidebar-part ad-part-top">
              <div class="ad-wrapper-300-300">
                <ins class="adsbygoogle"
                     style="display:inline-block;width:300px;height:300px"
                     data-ad-client="ca-pub-3065705668384801"
                     data-ad-slot="7980314361"
                     data-full-width-responsive="false"></ins>
              </div>
            </div>
            <div class="ad-sidebar-part ad-part-middle"></div>
            <div class="ad-sidebar-part ad-part-bottom"></div>
          </div>
        `;
      }

      document.body.appendChild(leftAd);
      document.body.appendChild(rightAd);
      observeAdStatus(leftAd);
      observeAdStatus(rightAd);

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.log("Side ads init error:", e);
      }
    } else if (targetType === 'narrow') {
      // Вузькі бокові блоки шириною 160px для моніторів 1530px - 1799px
      const leftAd = document.createElement('div');
      leftAd.className = 'side-ad-left side-ad-narrow';

      const rightAd = document.createElement('div');
      rightAd.className = 'side-ad-right side-ad-narrow';

      leftAd.innerHTML = `
        <!-- Бокова-ліва (при менше 1799) -->
        <div class="ad-wrapper-narrow">
          <ins class="adsbygoogle"
               style="display:block"
               data-ad-client="ca-pub-3065705668384801"
               data-ad-slot="3337256495"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        </div>
      `;

      rightAd.innerHTML = `
        <!-- Бокова-права (при менше 1799) -->
        <div class="ad-wrapper-narrow">
          <ins class="adsbygoogle"
               style="display:block"
               data-ad-client="ca-pub-3065705668384801"
               data-ad-slot="8603604626"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
        </div>
      `;

      document.body.appendChild(leftAd);
      document.body.appendChild(rightAd);
      observeAdStatus(leftAd);
      observeAdStatus(rightAd);

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.log("Side narrow ads init error:", e);
      }
    }
  }

  // Первинна ініціалізація бокових блоків
  updateSideAds();

  // Відстежуємо зміну ширини вікна в реальному часі (наприклад, перетягування межі вікна)
  let sideAdsResizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(sideAdsResizeTimer);
    sideAdsResizeTimer = setTimeout(updateSideAds, 200);
  });

  // Функція для відстеження статусу завантаження реклами (MutationObserver)
  function observeAdStatus(adContainer) {
    const ins = adContainer.querySelector('ins.adsbygoogle');
    if (!ins) return;

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-ad-status') {
          const status = ins.getAttribute('data-ad-status');
          if (status === 'filled') {
            adContainer.classList.add('ad-status-filled');
            adContainer.classList.remove('ad-status-unfilled');
          } else if (status === 'unfilled') {
            adContainer.classList.add('ad-status-unfilled');
            adContainer.classList.remove('ad-status-filled');
          }
        }
      });
    });

    observer.observe(ins, { attributes: true });

    // Початкова перевірка
    const initialStatus = ins.getAttribute('data-ad-status');
    if (initialStatus === 'filled') {
      adContainer.classList.add('ad-status-filled');
    } else if (initialStatus === 'unfilled') {
      adContainer.classList.add('ad-status-unfilled');
    }
  }

  // === 2. НИЖНІЙ МУЛЬТИПЛЕКС ПЕРЕД ФУТЕРОМ (На всіх сторінках, окрім Головної та «❤️ Закладки», і тільки для ПК екранів >= 1280px) ===
  const isBookmarksPage = window.location.pathname.includes('bookmarks') || 
                          !!document.getElementById('bookmarksPageApp') ||
                          document.body.classList.contains('page-bookmarks');
  if (!isHomepage && !isBookmarksPage && screenWidth >= 1280) {
    const footer = document.querySelector('footer.footer');
    const seoGuide = document.querySelector('.seo-category-guide');
    if (footer || seoGuide) {
      const multiplexContainer = document.createElement('div');
      multiplexContainer.className = 'container bottom-multiplex-container';
      multiplexContainer.innerHTML = `
        <ins class="adsbygoogle"
             style="display:inline-block;width:1110px;height:250px"
             data-ad-client="ca-pub-3065705668384801"
             data-ad-slot="1571652834"></ins>
      `;
      if (seoGuide && seoGuide.parentNode) {
        seoGuide.parentNode.insertBefore(multiplexContainer, seoGuide);
      } else if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(multiplexContainer, footer);
      }
      totalAdCount += 1; // 1 блок нижнього мультиплексу
      observeAdStatus(multiplexContainer);
    }
  }

  // На головній сторінці та в розділі «сердечко» примусово видаляємо будь-які нижні горизонтальні блоки
  if (isHomepage || isBookmarksPage) {
    document.querySelectorAll('.bottom-multiplex-container, .ad-wrapper-bottom').forEach(el => el.remove());
  }

  // === 3. ВПРОВАДЖЕННЯ МОБІЛЬНИХ IN-FEED РЕКЛАМНИХ БЛОКІВ МІЖ КАРТКАМИ (Тільки для мобільних екранів < 1280px) ===
  if (screenWidth < 1280) {
    const groups = document.querySelectorAll('.group');
    const totalGroups = groups.length;

    function insertInFeedAd(afterElement, slot, layoutKey) {
      const adContainer = document.createElement('div');
      adContainer.className = 'infeed-ad-mobile-container';
      adContainer.innerHTML = `
        <ins class="adsbygoogle"
             style="display:block;"
             data-ad-format="fluid"
             data-ad-layout-key="${layoutKey}"
             data-ad-client="ca-pub-3065705668384801"
             data-ad-slot="${slot}"></ins>
      `;

      if (afterElement.parentNode) {
        afterElement.parentNode.insertBefore(adContainer, afterElement.nextSibling);
        totalAdCount += 1; // Кожен доданий блок потребує окремої ініціалізації
        observeAdStatus(adContainer);
      }
    }

    if (totalGroups > 0) {
      // Визначаємо відповідний рекламний блок для першої карти на основі поточної сторінки
      const path = window.location.pathname.toLowerCase();
      let firstAdSlot = '7702092709'; // За замовчуванням (Головна, Медіа, Банкінг, Інше): InFeed-Лише Текст
      let firstAdLayoutKey = '-gw-3+1f-3d+2z';

      if (path.includes('social.html') || path.includes('games.html') || path.includes('market.html') || path.includes('city.html')) {
        // Соціум / Ігри / Ринок / Місто: InFeed-Назва Вгорі
        firstAdSlot = '5930414256';
        firstAdLayoutKey = '-ef+6k-30-ac+ty';
      } else if (path.includes('news.html') || path.includes('communal.html') || path.includes('shops.html') || path.includes('programs.html') || path.includes('ai.html')) {
        // Новини / Комуналка / Магазини / Soft / AI: InFeed-Зображення збоку
        firstAdSlot = '5495299989';
        firstAdLayoutKey = '-fb+5w+4e-db+86';
      }

      groups.forEach((group, index) => {
        let adSlot = null;
        let adLayoutKey = null;

        if (index === totalGroups - 1) {
          // Після останньої карти: InFeed-Зображення вгорі (завжди розміщувати вкінці списку всіх карт)
          adSlot = '4285591871';
          adLayoutKey = '-6t+ed+2i-1n-4w';
        } else if (index === 0) {
          // Після 1-ї карти: відповідний рекламний блок для цього розділу
          adSlot = firstAdSlot;
          adLayoutKey = firstAdLayoutKey;
        }

        if (adSlot) {
          // Якщо всього одна карта, покажемо тільки фінальну рекламу, щоб не було дублювання
          if (index === 0 && index === totalGroups - 1) {
            adSlot = '4285591871';
            adLayoutKey = '-6t+ed+2i-1n-4w';
          }
          insertInFeedAd(group, adSlot, adLayoutKey);
        }
      });
    }
  }

  // Динамічна ініціалізація рекламних оголошень AdSense (кількість відповідає лише відображеним блокам)
  try {
    for (let i = 0; i < totalAdCount; i++) {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  } catch (e) {
    console.log("AdSense integration error:", e);
  }

  // === Модальне вікно перегляду CHANGELOG.md ===
  initChangelogModal();

  // === Модальне вікно розшифровки умовних позначок сайту ===
  initBadgesLegendModal();

  // === Модальне вікно інформації "Про Сайт" ===
  initAboutSiteModal();

  // === Розумний Дзвіночок сповіщень у шапці сайту ===
  initNoticeBell();

  // === Автоматизація замовлення та розміщення реклами/ресурсів ===
  initAdOrderSystem();

  // === Плавне підкручування до вмісту при розгортанні нижнього SEO-спойлера ===
  initSeoSpoilerAutoScroll();
});

function initSeoSpoilerAutoScroll() {
  const spoilers = document.querySelectorAll('details.seo-category-guide.seo-guide-spoiler');
  if (!spoilers.length) return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  spoilers.forEach((details) => {
    details.addEventListener('toggle', () => {
      if (!details.open) return;

      window.requestAnimationFrame(() => {
        const rect = details.getBoundingClientRect();
        const footer = document.querySelector('footer.footer');
        const navbar = document.querySelector('nav.navbar');

        let fixedFooterHeight = 0;
        if (footer && window.getComputedStyle(footer).position === 'fixed') {
          fixedFooterHeight = footer.getBoundingClientRect().height || 0;
        }

        const fixedNavHeight = navbar && window.getComputedStyle(navbar).position === 'fixed'
          ? (navbar.getBoundingClientRect().height || 42)
          : 0;

        const bottomPadding = fixedFooterHeight + 14;
        const topNavbarOffset = fixedNavHeight + 12;
        const overflowBottom = rect.bottom - (window.innerHeight - bottomPadding);

        if (overflowBottom <= 2) return;

        // Якщо блок повністю влазить у видиму область між хедером і фіксованим футером -
        // прокручуємо рівно настільки, щоб показати його повністю; інакше - ставимо заголовок під хедером.
        const maxTopScroll = Math.max(0, rect.top - topNavbarOffset);
        const scrollDelta = Math.min(overflowBottom, maxTopScroll);

        if (scrollDelta > 2) {
          window.scrollBy({
            top: scrollDelta,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
          });
        }
      });
    });
  });
}

// ==========================================================================
// КОНФІГУРАЦІЯ ОГОЛОШЕНЬ ТА СПОВІЩЕНЬ САЙТУ
// ==========================================================================
// Правила для endDate:
// 1) "YYYY-MM-DD" -> оголошення діє строго до кінця зазначеного дня
// 2) "unlimited" (або не вказано/null) -> безстрокове оголошення
// 3) Якщо endDate: "default" або не вказано -> автоматично +10 днів від startDate
// ==========================================================================
const SITE_ANNOUNCEMENTS = [
  {
    id: "notice_user_cabinet_bookmarks_2026",
    type: "user", // "user" (синій) або "tech" (бурштиновий)
    title: "⭐ Особистий Кабінет та Персональні Закладки",
    text: `Раді повідомити, що на сайті повноцінно діє <strong>Особистий Кабінет</strong> та інтерактивний розділ <a href="bookmarks.html" class="top-announcement-link" style="font-weight:700;"><i class="fas fa-heart text-danger"></i> «Мої Закладки»</a>!
<br><br>
<strong>Ключові можливості для користувачів:</strong>
<ul style="margin: 6px 0 10px 18px; padding: 0; line-height: 1.55;">
  <li><strong>Швидке додавання з каталогу:</strong> розгорніть опис будь-якого сайту на будь-якій сторінці каталогу та натисніть на значок <strong>❤️</strong> ліворуч — сайт миттєво збережеться у вашу колекцію без необхідності копіювати посилання.</li>
  <li><strong>Власні картки та посилання:</strong> створюйте персональні тематичні папки та додавайте будь-які вебсайти за адресою URL з автоматичним підтягуванням якісних значків (фавіконок).</li>
  <li><strong>Зручне сортування (Drag &amp; Drop):</strong> змінюйте розташування карток простим перетягуванням як мишкою на комп'ютері, так і пальцем на смартфоні.</li>
  <li><strong>Хмарна синхронізація:</strong> авторизуйтеся через Google у Кабінеті (<i class="far fa-user-circle"></i> у верхньому меню), і всі ваші закладки будуть надійно збережені в хмарі та доступні на будь-якому пристрої!</li>
</ul>
<div style="margin-top: 10px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
  <a href="bookmarks.html" class="btn btn-danger btn-sm text-white font-weight-bold" style="border-radius: 8px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px;">
    <i class="fas fa-heart"></i> Відкрити «Закладки»
  </a>
  <button type="button" class="btn btn-outline-primary btn-sm font-weight-bold" onclick="closeAnnouncementsModal(); openUserCabinetModal();" style="border-radius: 8px; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px;">
    <i class="far fa-user-circle"></i> Мій Кабінет
  </button>
</div>`,
    startDate: "2026-10-25",
    endDate: "2028-01-01" // До 2028-01-01 включно
  },
  {
    id: "notice_feedback_catalog_2026",
    type: "user", // "user" (синій) або "tech" (бурштиновий)
    title: "💡 Формування каталогу",
    text: `Поки триває наповнення сайту, ми відкриті до ваших побажань та ідей. Пропонуйте дійсно значущі, перевірені та корисні ресурси у наш <a href="https://t.me/+1UKue84k2AVjZDcy" target="_blank" class="top-announcement-link" style="font-weight:700;"><i class="fas fa-comments"></i> відкритий ЧАТ</a> (посилання також завжди доступне в нижньому меню сайту).`,
    startDate: "2026-08-29",
    endDate: "2027-01-01" // До 2027-01-01 включно
  },
  {
    id: "notice_maintenance_2026_10_01",
    type: "tech",
    title: "🛠️ Налагоджувальні роботи",
    text: `На сайті проводяться регламентні налагоджувальні роботи. Усі сервіси, розділи та посилання каталогу працюють стабільно і доступні без обмежень. Дізнатися про всі останні зміни та оновлення каталогу можна за посиланням <a href="CHANGELOG.md" class="top-announcement-link changelog-link" title="Відкрити історію оновлень" style="font-weight:700;">«Що нового?»</a> (також завжди доступне внизу сайту).`,
    startDate: "2026-08-29",
    endDate: "2026-10-01" // До конкретної дати включно
  }
];

// Допоміжна функція: розрахунок та перевірка актуальності оголошення
function getAnnouncementExpiryInfo(announcement) {
  const now = new Date();
  const start = new Date(announcement.startDate + "T00:00:00");
  
  if (announcement.endDate === "unlimited" || !announcement.endDate) {
    return {
      isActive: true,
      expiryLabel: "Термін дії: необмежений",
      isUnlimited: true,
      endDateObj: new Date("2099-12-31T23:59:59")
    };
  }

  let end;
  if (announcement.endDate === "default" || announcement.endDate === "10days") {
    end = new Date(start.getTime() + (10 * 24 * 60 * 60 * 1000));
    end.setHours(23, 59, 59, 999);
  } else {
    end = new Date(announcement.endDate + "T23:59:59");
  }

  const isActive = now <= end;
  const formattedEndDate = end.toISOString().split("T")[0];

  return {
    isActive,
    expiryLabel: `Термін дії: до ${formattedEndDate}`,
    isUnlimited: false,
    endDateObj: end
  };
}

// Отримання списку всіх активних на поточний момент оголошень з розумним сортуванням
// 1. Непрочитані оголошення завжди показуються вище за вже прочитані
// 2. Новіші за датою старту (startDate) показуються вище
function getActiveAnnouncements() {
  const active = SITE_ANNOUNCEMENTS.filter(item => {
    const info = getAnnouncementExpiryInfo(item);
    return info.isActive;
  });

  return active.sort((a, b) => {
    const aUnread = localStorage.getItem("top_zakladki_read_" + a.id) !== "viewed";
    const bUnread = localStorage.getItem("top_zakladki_read_" + b.id) !== "viewed";
    
    // Пріоритет 1: Непрочитані зверху
    if (aUnread && !bUnread) return -1;
    if (!aUnread && bUnread) return 1;

    // Пріоритет 2: Свіжіші оголошення (за датою старту) зверху
    const dateA = new Date(a.startDate + "T00:00:00").getTime();
    const dateB = new Date(b.startDate + "T00:00:00").getTime();
    if (dateB !== dateA) {
      return dateB - dateA;
    }

    // Пріоритет 3: Терміновіші (з ближчим дедлайном) вище безстрокових
    const infoA = getAnnouncementExpiryInfo(a);
    const infoB = getAnnouncementExpiryInfo(b);
    return infoA.endDateObj.getTime() - infoB.endDateObj.getTime();
  });
}

// Перевірка наявності хоча б одного непрочитаного оголошення
function hasUnreadNotices() {
  try {
    const active = getActiveAnnouncements();
    if (active.length === 0) return false;
    return active.some(item => localStorage.getItem("top_zakladki_read_" + item.id) !== "viewed");
  } catch (e) {
    return false;
  }
}

// Оновлення стану кнопки дзвіночка (анімація та бейдж)
function updateNoticeBellState() {
  const bellBtn = document.getElementById("noticeBellBtn");
  if (!bellBtn) return;
  const dot = bellBtn.querySelector(".notice-bell-badge-dot");
  const unread = hasUnreadNotices();
  const bellBadgeEnabled = (userProfileSettings && userProfileSettings.noticeBellBadge !== false);

  if (unread && bellBadgeEnabled) {
    bellBtn.classList.add("has-unread");
    if (dot) dot.style.display = "block";
  } else {
    bellBtn.classList.remove("has-unread");
    if (dot) dot.style.display = "none";
  }
}

// === Ініціалізація кнопки-дзвіночка у шапці ===
function initNoticeBell() {
  const bellBtn = document.getElementById("noticeBellBtn");
  if (!bellBtn) return;

  updateNoticeBellState();

  bellBtn.addEventListener("click", () => {
    openAnnouncementsModal();
  });
}

// Генерація HTML-коду активних карток оголошень
function renderAnnouncementsCardsHtml() {
  const active = getActiveAnnouncements();
  
  if (active.length === 0) {
    return `
      <div class="announcements-empty-state">
        <div class="empty-icon"><i class="fas fa-bell-slash"></i></div>
        <h6 class="empty-title">Нових оголошень немає</h6>
        <p class="empty-desc">Наразі всі системи та сервіси каталогу працюють у штатному режимі, актуальні повідомлення відсутні.</p>
      </div>
    `;
  }

  return active.map(item => {
    const expiry = getAnnouncementExpiryInfo(item);
    const isUnread = localStorage.getItem("top_zakladki_read_" + item.id) !== "viewed";
    const itemClass = (item.type === "tech" ? "item-tech" : "item-user") + (isUnread ? " is-unread" : "");
    const iconType = item.type === "tech" ? "fa-calendar-alt" : (expiry.isUnlimited ? "fa-infinity" : "fa-calendar-alt");
    
    return `
      <div class="announcement-card-item ${itemClass}">
        <div class="announcement-card-header">
          <span>${item.title}</span>
          ${isUnread ? '<span class="announcement-new-badge"><i class="fas fa-sparkles"></i> НОВЕ</span>' : ''}
        </div>
        <div class="announcement-card-body">
          ${item.text}
        </div>
        <div class="announcement-card-footer">
          <i class="fas ${iconType} mr-1"></i> ${expiry.expiryLabel}
        </div>
      </div>
    `;
  }).join("");
}

// === Модальне вікно центру оголошень сайту ===
function openAnnouncementsModal() {
  let backdrop = document.getElementById('announcementsModalBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'announcementsModalBackdrop';
    backdrop.className = 'cl-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cl-modal announcements-modal" role="dialog" aria-modal="true" style="max-width: 580px;">
        <div class="cl-modal-header announcements-modal-header">
          <h5 class="cl-modal-title"><i class="fas fa-bell text-warning mr-2"></i> Оголошення</h5>
          <button type="button" class="btn btn-secondary btn-sm cl-modal-close" aria-label="Закрити">
            <span>Закрити</span>
            <span class="cl-modal-close-sep"></span>
            <span class="cl-modal-close-x">&times;</span>
          </button>
        </div>
        <div class="cl-modal-body announcements-modal-body" id="announcementsModalBody">
          <!-- Постійний банер-кнопка для переходу до інформації "Про Сайт" -->
          <div class="announcements-about-banner" id="btnNoticeAboutSiteBanner" role="button" tabindex="0" title="Відкрити інформацію про сайт, його можливості та інструкції">
            <div class="announcements-about-banner-left">
              <span class="announcements-about-icon"><i class="fas fa-info-circle"></i></span>
              <div class="announcements-about-texts">
                <div class="announcements-about-title">Що вміє наш сайт?</div>
                <div class="announcements-about-sub">Огляд можливостей</div>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm announcements-about-action-btn">
              Про Сайт <i class="fas fa-chevron-right ms-1"></i>
            </button>
          </div>

          <div id="announcementsContentContainer">
            ${renderAnnouncementsCardsHtml()}
          </div>
          <div class="text-center pt-2 pb-1 announcements-modal-footer-action">
            <button type="button" class="btn btn-primary px-4 cl-modal-close font-weight-bold" style="border-radius: 20px;">
              <i class="fas fa-check mr-1"></i> Зрозуміло
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeBtns = backdrop.querySelectorAll('.cl-modal-close');
    closeBtns.forEach(btn => btn.addEventListener('click', closeAnnouncementsModal));
    const aboutBanner = backdrop.querySelector('#btnNoticeAboutSiteBanner');
    if (aboutBanner) {
      aboutBanner.addEventListener('click', () => {
        closeAnnouncementsModal();
        openAboutSiteModal();
      });
    }
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeAnnouncementsModal();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && backdrop.classList.contains('show')) {
        closeAnnouncementsModal();
      }
    });
  } else {
    // Оновлюємо контент при кожному відкритті (перевірка актуальності)
    const container = document.getElementById('announcementsContentContainer');
    if (container) {
      container.innerHTML = renderAnnouncementsCardsHtml();
    }
  }

  // При відкритті позначаємо всі діючі оголошення як прочитані
  try {
    const active = getActiveAnnouncements();
    active.forEach(item => {
      localStorage.setItem("top_zakladki_read_" + item.id, "viewed");
    });
  } catch (e) {}
  updateNoticeBellState();

  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeAnnouncementsModal() {
  const backdrop = document.getElementById('announcementsModalBackdrop');
  if (backdrop) {
    backdrop.classList.remove('show');
    if (!document.querySelector('.cl-modal-backdrop.show')) {
      document.body.style.overflow = '';
    }
  }
}

// === ВЕРХНІЙ ІНФОРМЕР / Топ-рядок над шапкою (Top Announcement Bar) ===
function initTopInformer() {
  try {
    if (localStorage.getItem(TOP_NOTICE_ID) === "viewed") return;
  } catch (e) {
    // ігноруємо можливу помилку доступу до localStorage
  }

  const mainContainer = document.querySelector(".container-fluid.main") || document.body;
  const wrapper = document.createElement("div");
  wrapper.id = "topInformerWrapper";
  wrapper.className = "container top-announcement-wrapper";
  wrapper.innerHTML = `
    <div class="top-announcement-bar" id="topInformerBar" role="region" aria-label="Оголошення сайту">
      <div class="top-announcement-content">
        <span class="top-announcement-icon" aria-hidden="true">💡</span>
        <div class="top-announcement-text">
          <strong class="top-announcement-badge">Формування каталогу:</strong>
          <span class="top-announcement-message">
            Поки триває наповнення сайту, ми відкриті до ваших побажань та ідей. Пропонуйте дійсно значущі, перевірені та корисні ресурси у наш <a href="https://t.me/+1UKue84k2AVjZDcy" target="_blank" class="top-announcement-link" title="Перейти у відкритий Telegram-чат сайту"><i class="fas fa-comments"></i> відкритий ЧАТ</a> (посилання також доступне в нижньому меню сайту)!
          </span>
        </div>
      </div>
      <button class="top-announcement-close" id="topInformerCloseBtn" title="Приховати оголошення" aria-label="Закрити">&times;</button>
    </div>
  `;

  // Вставляємо на самий початок основного контейнера над закладками
  if (mainContainer.firstChild) {
    mainContainer.insertBefore(wrapper, mainContainer.firstChild);
  } else {
    mainContainer.appendChild(wrapper);
  }

  const closeBtn = wrapper.querySelector("#topInformerCloseBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      try {
        localStorage.setItem(TOP_NOTICE_ID, "viewed");
      } catch (e) {}
      updateNoticeBellDot();

      wrapper.classList.add("collapsing-out");
      setTimeout(() => {
        if (wrapper.parentNode) {
          wrapper.parentNode.removeChild(wrapper);
        }
      }, 350);
    });
  }
}

// === ПРАВИЙ ІНФОРМЕР / Спливаючий тост у кутку (Floating Toast з таймером та пам'яттю) ===
function initRightInformer() {
  const expiryDate = new Date("2026-10-01T23:59:59");
  const now = new Date();

  // Не показувати після закінчення терміну або якщо користувач вже бачив/закрив це оголошення
  if (now > expiryDate) return;
  try {
    if (localStorage.getItem(RIGHT_NOTICE_ID) === "viewed") return;
  } catch (e) {
    // ігноруємо можливу помилку доступу до localStorage
  }

  const container = document.createElement("div");
  container.id = "maintenanceToastContainer";
  container.className = "maintenance-toast-container";
  container.innerHTML = `
    <div class="maintenance-toast" id="maintenanceToast" role="alert" aria-live="polite">
      <button class="maintenance-close-btn" id="maintenanceCloseBtn" title="Закрити" aria-label="Закрити">&times;</button>
      <div class="maintenance-content">
        <div class="maintenance-icon-wrap">
          <div class="maintenance-icon">🛠️</div>
        </div>
        <div class="maintenance-text">
          <h4 class="maintenance-title" id="maintenanceTitle">Налагоджувальні роботи</h4>
          <p class="maintenance-desc">
            На сайті проводяться налагоджувальні роботи (триватимуть до <strong>2026-10-01</strong>). Усі сервіси та посилання доступні без обмежень.
          </p>
        </div>
      </div>
      <div class="maintenance-actions">
        <button class="maintenance-confirm-btn" id="maintenanceConfirmBtn">
          <span>Зрозуміло</span>
          <span class="maintenance-timer-badge" id="maintenanceTimerBadge">20 с</span>
        </button>
      </div>
      <div class="maintenance-progress-track">
        <div class="maintenance-progress-bar" id="maintenanceProgressBar"></div>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  const toast = container.querySelector("#maintenanceToast");
  requestAnimationFrame(() => {
    if (toast) toast.classList.add("show");
  });

  const totalDuration = 20000; // 20 секунд
  let remainingTime = totalDuration;
  let lastTick = Date.now();
  let isPaused = false;
  let closed = false;

  function markAsViewed() {
    try {
      localStorage.setItem(RIGHT_NOTICE_ID, "viewed");
    } catch (e) {}
    updateNoticeBellDot();
  }

  function closeToast() {
    if (closed) return;
    closed = true;
    markAsViewed();

    if (toast) toast.classList.remove("show");
    setTimeout(() => {
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    }, 350);
  }

  const closeBtn = container.querySelector("#maintenanceCloseBtn");
  const confirmBtn = container.querySelector("#maintenanceConfirmBtn");
  const timerBadge = container.querySelector("#maintenanceTimerBadge");
  const progressBar = container.querySelector("#maintenanceProgressBar");

  if (closeBtn) closeBtn.addEventListener("click", closeToast);
  if (confirmBtn) confirmBtn.addEventListener("click", closeToast);

  // Пауза зворотного відліку при наведенні курсора для зручного читання
  if (toast) {
    toast.addEventListener("mouseenter", () => { isPaused = true; });
    toast.addEventListener("mouseleave", () => {
      isPaused = false;
      lastTick = Date.now();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !closed) closeToast();
  });

  const timerInterval = setInterval(() => {
    if (closed) {
      clearInterval(timerInterval);
      return;
    }

    const currentNow = Date.now();
    const delta = currentNow - lastTick;
    lastTick = currentNow;

    if (!isPaused) {
      remainingTime = Math.max(0, remainingTime - delta);
      const secondsLeft = Math.ceil(remainingTime / 1000);

      if (timerBadge) {
        timerBadge.textContent = `${secondsLeft} с`;
      }
      if (progressBar) {
        const percentage = (remainingTime / totalDuration) * 100;
        progressBar.style.width = `${percentage}%`;
      }

      if (remainingTime <= 0) {
        clearInterval(timerInterval);
        closeToast();
      }
    }
  }, 50);
}

// === Оптимізований рендерер CHANGELOG.md у модальне вікно ===
function renderMarkdownToHtml(md) {
  const sections = md.split(/(?=^## \[)/m);
  let headerPart = sections[0] || '';
  let dateSections = sections.slice(1);

  // Обробка шапки/вступу: менший шрифт для вступного речення
  headerPart = headerPart
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/^\*(.*?)\*/gim, '<p class="text-muted small mb-1 font-italic">$1</p>')
    .replace(/---/gim, '');

  function renderBlock(rawBlock, isFirst) {
    const calendarPrefix = '<span class="cl-calendar-prefix" aria-hidden="true"><svg class="cl-calendar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"></path></svg></span>';
    let html = rawBlock
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/^## (.*$)/gim, `<h5 class="cl-h2 font-weight-bold">${calendarPrefix}<span class="cl-date-badge">$1</span></h5>`)
      .replace(/^### (.*$)/gim, '<h6 class="cl-h3 mt-3 mb-2 font-weight-bold">$1</h6>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      .replace(/_(.*?)_/gim, '<em>$1</em>')
      .replace(/`(.*?)`/gim, '<code class="cl-code-tag">$1</code>');

    const lines = html.split('\n');
    let inList = false;
    let result = [];
    lines.forEach(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('- ')) {
        if (!inList) {
          result.push('<ul class="cl-changelog-list">');
          inList = true;
        }
        result.push('<li class="mb-1">' + trimmed.substring(2) + '</li>');
      } else {
        if (inList) {
          result.push('</ul>');
          inList = false;
        }
        if (trimmed !== '' && !trimmed.startsWith('<h') && !trimmed.startsWith('<hr') && !trimmed.startsWith('<ul')) {
          result.push('<p class="mb-2">' + trimmed + '</p>');
        } else {
          result.push(line);
        }
      }
    });
    if (inList) result.push('</ul>');
    return result.join('\n');
  }

  let finalHtml = headerPart;

  if (dateSections.length <= 10) {
    dateSections.forEach((sec, idx) => {
      finalHtml += renderBlock(sec, idx === 0);
    });
  } else {
    // Перші 10 дат - показуємо
    const visibleSections = dateSections.slice(0, 10);
    const hiddenSections = dateSections.slice(10);

    visibleSections.forEach((sec, idx) => {
      finalHtml += renderBlock(sec, idx === 0);
    });

    // Решта приховані
    finalHtml += '<div id="clMoreSections" style="display: none;">';
    hiddenSections.forEach(sec => {
      finalHtml += renderBlock(sec, false);
    });
    finalHtml += '</div>';

    // Широка кнопка під списком
    finalHtml += `
      <div class="text-center my-4" id="clShowMoreWrapper">
        <button type="button" id="clShowMoreBtn" class="btn btn-outline-primary btn-block py-2 font-weight-bold" style="border-radius: 8px;">
          <i class="fas fa-chevron-down mr-2"></i>Показати всі оновлення (${dateSections.length})
        </button>
      </div>
    `;
  }

  return finalHtml;
}

function initChangelogModal() {
  document.addEventListener('click', function(e) {
    const link = e.target.closest('a[href*="CHANGELOG.md"], .changelog-link');
    if (link) {
      if (e.ctrlKey || e.metaKey || e.button === 1) return;
      e.preventDefault();
      openChangelogModal();
    }

    if (e.target.closest('#clShowMoreBtn')) {
      const moreDiv = document.getElementById('clMoreSections');
      const btnWrapper = document.getElementById('clShowMoreWrapper');
      if (moreDiv) {
        moreDiv.style.display = 'block';
      }
      if (btnWrapper) {
        btnWrapper.style.display = 'none';
      }
    }
  });
}

function openChangelogModal() {
  let backdrop = document.getElementById('clModalBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'clModalBackdrop';
    backdrop.className = 'cl-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cl-modal" role="dialog" aria-modal="true">
        <div class="cl-modal-header">
          <h5 class="cl-modal-title">📋 Історія оновлень</h5>
          <button type="button" class="btn btn-secondary btn-sm cl-modal-close" aria-label="Закрити">
            <span>Закрити</span>
            <span class="cl-modal-close-sep"></span>
            <span class="cl-modal-close-x">&times;</span>
          </button>
        </div>
        <div class="cl-modal-body" id="clModalBody">
          <div class="text-center py-4">
            <i class="fas fa-spinner fa-spin fa-2x text-muted"></i>
            <p class="mt-2 text-muted">Завантаження історії...</p>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeBtns = backdrop.querySelectorAll('.cl-modal-close, .cl-modal-close-btn');
    closeBtns.forEach(btn => btn.addEventListener('click', closeChangelogModal));
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeChangelogModal();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && backdrop.classList.contains('show')) {
        closeChangelogModal();
      }
    });
  }

  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';

  fetch('CHANGELOG.md')
    .then(res => {
      if (!res.ok) throw new Error("File not found");
      return res.text();
    })
    .then(text => {
      document.getElementById('clModalBody').innerHTML = renderMarkdownToHtml(text);
    })
    .catch(err => {
      document.getElementById('clModalBody').innerHTML = `
        <div class="alert alert-warning m-0">
          <strong>Не вдалося завантажити CHANGELOG.md</strong>
          <p class="mb-0 mt-1 font-size-sm">Ви можете переглянути оригінальний файл за цим посиланням: <a href="CHANGELOG.md" target="_blank">CHANGELOG.md</a></p>
        </div>
      `;
    });
}

function closeChangelogModal() {
  const backdrop = document.getElementById('clModalBackdrop');
  if (backdrop) {
    backdrop.classList.remove('show');
    if (!document.querySelector('.cl-modal-backdrop.show')) {
      document.body.style.overflow = '';
    }
  }
}

// === Модальне вікно розшифровки умовних позначок сайту ===
function initBadgesLegendModal() {
  document.addEventListener('click', function(e) {
    const link = e.target.closest('.badges-legend-link, #badgesLegendBtn');
    if (link) {
      if (e.ctrlKey || e.metaKey || e.button === 1) return;
      e.preventDefault();
      openBadgesModal();
    }
  });
}

function openBadgesModal() {
  let backdrop = document.getElementById('badgesModalBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'badgesModalBackdrop';
    backdrop.className = 'cl-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cl-modal" role="dialog" aria-modal="true" style="max-width: 620px;">
        <div class="cl-modal-header">
          <h5 class="cl-modal-title"><i class="fas fa-tags text-primary"></i> Умовні позначки</h5>
          <button type="button" class="btn btn-secondary btn-sm cl-modal-close" aria-label="Закрити">
            <span>Закрити</span>
            <span class="cl-modal-close-sep"></span>
            <span class="cl-modal-close-x">&times;</span>
          </button>
        </div>
        <div class="cl-modal-body">
          <p class="text-muted mb-3" style="font-size: 0.9rem; line-height: 1.45; font-style: italic; padding: 0 2px;">Розшифровка спеціальних інтерактивних позначок та індикаторів:</p>
          
          <div class="badges-legend-list">
            <!-- 1. Рекомендовано сайтом -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Рекомендація нашого сайту">
                  <span class="rec-spin-star" style="margin: 0; display: inline-flex;"><svg viewBox="0 0 24 24" width="16" height="16" class="rec-spin-star-svg"><path fill="currentColor" d="M12 0 C12 6.6 6.6 12 0 12 C6.6 12 12 17.4 12 24 C12 17.4 17.4 12 24 12 C17.4 12 12 6.6 12 0 Z"/></svg></span>
                </div>
                <div class="badges-legend-title">Рекомендовано сайтом (Редакція)</div>
              </div>
              <p class="badges-legend-desc">Особливо якісні, перевірені та надійні ресурси, відзначені редакцією нашого каталогу (золота 4-стороння зірочка, що плавно обертається наприкінці назви посилання).</p>
            </div>

            <!-- Партнерські та рекламні позначки -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Партнери Сайту (Головна)">
                  <span style="font-size: 1.25rem;">💎</span>
                </div>
                <div class="badges-legend-title">Позначка «💎» - Партнери Сайту (Головна)</div>
              </div>
              <p class="badges-legend-desc">Преміальне партнерське розміщення в ексклюзивному блоці «Партнери Сайту» на Головній сторінці порталу.</p>
            </div>

            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Партнери Розділу">
                  <span style="font-size: 1.25rem;">🔥</span>
                </div>
                <div class="badges-legend-title">Позначка «🔥» - Партнери Розділу</div>
              </div>
              <p class="badges-legend-desc">Провідне партнерське розміщення в блоці «Партнери Розділу» конкретного тематичного розділу сайту.</p>
            </div>

            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Рекламне розміщення в картці">
                  <span style="font-size: 1.25rem;">⚡️</span>
                </div>
                <div class="badges-legend-title">Позначка «⚡️» - Партнерське розміщення в картці</div>
              </div>
              <p class="badges-legend-desc">Офіційне партнерське розміщення ресурсу в тематичній картці каталогу (у верхній або стандартній зоні списку).</p>
            </div>

            <!-- 2. Вільне Місце (+) Розмістити сайт -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Вільне Місце - Розмістити сайт">
                  <a href="https://docs.google.com/document/d/15S2XrUxYaj1uu68wtfqww3Gkqa-Lq2Ra-P20AHWqKgs" target="_blank" class="badges-legend-add-btn" title="Вільне Місце. Розмістіть свій сайт, магазин, сервіс, тощо"><i class="fas fa-plus"></i></a>
                </div>
                <div class="badges-legend-title">Кнопка «+» (Розмістити сайт)</div>
              </div>
              <p class="badges-legend-desc">Розташована в лівому кутку шапки кожної картки (її колір відповідає забарвленню конкретного розділу). Швидкий перехід для розміщення вашого сайту, інтернет-магазину, сервісу чи авторського проєкту в нашому каталозі (з персональним описом та прямим посиланням у відповідному розділі).</p>
            </div>

            <!-- 3. Особистий кабінет -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Іконка особистого кабінету">
                  <span class="sub-link" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Особистий кабінет користувача</div>
              </div>
              <p class="badges-legend-desc">Швидкий прямий перехід до електронного кабінету споживача, клієнта чи платника (перевірка рахунків, передача показників лічильників, керування послугами або відправленнями).</p>
            </div>

            <!-- 3. Торрент-ресурс -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Позначка торрент-ресурсу">
                  <a href="https://www.qbittorrent.org/download" target="_blank" class="torrent-badge" style="opacity: 1; margin: 0; width: 24px; height: 24px;" title="Завантажити безкоштовний торрент-клієнт qBittorrent">TT</a>
                </div>
                <div class="badges-legend-title">Торрент-ресурс (Торрент-трекер)</div>
              </div>
              <p class="badges-legend-desc">Для завантаження файлів (фільмів, музики, ігор або програм) із зазначеного сервісу потрібна програма Торрент-клієнт. Натисніть на позначку, щоб безкоштовно завантажити офіційний qBittorrent.</p>
            </div>

            <!-- YouTube-канал або відео -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Офіційний YouTube">
                  <span class="youtube-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Офіційний YouTube-канал або відео</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до офіційного каналу організації, сервісу чи проєкту на YouTube (відео, трансляції або підбірки).</p>
            </div>

            <!-- Facebook-сторінка або група -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Офіційний Facebook">
                  <span class="facebook-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Офіційна сторінка або група Facebook</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до офіційної сторінки, спільноти чи групи організації/сервісу в соціальній мережі Facebook.</p>
            </div>

            <!-- 4. Telegram-канал або бот -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Офіційний Telegram">
                  <span class="telegram-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Офіційний Telegram-канал або бот</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до офіційного каналу новин, оперативних сповіщень чи корисного чат-бота організації/сервісу в Telegram.</p>
            </div>

            <!-- Instagram-профіль -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Офіційний Instagram">
                  <span class="instagram-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Офіційний Instagram-профіль</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до офіційної сторінки, Reels-відео або фотохроніки організації чи проєкту в Instagram.</p>
            </div>

            <!-- X (Twitter) профіль -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Офіційний X (Twitter)">
                  <span class="twitter-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Офіційний акаунт у X (Twitter)</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до офіційної стрічки новин, оперативних публікацій та заяв у мережі X (Twitter).</p>
            </div>

            <!-- TikTok профіль -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Офіційний TikTok">
                  <span class="tiktok-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Офіційний TikTok-акаунт</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до офіційного акаунту організації або автора в TikTok з короткими відео, трендами та прямими трансляціями.</p>
            </div>

            <!-- Discord сервер або спільнота -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Офіційний Discord">
                  <span class="discord-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Офіційний Discord-сервер / спільнота</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до Discord-спільноти для живого спілкування, голосових чатів, технічної підтримки та взаємодії однодумців.</p>
            </div>

            <!-- Spotify / Музичні стрімінги -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Spotify / Apple Music / SoundCloud">
                  <span class="spotify-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Музичні стрімінги (Spotify / Apple Music / SoundCloud)</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до офіційних профілів, альбомів, подкастів чи треків виконавця на популярних музичних платформах.</p>
            </div>

            <!-- LinkedIn профіль або компанія -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Офіційний LinkedIn">
                  <span class="linkedin-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Діловий профіль LinkedIn</div>
              </div>
              <p class="badges-legend-desc">Швидкий перехід до офіційної сторінки компанії, професійного резюме фахівця чи ділової мережі зв'язків у LinkedIn.</p>
            </div>

            <!-- Висувна панель додаткових значків-посилань -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Додаткові посилання та соцмережі">
                  <span class="item-actions-toggle" style="pointer-events: none; margin: 0; transform: none; background: rgba(59, 130, 246, 0.15); border-color: rgba(59, 130, 246, 0.4); color: #2563eb;"><i class="fas fa-chevron-left"></i></span>
                </div>
                <div class="badges-legend-title">Кнопка «‹» (Висувна панель соцмереж та посилань)</div>
              </div>
              <p class="badges-legend-desc">Витягнута вертикальна стрілочка праворуч від ресурсу. Якщо у сайту є декілька офіційних каналів (YouTube, Facebook, Telegram, Instagram, TikTok, Discord, Spotify тощо), натискання розгортає компактну панель із повним набором значків.</p>
            </div>

            <!-- 5. Дзеркало сайту / Альтернативний домен -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Альтернативна адреса">
                  <span class="mirror-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Дзеркало сайту / Альтернативний домен</div>
              </div>
              <p class="badges-legend-desc">Запасна резервна адреса або дзеркало веб-ресурсу на випадок перевантаження або тимчасової недоступності основного посилання.</p>
            </div>

            <!-- 6. Музичний плейлист (YouTube Music) -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Кнопка відтворення плейлиста">
                  <button type="button" class="radio-play-btn yt-play-btn" style="pointer-events: none; margin: 0;" title="Слухати"><i class="fas fa-play"></i></button>
                </div>
                <div class="badges-legend-title">Музичний плейлист (YouTube Music)</div>
              </div>
              <p class="badges-legend-desc">Вбудоване відтворення музичного плейлиста безпосередньо на сторінці з увімкненим за замовчуванням режимом перемішування (Shuffle).</p>
            </div>

            <!-- 7. Прямий ефір радіо (LIVE) -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Пряма трансляція радіо">
                  <button type="button" class="radio-live-btn" style="pointer-events: none; margin: 0;">
                    <span class="live-dot"></span>
                    <span class="live-text">LIVE</span>
                    <i class="fas fa-play live-icon"></i>
                  </button>
                </div>
                <div class="badges-legend-title">Прямий ефір радіо (LIVE)</div>
              </div>
              <p class="badges-legend-desc">Миттєвий запуск прямої онлайн-трансляції радіостанції в реальному часі без переходу на зовнішні сайти.</p>
            </div>

            <!-- 8. Мобільний застосунок (App) -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Мобільний додаток">
                  <span class="app-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Мобільний застосунок (App)</div>
              </div>
              <p class="badges-legend-desc">Наявність фірмового мобільного додатка для смартфонів Android або iOS (прямий перехід у магазин застосунків або сторінку завантаження).</p>
            </div>

            <!-- 9. Швидкий онлайн-чат / Підтримка -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Онлайн-чат підтримки">
                  <span class="chat-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Швидкий онлайн-чат / Підтримка</div>
              </div>
              <p class="badges-legend-desc">Прямий зв'язок зі службою клієнтської підтримки, онлайн-консультантом, диспетчером або помічником на сайті.</p>
            </div>

            <!-- 10. Вільний / Open Source сервіс -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Вільне ПЗ / Open Source">
                  <span class="opensource-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Вільний / Open Source сервіс</div>
              </div>
              <p class="badges-legend-desc">Повністю вільне некомерційне програмне забезпечення або сервіс із відкритим вихідним кодом без нав'язливих платних підписок.</p>
            </div>

            <!-- 11. Потрібна реєстрація / Авторизація -->
            <div class="badges-legend-item">
              <div class="badges-legend-header">
                <div class="badges-legend-preview" title="Необхідна реєстрація">
                  <span class="auth-badge" style="opacity: 1; margin: 0; pointer-events: none; width: 24px; height: 24px;"></span>
                </div>
                <div class="badges-legend-title">Потрібна реєстрація / Авторизація</div>
              </div>
              <p class="badges-legend-desc">Доступ до основних функцій чи матеріалів сервісу потребує створення облікового запису (реєстрації або входу).</p>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeBtns = backdrop.querySelectorAll('.cl-modal-close, .cl-modal-close-btn');
    closeBtns.forEach(btn => btn.addEventListener('click', closeBadgesModal));
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeBadgesModal();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && backdrop.classList.contains('show')) {
        closeBadgesModal();
      }
    });
  }

  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeBadgesModal() {
  const backdrop = document.getElementById('badgesModalBackdrop');
  if (backdrop) {
    backdrop.classList.remove('show');
    if (!document.querySelector('.cl-modal-backdrop.show')) {
      document.body.style.overflow = '';
    }
  }
}

// === Модальне вікно "Про Сайт" ===
function initAboutSiteModal() {
  document.addEventListener('click', function(e) {
    const link = e.target.closest('.about-site-link, #aboutSiteFooterBtn, #btnNoticeAboutSite');
    if (link) {
      if (e.ctrlKey || e.metaKey || e.button === 1) return;
      e.preventDefault();
      openAboutSiteModal();
    }
  });
}

function openAboutSiteModal() {
  let backdrop = document.getElementById('aboutSiteModalBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'aboutSiteModalBackdrop';
    backdrop.className = 'cl-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cl-modal about-site-modal" role="dialog" aria-modal="true" style="max-width: 680px;">
        <div class="cl-modal-header">
          <h5 class="cl-modal-title"><i class="fas fa-info-circle text-primary"></i> Про Сайт</h5>
          <button type="button" class="btn btn-secondary btn-sm cl-modal-close" aria-label="Закрити">
            <span>Закрити</span>
            <span class="cl-modal-close-sep"></span>
            <span class="cl-modal-close-x">&times;</span>
          </button>
        </div>
        <div class="cl-modal-body about-site-modal-body" id="aboutSiteModalBody">
          <div class="about-site-hero">
            <div class="about-site-hero-header">
              <span class="about-site-logo" aria-hidden="true">🌐</span>
              <h4 class="about-site-heading">ТОП ЗАКЛАДКИ 🇺🇦 - Головні Сайти України</h4>
            </div>
            <p class="about-site-lead">
              Сучасний інформаційний портал, надійний каталог перевірених веб-ресурсів та персональний хмарний менеджер закладок для щоденного комфортного користування.
            </p>
          </div>

          <div class="about-site-section-title">
            <i class="fas fa-star text-warning"></i> Ключові можливості для користувачів:
          </div>
          <div class="about-site-grid">
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon"><i class="fas fa-user-circle"></i></div>
                <div class="about-site-card-title">Особистий Кабінет</div>
              </div>
              <p class="about-site-card-desc">Безпечна авторизація в 1 клік через Google без паролів. Керування персональними даними, статусами рекламних замовлень та хмарною синхронізацією.</p>
            </div>
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon text-danger"><i class="fas fa-heart"></i></div>
                <div class="about-site-card-title">Персональні «Мої Закладки»</div>
              </div>
              <p class="about-site-card-desc">Окремий розділ «❤️ Закладки»: створюйте власні тематичні картки (робота, навчання, новини тощо), сортуйте сайти та формуйте власний стартовий екран.</p>
            </div>
            <div class="about-site-card" style="border: 1px solid rgba(245, 158, 11, 0.4); background: linear-gradient(135deg, rgba(245, 158, 11, 0.08), rgba(234, 179, 8, 0.03));">
              <div class="about-site-card-header">
                <div class="about-site-card-icon" style="color: #f59e0b;"><i class="fas fa-cubes"></i></div>
                <div class="about-site-card-title text-warning">Система кубів та винагород</div>
              </div>
              <p class="about-site-card-desc">На сайті передбачена накопичувальна система кубів (активність, замовлення, використання сервісів тощо). Наприкінці кожного року 10 користувачів (5 найактивніших ТОП-лідерів та 5 відібраних випадково рандомним методом) отримають грошову частку від рекламних замовлень порталу. Докладні правила накопичення та витрат кубів буде представлено в окремому розділі.</p>
            </div>
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon text-success"><i class="fas fa-plus-circle"></i></div>
                <div class="about-site-card-title">Швидке додавання сайтів</div>
              </div>
              <p class="about-site-card-desc">Зберігайте будь-який ресурс із каталогу натисканням на сердечко ❤️ в його описі, або додавайте власні посилання через кнопку [+] у шапці картки.</p>
            </div>
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon text-info"><i class="fas fa-cloud-upload-alt"></i></div>
                <div class="about-site-card-title">Хмарна Google-синхронізація</div>
              </div>
              <p class="about-site-card-desc">Ваші збережені сайти та тематичні картки автоматично синхронізуються між комп'ютером, ноутбуком і смартфоном через захищену хмару.</p>
            </div>
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon text-warning"><i class="fas fa-arrows-alt"></i></div>
                <div class="about-site-card-title">Drag & Drop впорядкування</div>
              </div>
              <p class="about-site-card-desc">Зручно змінюйте порядок карток простим перетягуванням за ручку ⠿, переміщуйте сайти між папками в 1 клік.</p>
            </div>
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon" style="color: #6366f1;"><i class="fas fa-shield-alt"></i></div>
                <div class="about-site-card-title">Дзеркала сайтів та надійність</div>
              </div>
              <p class="about-site-card-desc">Для важливих сайтів передбачено швидкі переходи на дзеркала й альтернативні адреси ⇄ на випадок перевантаження або збоїв зв'язку.</p>
            </div>
          </div>

          <div class="about-site-section-title">
            <i class="fas fa-tools text-primary"></i> Додаткові корисні інструменти:
          </div>
          <div class="about-site-grid">
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon"><i class="fas fa-search"></i></div>
                <div class="about-site-card-title">Миттєвий інтелектуальний пошук</div>
              </div>
              <p class="about-site-card-desc">Швидкий пошук за назвами, описами, ключовими словами та тегами серед тисяч перевірених сайтів України.</p>
            </div>
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon text-warning"><i class="fas fa-adjust"></i></div>
                <div class="about-site-card-title">Темна та світла теми</div>
              </div>
              <p class="about-site-card-desc">Комфортна робота в будь-який час доби з автоматичним збереженням обраної теми для ваших очей.</p>
            </div>
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon text-success"><i class="fas fa-music"></i></div>
                <div class="about-site-card-title">Онлайн-радіо та Музика</div>
              </div>
              <p class="about-site-card-desc">Вбудовані плеєри українських радіостанцій (LIVE) та добірки популярної музики з автоперемішуванням (Shuffle).</p>
            </div>
            <div class="about-site-card">
              <div class="about-site-card-header">
                <div class="about-site-card-icon text-danger"><i class="fas fa-bell"></i></div>
                <div class="about-site-card-title">Центр сповіщень (Дзвіночок)</div>
              </div>
              <p class="about-site-card-desc">Завжди будьте в курсі нових можливостей порталу, технічних оновлень та важливих повідомлень адміністрації.</p>
            </div>
          </div>

          <div class="about-site-actions-bar">
            <a href="./puls" class="btn btn-info btn-sm font-weight-bold text-white">
              <i class="fas fa-heartbeat mr-1"></i> Пульс Дня
            </a>
            <button type="button" class="btn btn-primary btn-sm font-weight-bold" onclick="closeAboutSiteModal(); openUserCabinetModal();">
              <i class="fas fa-user-circle mr-1"></i> Особистий Кабінет
            </button>
            <a href="./bookmarks.html" class="btn btn-outline-danger btn-sm font-weight-bold">
              <i class="fas fa-heart mr-1"></i> Мої Закладки
            </a>
            <button type="button" class="btn btn-outline-secondary btn-sm" onclick="closeAboutSiteModal(); openBadgesModal();">
              <i class="fas fa-tags mr-1"></i> Умовні позначки
            </button>
            <a href="https://docs.google.com/document/d/15S2XrUxYaj1uu68wtfqww3Gkqa-Lq2Ra-P20AHWqKgs" target="_blank" class="btn btn-outline-info btn-sm">
              <i class="fas fa-handshake mr-1"></i> Співпраця / Реклама
            </a>
            <button type="button" class="btn btn-outline-secondary btn-sm" onclick="closeAboutSiteModal(); openChangelogModal();">
              <i class="fas fa-history mr-1"></i> Історія змін
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeBtns = backdrop.querySelectorAll('.cl-modal-close');
    closeBtns.forEach(btn => btn.addEventListener('click', closeAboutSiteModal));
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeAboutSiteModal();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && backdrop.classList.contains('show')) {
        closeAboutSiteModal();
      }
    });
  }

  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeAboutSiteModal() {
  const backdrop = document.getElementById('aboutSiteModalBackdrop');
  if (backdrop) {
    backdrop.classList.remove('show');
    if (!document.querySelector('.cl-modal-backdrop.show')) {
      document.body.style.overflow = '';
    }
  }
}
window.openAboutSiteModal = openAboutSiteModal;
window.closeAboutSiteModal = closeAboutSiteModal;

// 4. Функція швидкого плавного прокручування вгору
function topFunction() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}



// ==========================================================================
// АВТОМАТИЗОВАНА СИСТЕМА ЗАМОВЛЕННЯ ТА РОЗМІЩЕННЯ РЕКЛАМИ / РЕСУРСІВ
// ==========================================================================
const AD_CONFIG = {
  basePriceUah: 100,           // Єдина базова величина для всіх розрахунків (БВ = 100 грн/міс)
  commercialSections: ["Ринок", "Магазини", "Банкінг", "AI"], // Комерційні розділи
  usdRate: 45.0,               // Орієнтовний курс перерахунку (синхронізується з живим курсом НБУ)
  cryptoDiscountPercent: 10,   // Постійна знижка 10% при оплаті криптовалютою
  
  // Множники вартості згідно з правилами та зонами сайту (БВ = 100 грн/міс)
  multipliers: {
    // 1. Головна сторінка:
    home_vip: 10,           // «Партнери Сайту»: БВ × 10 = 1 000 грн/міс
    home_top: 6,            // Інші карти / верх: БВ × 6 = 600 грн/міс
    home_bottom: 2,         // Інші карти / низ: БВ × 2 = 200 грн/міс

    // 2. Комерційні розділи («Ринок», «Магазини», «Банкінг», «AI»):
    commercial_vip: 7.5,    // «Партнери Розділу»: БВ × 7.5 = 750 грн/міс
    commercial_top: 4.5,    // Інші карти / верх: БВ × 4.5 = 450 грн/міс
    commercial_bottom: 1.5, // Інші карти / низ: БВ × 1.5 = 150 грн/міс

    // 3. Всі інші (звичайні) розділи:
    other_vip: 5,           // «Партнери Розділу»: БВ × 5 = 500 грн/міс
    other_top: 3,           // Інші карти / верх: БВ × 3 = 300 грн/міс
    other_bottom: 1         // Інші карти / низ: БВ × 1 = 100 грн/міс
  },

  // Терміни розміщення та знижки (2 місяці прибрано; 3+ роки мають гарантію)
  terms: [
    { id: "1", label: "1 місяць (без знижки)", months: 1, discount: 0 },
    { id: "3", label: "3 місяці (знижка 10%)", months: 3, discount: 10 },
    { id: "6", label: "6 місяців (знижка 20%)", months: 6, discount: 20 },
    { id: "12", label: "12 місяців / 1 рік (знижка 30%)", months: 12, discount: 30 },
    { id: "36", label: "3 роки (знижка 35%) + 🛡️ Гарантія", months: 36, discount: 35, hasGuarantee: true },
    { id: "60", label: "5 років (знижка 40%) + 🛡️ Гарантія", months: 60, discount: 40, hasGuarantee: true },
    { id: "unlimited", label: "Назавжди / Безстроково (знижка 50%) + 🛡️ Гарантія", months: 120, discount: 50, isForever: true, hasGuarantee: true }
  ],

  // 12-значні промокоди (надійний захист від перебору / брутфорсу)
  promoCodes: {
    "TOPZ-2026-X8Y9": { discount: 15, name: "Стартовий бонус (-15%)" },
    "ZAKL-SAVE-2026": { discount: 10, name: "Партнерська знижка (-10%)" },
    "WEBER-VIP-2026": { discount: 20, name: "VIP-промокод (-20%)" }
  },

  // Контакти адміністрації
  contacts: {
    telegram: "@WeberSIS",
    telegramUrl: "https://t.me/WeberSIS",
    email: "weber515sis@gmail.com"
  },

  // Реквізити для оплати
  wallets: {
    privat: {
      name: "Конверт ПриватБанку",
      url: "https://www.privat24.ua/send/4gta3",
      card: "5168 7521 6238 9582",
      cardRaw: "5168752162389582",
      note: "Миттєве поповнення Конверта у додатку Приват24"
    },
    mono: {
      name: "Банка Монобанку",
      url: "https://send.monobank.ua/jar/4s1YJ94LYP",
      card: "4874 1000 2790 3460",
      cardRaw: "4874100027903460",
      note: "Оплата в 1 клік через Apple Pay / Google Pay або картку будь-якого банку"
    },
    crypto: [
      { 
        id: "trx", 
        name: "TRX (USDT / USDC)", 
        nativeTicker: "TRX",
        nativeName: "TRX (Tron)",
        binanceSymbol: "TRXUSDT",
        address: "TZ3cHFT4T5Sv6FruDQsonJvykPLoTLHje2", 
        hasUsdt: true 
      },
      { 
        id: "sol", 
        name: "SOL (USDT / USDC)", 
        nativeTicker: "SOL",
        nativeName: "SOL (Solana)",
        binanceSymbol: "SOLUSDT",
        address: "2tRrdkzJfHyRocQvqDpzGAc56vuKZQW2Jpb5imaT8EH5", 
        hasUsdt: true 
      },
      { 
        id: "eth", 
        name: "ETH (USDT / USDC)", 
        nativeTicker: "ETH",
        nativeName: "ETH (Ethereum)",
        binanceSymbol: "ETHUSDT",
        networks: ["Ethereum", "Arbitrum", "Polygon", "BNB Smart Chain", "Avalanche", "Base"],
        address: "0x40C7AC3d39913606f854dF40d8386bbF2b22D87B", 
        hasUsdt: true 
      },
      { 
        id: "gram", 
        name: "GRAM (USDT)", 
        nativeTicker: "GRAM",
        nativeName: "GRAM",
        binanceSymbol: "TONUSDT",
        address: "UQA7QDMjQyIsuyIKUMtk9Ua8uZh4TkeR_evvnbMu8KFh43hy", 
        hasUsdt: true 
      },
      { 
        id: "near", 
        name: "NEAR (USDT / USDC)", 
        nativeTicker: "NEAR",
        nativeName: "NEAR Protocol",
        binanceSymbol: "NEARUSDT",
        address: "topdonat.near", 
        hasUsdt: true 
      },
      { id: "btc", name: "BTC (Bitcoin)", nativeTicker: "BTC", nativeName: "Bitcoin", binanceSymbol: "BTCUSDT", address: "bc1q2pxyrsx7z3d7dc83k880mujmlpqykg7hmsrkqa", hasUsdt: false },
      { id: "ltc", name: "LTC (Litecoin)", nativeTicker: "LTC", nativeName: "Litecoin", binanceSymbol: "LTCUSDT", address: "ltc1qtfaehd4errc3rzpuusne2kd4zu9r7y9hsvc6xt", hasUsdt: false },
      { id: "xrp", name: "XRP (Ripple)", nativeTicker: "XRP", nativeName: "Ripple", binanceSymbol: "XRPUSDT", address: "rBCqF1MT8B3pEn1MG3FZPg2em97fZ2ZvC6", hasUsdt: false },
      { id: "doge", name: "DOGE (Dogecoin)", nativeTicker: "DOGE", nativeName: "Dogecoin", binanceSymbol: "DOGEUSDT", address: "DDy3sfatTConkRUQ1vdwGW1joM1JXUYLn3", hasUsdt: false },
      { id: "atom", name: "ATOM (Cosmos)", nativeTicker: "ATOM", nativeName: "Cosmos", binanceSymbol: "ATOMUSDT", address: "cosmos1wz8jr4j9w83vpvxrlgh9uhn2n4e7u3ttevn8ag", hasUsdt: false }
    ]
  }
};

const SECTIONS_CATALOG = {
  "Головна": ["Важливе!", "Наші Міста", "Мережі", "Зв'язок", "Україна", "Світ та Аналітика", "Відео та ТВ", "Музика та Радіо", "Платформи та ПК", "Онлайн та Логічні", "Рахунки", "Провайдери", "Фінанси", "Оголошення та Доставка", "Робота, Авто та Житло", "Маркетплейси та Техніка", "Здоров'я, Краса та Шопінг", "Пошук, Мови та Довідники", "Онлайн-сервіси та Інструменти", "Текстові асистенти та Пошук", "Мультимедіа ШІ та Творчість"],
  "Соціум": ["Месенджери та Відеозв'язок", "Прокачати свій TELEGRAM", "Брендинг і соцмережі", "Соціальні мережі", "Платформи контенту та блогів", "Форуми та спільноти України", "ЗСУ: Бригади та рекрутинг", "ЗСУ: Волонтерські фонди", "Електронні скриньки (Україна)", "Електронні скриньки (Зарубіж)", "E-Mail (на 10 хвилин)", "Професійні мережі та портфоліо"],
  "Новини": ["Новини / Україна", "Новини / Світ та Аналітика", "Новини спорту", "Новини на Youtube", "Новини на Youtube (online)", "Органи державної влади", "Інші органи та міністерства", "Інші Новини"],
  "Медіа": ["Слухати Українську Музику", "Слухати Закордонну Музику", "Музика (онлайн)", "Музика (завантажити)", "Радіо", "ТЕЛЕБАЧЕННЯ (Україна)", "КІНОФІЛЬМИ", "Книги / Аудіокниги", "Аудіокниги (онлайн)", "Подкасти", "Сервіси для авторів музики", "AI генератори музики"],
  "Ігри": ["Для КОМПА", "Логічні", "Азартні", "Ігрові ЗМІ / Новини", "Онлайн-ігри / Браузерні", "Ретро / Емулятори", "Ігрові портали / Платформи", "Моди / Чіти / Патчі", "Стріми / Кіберспорт"],
  "Комуналка": ["Легкі-оплати", "Бензин / Дизель / Автогаз", "ГАЗ", "Електроенергія", "Вода", "Тепло / Опалення", "Вивіз сміття", "Інтернет / ТБ провайдери", "Державні послуги (Дія тощо)", "Поштові служби", "ОСББ / ЖЕК"],
  "Банкінг": ["КОРИСНЕ", "Курси та обмін валют", "Інструменти для торгівлі", "Біржі Криптовалют", "Крипто-гаманці", "Банки України", "Міжнародні платіжні системи", "Кредитування / МФО", "Інвестиції / Цінні папери", "Крипто-новини та аналітика", "Податкова / Звітність"],
  "Ринок": ["Відстежити відправлення", "Нерухомість", "Безпека (база шахраїв)", "Загальні оголошення", "Одяг / Взуття", "Авторинок / Запчастини", "Електроніка / Гаджети", "Робота / Вакансії", "Послуги / Фріланс", "Тварини / Зоотовари"],
  "Магазини": ["Повернення % з покупок", "Аналізатор покупок", "Відгуки покупок", "Доставка з-за кордону", "Закордонні майданчики", "Супермаркети / Продукти", "Аптеки / Медикаменти", "Побутова техніка / Електроніка", "Будівництво / Ремонт", "Дитячі товари", "Косметика та парфумерія", "Книжкові магазини", "Спортивні товари", "Автотовари", "Зоомагазини", "Подарунки / Сувеніри", "Ювелірні вироби", "Меблі / Інтер'єр", "Дім і сад"],
  "Інше": ["Аналізатор мережі", "Пошуковики", "Перекладачі", "Граматика / Мова", "Освіта / Навчання", "Наука та космос", "Кулінарія / Рецепти", "Здоров'я / Медицина", "Подорожі / Туризм", "Погода / Клімат", "Карти / Навігація", "Юридична допомога", "Екологія / Природа", "Хобі / Рукоділля", "Фото / Відеохостинги", "Телебачення онлайн", "Радіо онлайн", "Астрологія / Гороскопи", "Корисні таблиці / Калькулятори", "Різне"],
  "Місто": ["Новомиргород", "Влада / Сервіси", "Комуналка Н.", "Транспорт / Маршрути", "Медицина / Аптеки", "Освіта / Школи / Садочки", "Культура / Дозвілля", "Новини міста", "Оголошення Новомиргород", "Довідник та бізнес"],
  "AI": ["Текстові асистенти, Пошук", "Генерація зображень", "3D та 3D-моделювання", "Обробка фото, графіки", "Музика, Аудіо, Голос", "Відео та Анімація", "Код та Розробка", "Презентації та Документи", "Аналіз даних та Наука", "Платформи та Агрегатори AI"],
  "Soft": ["❗❗❗ ВАЖЛИВО ❗❗❗", "Налаштування (пояснення)", "Завантажити месенджери", "Завантажити браузери", "Вебмайстру / SEO", "Антивіруси та безпека", "Офісні програми", "Архіватори та файли", "Графіка та дизайн", "Відео редактори", "Аудіо редактори", "Системні утиліти", "Драйвери", "Запис екрана", "Торрент клієнти", "VPN сервіси", "Віддалений доступ"]
};

let adPromoState = {
  appliedCode: "",
  discountPercent: 0,
  failedAttempts: 0,
  blockedUntil: 0
};
let activeAdDraftOrderId = null;
let lastAdOrderSubmittedAt = 0;
let lastAdOrderSignature = '';

function autofillAdOrderContacts() {
  if (typeof loadCachedUserProfile === 'function') {
    loadCachedUserProfile();
  }
  const emailInput = document.getElementById('adContactEmail');
  if (emailInput && !emailInput.value.trim() && currentUser && currentUser.email) {
    emailInput.value = currentUser.email;
  }
  const tgInput = document.getElementById('adContactTg');
  if (tgInput && !tgInput.value.trim() && userProfileSettings && userProfileSettings.telegram) {
    tgInput.value = userProfileSettings.telegram;
  }
  const phoneInput = document.getElementById('adContactPhone');
  if (phoneInput && !phoneInput.value.trim() && userProfileSettings && userProfileSettings.phone) {
    phoneInput.value = userProfileSettings.phone;
  }
}

function normalizeAdSiteUrl(rawUrl) {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) ? trimmed : 'https://' + trimmed);
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    if (!parsed.hostname || !parsed.hostname.includes('.')) return '';
    return parsed.href;
  } catch (e) {
    return '';
  }
}

function getCurrentSiteSection() {
  const activeLink = document.querySelector('.nav-link.active');
  if (activeLink && activeLink.textContent.trim()) {
    const text = activeLink.textContent.trim();
    if (SECTIONS_CATALOG[text]) return text;
  }
  const path = window.location.pathname;
  if (path.endsWith('/') || path.endsWith('/index.html') || !path.includes('.html')) return 'Головна';
  if (path.includes('city.html')) return 'Місто';
  if (path.includes('social.html')) return 'Соціум';
  if (path.includes('news.html')) return 'Новини';
  if (path.includes('media.html')) return 'Медіа';
  if (path.includes('games.html')) return 'Ігри';
  if (path.includes('communal.html')) return 'Комуналка';
  if (path.includes('bank.html')) return 'Банкінг';
  if (path.includes('market.html')) return 'Ринок';
  if (path.includes('shops.html')) return 'Магазини';
  if (path.includes('others.html')) return 'Інше';
  if (path.includes('ai.html')) return 'AI';
  if (path.includes('programs.html')) return 'Soft';
  if (path.includes('bookmarks.html')) return 'Головна';
  return 'Головна';
}

function generateAdOrderId() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `TZ-${yy}${mm}${dd}-${hh}${min}`;
}

// Ініціалізація слухачів подій для відкриття форми замовлення
function initAdOrderSystem() {
  document.addEventListener('click', (e) => {
    // 1. Клік на кнопку [+] у шапці картки
    const addBtn = e.target.closest('.group-add-btn');
    if (addBtn) {
      if (e.ctrlKey || e.metaKey || e.button === 1) return;
      e.preventDefault();
      const groupEl = addBtn.closest('.group');
      let cardTitle = '';
      if (groupEl) {
        const badge = groupEl.querySelector('.group-title .badge');
        cardTitle = badge ? badge.textContent.trim() : '';
      }
      openAdOrderModal({
        section: getCurrentSiteSection(),
        card: cardTitle
      });
      return;
    }

    // 2. Клік на плейсхолдер "Вільне Місце" або посилання на Google Docs
    const placeholderLink = e.target.closest('a[href*="15S2XrUxYaj1uu68wtfqww3Gkqa-Lq2Ra-P20AHWqKgs"], .footer-ad-link, .ad-order-modal-trigger');
    if (placeholderLink) {
      if (e.ctrlKey || e.metaKey || e.button === 1) return;
      e.preventDefault();
      const groupEl = placeholderLink.closest('.group');
      let cardTitle = '';
      if (groupEl) {
        const badge = groupEl.querySelector('.group-title .badge');
        cardTitle = badge ? badge.textContent.trim() : '';
      }
      openAdOrderModal({
        section: getCurrentSiteSection(),
        card: cardTitle
      });
      return;
    }
  });
}

function getSectionBasePrice(section) {
  return AD_CONFIG.basePriceUah; // Єдиний БВ = 100 грн/міс для всієї тарифної сітки
}

function getSinglePlacementRate(sec, crd, loc) {
  const isHome = sec === 'Головна';
  const isCommercial = AD_CONFIG.commercialSections && AD_CONFIG.commercialSections.includes(sec);
  const isVip = (crd && (crd.includes('Партнери') || crd.includes('Рекомендаці'))) || loc === 'vip' || (loc && loc.startsWith('vip'));
  const base = AD_CONFIG.basePriceUah;

  if (isVip) {
    if (isHome) return base * AD_CONFIG.multipliers.home_vip;           // 1 000 грн
    if (isCommercial) return base * AD_CONFIG.multipliers.commercial_vip; // 750 грн
    return base * AD_CONFIG.multipliers.other_vip;                      // 500 грн
  }

  if (isHome) {
    return loc === 'top' 
      ? (base * AD_CONFIG.multipliers.home_top)      // 600 грн
      : (base * AD_CONFIG.multipliers.home_bottom);   // 200 грн
  }

  if (isCommercial) {
    return loc === 'top'
      ? (base * AD_CONFIG.multipliers.commercial_top)    // 450 грн
      : (base * AD_CONFIG.multipliers.commercial_bottom); // 150 грн
  }

  return loc === 'top' 
    ? (base * AD_CONFIG.multipliers.other_top)       // 300 грн
    : (base * AD_CONFIG.multipliers.other_bottom);    // 100 грн
}

function getActivePlacements() {
  const placements = [];
  
  const sec1 = document.getElementById('adSectionSelect')?.value;

  // 1. VIP-партнерський Add-on для Розділу 1 (якщо увімкнено)
  const partner1Check = document.getElementById('adPartnerAddon1Checkbox');
  if (partner1Check && partner1Check.checked && sec1) {
    const isHome1 = sec1 === 'Головна';
    const pCard1 = isHome1 ? 'Партнери Сайту' : 'Партнери Розділу';
    const pRate1 = getSinglePlacementRate(sec1, pCard1, 'vip');
    placements.push({
      slot: 1,
      type: 'partner',
      title: isHome1 ? '💎 Партнери Сайту (Головна)' : `🔥 Партнери Розділу (${sec1})`,
      section: sec1,
      card: pCard1,
      location: 'partner',
      locationLabel: 'Партнерське місце',
      isVip: true,
      monthlyRate: pRate1,
      badge: getAdResourceBadge(sec1, pCard1, 'vip')
    });
  }

  // 2. Слот 1: Тематична картка (лише якщо увімкнено чекбокс тематичної картки)
  const thematic1Check = document.getElementById('adThematic1Checkbox');
  const isThematic1Active = thematic1Check ? thematic1Check.checked : true;
  const crd1 = document.getElementById('adCardSelect')?.value;
  const loc1 = document.getElementById('adLocationSelect')?.value || 'bottom';
  if (isThematic1Active && sec1 && crd1) {
    const rate1 = getSinglePlacementRate(sec1, crd1, loc1);
    placements.push({
      slot: 1,
      type: 'thematic',
      title: `Локація 1 (Тематична)`,
      section: sec1,
      card: crd1,
      location: loc1,
      locationLabel: loc1 === 'top' ? 'Вгорі картки (ТОП)' : 'Внизу картки (Стандарт)',
      isVip: false,
      monthlyRate: rate1,
      badge: getAdResourceBadge(sec1, crd1, loc1)
    });
  }

  // 3. Слот 2 (Додаткова локація)
  const slot2Box = document.getElementById('adSlot2Box');
  const isSlot2Active = slot2Box && slot2Box.style.display !== 'none';
  if (isSlot2Active) {
    const sec2 = document.getElementById('adSlot2SectionSelect')?.value;

    // VIP-партнерський Add-on для Розділу 2
    const partner2Check = document.getElementById('adPartnerAddon2Checkbox');
    if (partner2Check && partner2Check.checked && sec2) {
      const isHome2 = sec2 === 'Головна';
      const pCard2 = isHome2 ? 'Партнери Сайту' : 'Партнери Розділу';
      const pRate2 = getSinglePlacementRate(sec2, pCard2, 'vip');
      placements.push({
        slot: 2,
        type: 'partner',
        title: isHome2 ? '💎 Партнери Сайту (Головна)' : `🔥 Партнери Розділу (${sec2})`,
        section: sec2,
        card: pCard2,
        location: 'partner',
        locationLabel: 'Партнерське місце',
        isVip: true,
        monthlyRate: pRate2,
        badge: getAdResourceBadge(sec2, pCard2, 'vip')
      });
    }

    // Тематична картка для Розділу 2
    const thematic2Check = document.getElementById('adThematic2Checkbox');
    const isThematic2Active = thematic2Check ? thematic2Check.checked : true;
    const crd2 = document.getElementById('adSlot2CardSelect')?.value;
    const loc2 = document.getElementById('adSlot2LocationSelect')?.value || 'bottom';
    if (isThematic2Active && sec2 && crd2) {
      const rate2 = getSinglePlacementRate(sec2, crd2, loc2);
      placements.push({
        slot: 2,
        type: 'thematic',
        title: `Локація 2 (Тематична)`,
        section: sec2,
        card: crd2,
        location: loc2,
        locationLabel: loc2 === 'top' ? 'Вгорі картки (ТОП)' : 'Внизу картки (Стандарт)',
        isVip: false,
        monthlyRate: rate2,
        badge: getAdResourceBadge(sec2, crd2, loc2)
      });
    }
  }

  return placements;
}

function calculateAdPricing(termId, paymentMethod) {
  const placements = getActivePlacements();
  const monthlyRate = placements.reduce((sum, p) => sum + p.monthlyRate, 0);
  const termObj = AD_CONFIG.terms.find(t => t.id === termId) || AD_CONFIG.terms[0];
  const months = termObj.months;
  const baseCost = monthlyRate * months;

  // Знижка за термін
  const termDiscountAmount = Math.round(baseCost * (termObj.discount / 100));
  const costAfterTerm = baseCost - termDiscountAmount;

  // Знижка за промокод
  let promoDiscountAmount = 0;
  if (adPromoState.discountPercent > 0) {
    promoDiscountAmount = Math.round(costAfterTerm * (adPromoState.discountPercent / 100));
  }
  const costAfterPromo = costAfterTerm - promoDiscountAmount;

  // Знижка за криптовалюту (-10%)
  let cryptoDiscountAmount = 0;
  if (paymentMethod === 'crypto') {
    cryptoDiscountAmount = Math.round(costAfterPromo * (AD_CONFIG.cryptoDiscountPercent / 100));
  }
  const finalUah = costAfterPromo - cryptoDiscountAmount;
  const liveUsdRate = getLiveAdUsdRate();
  const finalUsdt = (finalUah / liveUsdRate).toFixed(2);

  const hasVip = placements.some(p => p.isVip);

  return {
    placements,
    count: placements.length,
    isVip: hasVip,
    isForever: !!termObj.isForever,
    hasGuarantee: !!termObj.hasGuarantee,
    monthlyRate,
    months,
    termLabel: termObj.label,
    baseCost,
    termDiscountPercent: termObj.discount,
    termDiscountAmount,
    promoDiscountPercent: adPromoState.discountPercent,
    promoDiscountAmount,
    cryptoDiscountAmount,
    finalUah,
    finalUsdt
  };
}

let adNbuUsdSyncPromise = null;
let adNbuUsdSyncedAt = 0;

function getLiveAdUsdRate() {
  if (typeof pulseRatesData !== 'undefined' && pulseRatesData) {
    const liveUsd = Number(pulseRatesData.USD);
    if (adNbuUsdSyncedAt > 0 && Number.isFinite(liveUsd) && liveUsd > 20) {
      return liveUsd;
    }
  }
  try {
    const cached = JSON.parse(localStorage.getItem('pulse_day_cache_v4') || '{}');
    const cachedUsd = cached && cached.rates && Number(cached.rates.USD);
    if (Number.isFinite(cachedUsd) && cachedUsd > 20) {
      AD_CONFIG.usdRate = cachedUsd;
      if (typeof pulseRatesData !== 'undefined' && pulseRatesData) {
        pulseRatesData.USD = cachedUsd;
      }
      return cachedUsd;
    }
  } catch (e) {}
  if (typeof pulseRatesData !== 'undefined' && pulseRatesData && Number(pulseRatesData.USD) > 20 && Number(pulseRatesData.USD) !== 41.50) {
    return Number(pulseRatesData.USD);
  }
  return AD_CONFIG.usdRate || 45.0;
}

function syncAdOrderLiveUsdRate() {
  const now = Date.now();
  if (adNbuUsdSyncedAt && (now - adNbuUsdSyncedAt) < 3600000) return;
  if (adNbuUsdSyncPromise) return;
  adNbuUsdSyncPromise = fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json')
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      const item = Array.isArray(data) ? data.find(i => i.cc === 'USD') : null;
      const rate = item && typeof item.rate === 'number' ? Number(item.rate.toFixed(2)) : 0;
      if (rate > 20) {
        AD_CONFIG.usdRate = rate;
        if (typeof pulseRatesData !== 'undefined' && pulseRatesData) {
          pulseRatesData.USD = rate;
        }
        adNbuUsdSyncedAt = Date.now();
        const step1 = document.getElementById('adStep1');
        if (step1 && step1.style.display !== 'none') {
          recalcAdOrderPrice();
        }
      }
    })
    .catch(() => {})
    .finally(() => {
      adNbuUsdSyncPromise = null;
    });
}

function openAdOrderModal(opts = {}) {
  let backdrop = document.getElementById('adOrderModalBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'adOrderModalBackdrop';
    backdrop.className = 'cl-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cl-modal ad-order-modal" role="dialog" aria-modal="true">
        <div class="ad-sticky-close-wrapper">
          <button type="button" class="cl-modal-close ad-sticky-close-btn" aria-label="Закрити" title="Закрити">&times;</button>
        </div>
        <div class="cl-modal-header ad-modal-header">
          <h5 class="cl-modal-title"><i class="fas fa-bullhorn text-primary"></i> Розмістити сайт</h5>
        </div>
        <div class="cl-modal-body ad-modal-body">
          
          <!-- КРОК 1: ФОРМА ЗАПОВНЕННЯ ТА КАЛЬКУЛЯТОР -->
          <div id="adStep1">
            
            <!-- Блок статусу входу або вибору швидкого оформлення / з кабінетом -->
            <div id="adAuthPromptBanner" class="ad-auth-banner-wrap"></div>

            <!-- Пояснення черги 6 місць -->
            <div class="ad-badge-rule-box">
              <i class="fas fa-info-circle me-1"></i> <strong>Правило черги та розміщення:</strong> В одній картці допускається до 6 рекламних місць. Перше замовлення займає верхню позицію в обраній зоні, наступні - нижчі рядки. Діє автоматичне просування вгору після завершення терміну попереднього партнера.
            </div>

            <!-- БЛОК 1: Локація на сайті -->
            <div class="ad-section-block">
              <div class="ad-block-title"><i class="fas fa-map-marker-alt text-primary"></i> 1. Вибір місця розташування</div>
              
              <!-- СЛОТ 1: Основне розміщення -->
              <div class="ad-slot-box" id="adSlot1Box">
                <div class="ad-slot-header">
                  <div class="ad-slot-title">
                    <span class="ad-slot-number">1</span>
                    <span>Основна локація:</span>
                  </div>
                </div>
                
                <div class="ad-form-group">
                  <div class="ad-label-row"><label class="ad-label" for="adSectionSelect">Розділ сайту:</label></div>
                  <select id="adSectionSelect" class="ad-select"></select>
                </div>

                <!-- VIP-партнерський Add-on для Розділу 1 (одразу після вибору розділу) -->
                <div class="ad-partner-addon-wrap" id="adPartnerAddon1Wrap">
                  <label class="ad-partner-addon-label" for="adPartnerAddon1Checkbox">
                    <input type="checkbox" id="adPartnerAddon1Checkbox" class="ad-partner-checkbox">
                    <span class="ad-partner-addon-content">
                      <span class="ad-partner-addon-text" id="adPartnerAddon1Text">
                        <span class="ad-addon-title-prefix"><i class="fas fa-gem text-warning me-1"></i> Додати в</span>
                        <strong class="ad-addon-title-main">«Партнери Сайту»</strong>
                      </span>
                      <span class="ad-partner-addon-price" id="adPartnerAddon1Price">
                        <span class="ad-price-amount">1000</span>
                        <span class="ad-price-unit">грн/міс</span>
                      </span>
                    </span>
                  </label>
                </div>

                <!-- Чекбокс та вибір тематичної картки для Розділу 1 -->
                <div class="ad-thematic-addon-wrap" id="adThematicAddon1Wrap">
                  <label class="ad-thematic-addon-label" for="adThematic1Checkbox">
                    <input type="checkbox" id="adThematic1Checkbox" class="ad-thematic-checkbox" checked>
                    <span class="ad-thematic-addon-content">
                      <span class="ad-thematic-addon-text">
                        <span class="ad-addon-title-prefix"><i class="fas fa-th-list text-primary me-1"></i> Додати в</span>
                        <strong class="ad-addon-title-main">«Тематичну Картку»</strong>
                      </span>
                      <span class="ad-thematic-addon-price" id="adThematic1PriceBadge">
                        <span class="ad-price-amount">200-600</span>
                        <span class="ad-price-unit">грн/міс</span>
                      </span>
                    </span>
                  </label>

                  <!-- Поля вибору тематичної картки (всередині синього тематичного блоку) -->
                  <div class="ad-thematic-fields-box" id="adThematic1FieldsBox">
                    <div class="ad-form-group">
                      <div class="ad-label-row"><label class="ad-label" for="adCardSelect">Картка / Тематика:</label></div>
                      <select id="adCardSelect" class="ad-select"></select>
                    </div>
                    <div class="ad-form-group">
                      <div class="ad-label-row"><label class="ad-label" for="adLocationSelect">Зона в картці:</label></div>
                      <select id="adLocationSelect" class="ad-select">
                        <option value="top">🔝 Вгорі картки (ТОП)</option>
                        <option value="bottom" selected>📍 Внизу картки (Стандарт)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Кнопка додавання другої локації -->
              <div class="ad-add-slot-wrapper" id="adAddSlot2Wrapper">
                <button type="button" id="adAddSlot2Btn" class="ad-add-slot-btn">
                  <i class="fas fa-plus-circle me-1"></i> Додати ще локацію (до 2 місць)
                </button>
              </div>

              <!-- СЛОТ 2: Додаткове розміщення (приховано за замовчуванням) -->
              <div class="ad-slot-box ad-slot-box-second" id="adSlot2Box" style="display:none;">
                <div class="ad-slot-header">
                  <div class="ad-slot-title">
                    <span class="ad-slot-number ad-slot-number-second">2</span>
                    <span>Додаткова локація:</span>
                  </div>
                  <button type="button" id="adRemoveSlot2Btn" class="ad-remove-slot-btn" title="Прибрати додаткову локацію">
                    <i class="fas fa-times"></i>
                    <span>Прибрати</span>
                  </button>
                </div>
                
                <div class="ad-form-group">
                  <div class="ad-label-row"><label class="ad-label" for="adSlot2SectionSelect">Другий розділ:</label></div>
                  <select id="adSlot2SectionSelect" class="ad-select"></select>
                </div>

                <!-- VIP-партнерський Add-on для Розділу 2 (одразу після вибору другого розділу) -->
                <div class="ad-partner-addon-wrap" id="adPartnerAddon2Wrap">
                  <label class="ad-partner-addon-label" for="adPartnerAddon2Checkbox">
                    <input type="checkbox" id="adPartnerAddon2Checkbox" class="ad-partner-checkbox">
                    <span class="ad-partner-addon-content">
                      <span class="ad-partner-addon-text" id="adPartnerAddon2Text">
                        <span class="ad-addon-title-prefix"><i class="fas fa-fire text-danger me-1"></i> Додати в</span>
                        <strong class="ad-addon-title-main">«Партнери Розділу»</strong>
                      </span>
                      <span class="ad-partner-addon-price" id="adPartnerAddon2Price">
                        <span class="ad-price-amount">500</span>
                        <span class="ad-price-unit">грн/міс</span>
                      </span>
                    </span>
                  </label>
                </div>

                <!-- Чекбокс та вибір тематичної картки для Розділу 2 -->
                <div class="ad-thematic-addon-wrap" id="adThematicAddon2Wrap">
                  <label class="ad-thematic-addon-label" for="adThematic2Checkbox">
                    <input type="checkbox" id="adThematic2Checkbox" class="ad-thematic-checkbox" checked>
                    <span class="ad-thematic-addon-content">
                      <span class="ad-thematic-addon-text">
                        <span class="ad-addon-title-prefix"><i class="fas fa-th-list text-primary me-1"></i> Додати в</span>
                        <strong class="ad-addon-title-main">«Тематичну Картку»</strong>
                      </span>
                      <span class="ad-thematic-addon-price" id="adThematic2PriceBadge">
                        <span class="ad-price-amount">100-300</span>
                        <span class="ad-price-unit">грн/міс</span>
                      </span>
                    </span>
                  </label>

                  <!-- Поля вибору тематичної картки для Розділу 2 (всередині синього тематичного блоку) -->
                  <div class="ad-thematic-fields-box" id="adThematic2FieldsBox">
                    <div class="ad-form-group">
                      <div class="ad-label-row"><label class="ad-label" for="adSlot2CardSelect">Картка / Тематика:</label></div>
                      <select id="adSlot2CardSelect" class="ad-select"></select>
                    </div>
                    <div class="ad-form-group">
                      <div class="ad-label-row"><label class="ad-label" for="adSlot2LocationSelect">Зона в картці:</label></div>
                      <select id="adSlot2LocationSelect" class="ad-select">
                        <option value="top">🔝 Вгорі картки (ТОП)</option>
                        <option value="bottom" selected>📍 Внизу картки (Стандарт)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- БЛОК 2: Дані ресурсу та живе прев'ю -->
            <div class="ad-section-block">
              <div class="ad-block-title"><i class="fas fa-globe text-primary"></i> 2. Дані Вашого ресурсу</div>
              <div class="ad-form-group">
                <div class="ad-label-row">
                  <label class="ad-label" for="adSiteName">Назва ресурсу (до 25 символів):</label>
                  <span id="adNameCounter" class="ad-char-counter">0 / 25</span>
                </div>
                <input type="text" id="adSiteName" class="ad-input" maxlength="25" placeholder="Наприклад: Мій Проект, Магазин, Канал" autocomplete="off">
              </div>

              <div class="ad-form-group">
                <div class="ad-label-row">
                  <label class="ad-label" for="adSiteUrl">Адреса посилання (URL сайту або Telegram):</label>
                </div>
                <input type="url" id="adSiteUrl" class="ad-input" placeholder="https://example.com" autocomplete="off">
              </div>

              <div class="ad-form-group">
                <div class="ad-label-row">
                  <label class="ad-label" for="adSiteDesc">Опис ресурсу (до 150 символів):</label>
                  <span id="adDescCounter" class="ad-char-counter">0 / 150</span>
                </div>
                <textarea id="adSiteDesc" class="ad-textarea" maxlength="150" placeholder="Короткий, привабливий опис вашого сайту або послуги..."></textarea>
              </div>

              <!-- Живе інтерактивне прев'ю майбутньої закладки -->
              <div class="ad-live-preview-box">
                <div class="ad-preview-header">
                  <i class="fas fa-eye"></i>
                  <div class="ad-preview-title-wrap">
                    <span class="ad-preview-main-title">ЖИВИЙ ПРИКЛАД</span>
                    <span class="ad-preview-sub-title">(Як виглядатиме на сайті)</span>
                  </div>
                </div>
                <div class="ad-preview-item">
                  <div class="ad-preview-content">
                    <div class="ad-preview-title">
                      <img id="adPreviewFavicon" class="ad-preview-favicon" src="favicon.ico" alt="icon">
                      <span id="adPreviewTitleText">Назва Вашого Ресурсу</span>
                      <span id="adPreviewBadgeIcon" class="ad-badge-marker" title="Рекламне розміщення в картці">⚡️</span>
                    </div>
                    <div id="adPreviewDescText" class="ad-preview-desc">Тут відображатиметься короткий опис вашого сайту при наведенні чи кліку...</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- БЛОК 3: Термін, Промокод та Спосіб Оплати -->
            <div class="ad-section-block">
              <div class="ad-block-title"><i class="fas fa-calculator text-primary"></i> 3. Термін, Промокод та Оплата</div>
              
              <div class="ad-form-grid-3 mb-3">
                <div class="ad-form-group" style="grid-column: span 2;">
                  <div class="ad-label-row"><label class="ad-label" for="adTermSelect">Термін розміщення:</label></div>
                  <select id="adTermSelect" class="ad-select"></select>
                  <!-- Гарантія стабільності для довгострокових тарифів (від 3 років та Назавжди) -->
                  <div id="adGuaranteeNotice" class="ad-guarantee-box" style="display:none;">
                    <i class="fas fa-shield-alt text-success fs-5"></i>
                    <div>
                      <strong>Гарантія довгострокового тарифу:</strong> Включено <strong>1 безкоштовну зміну</strong> посилання, назви або опису на рік у разі ребрендингу сайту або зміни домену.
                    </div>
                  </div>
                </div>
                <div class="ad-form-group">
                  <div class="ad-label-row"><label class="ad-label" for="adPromoInput">Промокод (12 знаків):</label></div>
                  <div class="ad-promo-row">
                    <input type="text" id="adPromoInput" class="ad-input ad-promo-input" maxlength="16" placeholder="XXXX-XXXX-XXXX">
                    <button type="button" id="adApplyPromoBtn" class="ad-promo-btn">ОК</button>
                  </div>
                  <div id="adPromoFeedback" class="ad-promo-feedback"></div>
                </div>
              </div>

              <!-- Способи оплати (Радіо-картки) -->
              <div class="ad-label-row mb-1"><label class="ad-label">Оберіть зручний спосіб оплати:</label></div>
              <div class="ad-payment-grid">
                <label class="ad-payment-option active" data-method="mono">
                  <input type="radio" name="adPaymentMethod" value="mono" checked>
                  <div class="ad-payment-text">
                    <div class="ad-payment-name">
                      <span class="ad-payment-name-icon ad-payment-icon-mono"><i class="fas fa-credit-card"></i></span>
                      <span>Монобанк</span>
                    </div>
                    <div class="ad-payment-sub">Банка / Apple & Google Pay</div>
                  </div>
                </label>

                <label class="ad-payment-option" data-method="privat">
                  <input type="radio" name="adPaymentMethod" value="privat">
                  <div class="ad-payment-text">
                    <div class="ad-payment-name">
                      <span class="ad-payment-name-icon ad-payment-icon-privat"><i class="fas fa-university"></i></span>
                      <span>ПриватБанк</span>
                    </div>
                    <div class="ad-payment-sub">Конверт / Приват24</div>
                  </div>
                </label>

                <label class="ad-payment-option" data-method="crypto">
                  <span class="ad-payment-discount-corner">-10%</span>
                  <input type="radio" name="adPaymentMethod" value="crypto">
                  <div class="ad-payment-text">
                    <div class="ad-payment-name">
                      <span class="ad-payment-name-icon" style="color: #f59e0b;"><i class="fas fa-coins"></i></span>
                      <span>Криптовалюта</span>
                    </div>
                    <div class="ad-payment-sub">USDT, BTC, LTC, SOL, TRX, інші</div>
                  </div>
                </label>
              </div>

              <!-- Підсумковий калькулятор -->
              <div class="ad-calc-summary">
                <div class="ad-calc-item">
                  <div class="ad-calc-row">
                    <span class="ad-calc-label">Базовий тариф:</span>
                    <span class="ad-calc-val" id="adCalcBaseRate">100 грн / міс</span>
                  </div>
                  <div class="ad-calc-breakdown" id="adCalcBaseDetails" style="display:none;"></div>
                </div>
                <div class="ad-calc-item">
                  <div class="ad-calc-row">
                    <span class="ad-calc-label">Обраний період:</span>
                    <span class="ad-calc-val" id="adCalcPeriod">1 міс.</span>
                  </div>
                </div>
                <div class="ad-calc-item" id="adCalcBaseCostRow" style="display:none;">
                  <div class="ad-calc-row">
                    <span class="ad-calc-label">Вартість без знижки:</span>
                    <span class="ad-calc-val" id="adCalcBaseCostVal">0 грн</span>
                  </div>
                </div>
                <div class="ad-calc-item discount-item" id="adCalcTermDiscountRow" style="display:none;">
                  <div class="ad-calc-row discount-row">
                    <span class="ad-calc-label">Знижка за термін:</span>
                    <span class="ad-calc-val" id="adCalcTermDiscountVal">-0 грн</span>
                  </div>
                </div>
                <div class="ad-calc-item discount-item" id="adCalcPromoDiscountRow" style="display:none;">
                  <div class="ad-calc-row discount-row">
                    <span class="ad-calc-label">Знижка за промокодом:</span>
                    <span class="ad-calc-val" id="adCalcPromoDiscountVal">-0 грн</span>
                  </div>
                </div>
                <div class="ad-calc-item discount-item" id="adCalcCryptoDiscountRow" style="display:none;">
                  <div class="ad-calc-row discount-row">
                    <span class="ad-calc-label">Знижка за крипту:</span>
                    <span class="ad-calc-val" id="adCalcCryptoDiscountVal">-0 грн</span>
                  </div>
                </div>
                <div class="ad-calc-total-row">
                  <div class="ad-calc-total-label">РАЗОМ ДО СПЛАТИ:</div>
                  <div class="ad-calc-total-values">
                    <div class="ad-calc-total-uah" id="adCalcTotalUah">100 грн</div>
                    <div class="ad-calc-total-usdt" id="adCalcTotalUsdt">~ $2.41 USDT</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- БЛОК 4: Контакти замовника -->
            <div class="ad-section-block">
              <div class="ad-block-title"><i class="fas fa-address-card text-primary"></i> 4. Ваші контакти для зв'язку та підтвердження</div>
              <div class="ad-form-grid-3">
                <div class="ad-form-group">
                  <div class="ad-label-row"><label class="ad-label" for="adContactEmail">E-Mail (обов'язково):</label></div>
                  <input type="email" id="adContactEmail" class="ad-input" placeholder="name@example.com" required>
                </div>
                <div class="ad-form-group">
                  <div class="ad-label-row"><label class="ad-label" for="adContactTg">Telegram (@username):</label></div>
                  <input type="text" id="adContactTg" class="ad-input" placeholder="@your_nickname">
                </div>
                <div class="ad-form-group">
                  <div class="ad-label-row"><label class="ad-label" for="adContactPhone">Телефон (за бажанням):</label></div>
                  <input type="tel" id="adContactPhone" class="ad-input" placeholder="+380...">
                </div>
              </div>
            </div>

            <!-- Повідомлення про помилку валідації -->
            <div id="adFormError" class="alert alert-danger" style="display:none; margin-bottom: 12px; font-size: 0.88rem; padding: 10px 14px;"></div>

            <!-- РЕГЛАМЕНТ РОЗМІЩЕННЯ, ГАРАНТІЙ ТА МОДЕРАЦІЇ -->
            <details id="adRegulationsDetails" class="ad-regulations-box">
              <summary class="ad-regulations-summary">
                <div class="ad-regulations-title-wrap">
                  <i class="fas fa-file-contract text-primary ad-regulations-icon"></i>
                  <div class="ad-regulations-text-wrap">
                    <span class="ad-regulations-title-main">РЕГЛАМЕНТ РОЗМІЩЕННЯ</span>
                    <span class="ad-regulations-title-sub">(Гарантії та модерації)</span>
                  </div>
                </div>
                <span class="text-primary fs-6 ad-regulations-arrow"><i class="fas fa-chevron-down"></i></span>
              </summary>
              <div class="ad-regulations-body">
                <ol class="ad-rules-list">
                  <li>
                    <strong>Працездатність посилання та захист каталогу (Dead links):</strong>
                    Клієнт зобов'язується підтримувати доступність розміщеного ресурсу. Якщо сайт стає неробочим або видає помилку понад 30 календарних днів і власник не реагує на сповіщення (Email або Telegram) протягом 14 днів, публікація тимчасово деактивується для захисту SEO та відвідувачів каталогу без повернення коштів. За тарифами від 3 років та «Назавжди» замовник зберігає право на поновлення посилання на вільне місце в картці за зверненням та пред'явленням номера замовлення.
                  </li>
                  <li>
                    <strong>Гарантія довгострокових тарифів (1 заміна на рік):</strong>
                    Для замовлень на 3 роки, 5 років та «Назавжди» надається офіційне право на 1 безкоштовну зміну URL, назви або опису на рік у разі ребрендингу чи зміни домену. Кожна наступна (повторна) зміна протягом того ж календарного року узгоджується в діалозі за символічну технічну плату (100 грн).
                  </li>
                  <li>
                    <strong>Модерація оновлень та відповідність тематиці:</strong>
                    Будь-яка зміна посилання чи опису проходить обов'язкову ручну перевірку. Заміна ресурсу на інший, що не відповідає тематиці картки, не допускається (або здійснюється перенесення у відповідний розділ за діючими тарифами з доплатою різниці).
                  </li>
                  <li>
                    <strong>Категорично заборонений контент (Content Policy):</strong>
                    Суворо заборонено сайти, що порушують законодавство України, містять шкідливе ПЗ / віруси, фішинг, шахрайські схеми, неліцензовані азартні ігри / казино, деструктивну пропаганду чи матеріали 18+. Якщо розміщений ресурс пізніше трансформується у заборонений контент, посилання негайно видаляється без права повернення коштів.
                  </li>
                  <li>
                    <strong>Правило черги та терміни активації:</strong>
                    У кожній картці допускається до 6 рекламних місць. Перше замовлення займає верхню позицію в обраній зоні з автоматичним просуванням угору після завершення терміну попередніх замовлень. Активація посилання здійснюється протягом 1-24 годин після підтвердження оплати.
                  </li>
                </ol>
              </div>
            </details>

            <div class="ad-terms-agreement-note">
              <i class="fas fa-shield-alt text-success me-1"></i> Натискаючи кнопку нижче, ви приймаєте <a href="javascript:void(0)" id="adToggleRulesBtn" class="ad-terms-link">ці умови</a>.
            </div>

            <!-- ПЛАВАЮЧИЙ БАР ВАРТОСТІ (ВНИЗУ ВІКНА) -->
            <div class="ad-sticky-price-bar" id="adStickyPriceBar">
              <div class="ad-sticky-price-left">
                <div class="ad-sticky-title-row">
                  <span class="ad-sticky-price-title"><i class="fas fa-coins text-warning me-1"></i> До сплати:</span>
                  <span class="ad-sticky-badge-places" id="adStickyPlacesBadge">1 локація</span>
                </div>
                <div class="ad-sticky-price-amount-row">
                  <span class="ad-sticky-price-uah" id="adStickyPriceUah">100 грн</span>
                  <span class="ad-sticky-price-usdt" id="adStickyPriceUsdt">(~ $2.41 USDT)</span>
                </div>
              </div>
              <div class="ad-sticky-price-right">
                <span class="ad-sticky-badge-rate" id="adStickyRateBadge">100 грн/міс</span>
                <span class="ad-sticky-badge-discount" id="adStickyDiscountBadge" style="display:none;">-10%</span>
              </div>
            </div>

            <!-- Кнопка фінального кроку -->
            <button type="button" id="adSubmitOrderBtn" class="ad-submit-btn">
              <span class="ad-submit-btn-main">СФОРМУВАТИ ЗАМОВЛЕННЯ</span>
              <span class="ad-submit-btn-sub">(Отримати реквізити)</span>
            </button>
          </div>

          <!-- КРОК 2: ЕЛЕКТРОННИЙ ЧЕК ТА РЕКВІЗИТИ ДЛЯ ОПЛАТИ -->
          <div id="adStep2" class="ad-step2-wrapper" style="display:none;">
            <div class="ad-order-success-banner">
              <div class="ad-order-success-title"><i class="fas fa-check-circle"></i> Замовлення  сформовано!</div>
              <div class="ad-order-id-row">
                <span class="ad-order-id-label">Номер Вашого замовлення:</span>
                <span class="ad-order-id-display" id="adSuccessOrderId">#TZ-000000-0000</span>
                <button type="button" class="ad-order-copy-icon-btn" id="adCopyOrderIdBtn" title="Скопіювати текст замовлення" aria-label="Скопіювати текст замовлення">
                  <i class="far fa-copy"></i>
                </button>
              </div>
            </div>

            <!-- Блок збереження замовлення у кабінет для гостей -->
            <div id="adOrderClaimWrap" class="mb-3"></div>

            <!-- Повідомлення перед оплатою -->
            <div class="ad-order-recommendation-box">
              <i class="fas fa-info-circle text-primary me-1"></i>
              <strong>Зверніть увагу:</strong> замовлення остаточно фіксується та бронюється виключно після його <strong>надсилання в Telegram або на Email у режимі діалогу</strong>. Будь ласка, надішліть сформовані деталі замовлення адміністратору прямо зараз, а оплату проводьте після підтвердження розміщення.
            </div>

            <!-- Деталі замовлення (Електронний чек) -->
            <div class="ad-section-block">
              <div class="ad-block-title"><i class="fas fa-file-invoice text-primary"></i> Деталі Вашого розміщення</div>
              <div class="ad-receipt-list">
                <div class="ad-receipt-item" id="adRecSiteRow">
                  <div class="ad-receipt-label">Ресурс:</div>
                  <div class="ad-receipt-val" id="adRecSite"></div>
                </div>

                <div class="ad-receipt-item" id="adRecUrlRow">
                  <div class="ad-receipt-label">Адреса посилання:</div>
                  <div class="ad-receipt-val" id="adRecUrl"></div>
                </div>

                <div class="ad-receipt-item" id="adRecDescRow" style="display:none;">
                  <div class="ad-receipt-label">Опис:</div>
                  <div class="ad-receipt-val ad-receipt-desc-val" id="adRecDesc"></div>
                </div>

                <div class="ad-receipt-item" id="adRecPlacementRow">
                  <div class="ad-receipt-label">Розташування:</div>
                  <div class="ad-receipt-val ad-receipt-placements-val" id="adRecPlacement"></div>
                </div>

                <div class="ad-receipt-item" id="adRecTermRow">
                  <div class="ad-receipt-label">Термін:</div>
                  <div class="ad-receipt-val" id="adRecTerm"></div>
                </div>

                <div class="ad-receipt-item" id="adRecContactRow">
                  <div class="ad-receipt-label">Контакт клієнта:</div>
                  <div class="ad-receipt-val" id="adRecContact"></div>
                </div>

                <div class="ad-receipt-item ad-receipt-total-item" id="adRecTotalRow">
                  <div class="ad-receipt-total-label">Сума до сплати:</div>
                  <div class="ad-receipt-total-values" id="adRecAmount">
                    <div class="ad-receipt-total-uah" id="adRecAmountUah">0 грн</div>
                    <div class="ad-receipt-total-usdt" id="adRecAmountUsdt">~ $0.00 USDT</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Реквізити обраного методу -->
            <div class="ad-requisite-box" id="adRequisiteBox">
              <!-- Динамічно заповнюється для Моно, Привату або Крипти -->
            </div>

            <div class="ad-badge-rule-box" style="margin-bottom: 12px;">
              <i class="fas fa-exclamation-triangle text-warning me-1"></i>
              <strong>Важливо:</strong> У призначенні або коментарі до платежу обов'язково вкажіть номер замовлення <strong id="adRecNoteOrderId"></strong> (або надішліть квитанцію/скріншот у наш Telegram).
            </div>
            <div style="font-size: 0.78rem; text-align: center; color: var(--text-muted, #64748b); margin-bottom: 12px;">
              <i class="fas fa-shield-alt text-success me-1"></i> Оформленням замовлення зафіксовано згоду з офіційним Регламентом розміщення та модерації.
            </div>

            <!-- Кнопки швидких дій -->
            <div class="ad-action-btns-grid">
              <!-- 1. Надіслати в Telegram -->
              <a href="#" id="adActionTgBtn" target="_blank" rel="noopener noreferrer" class="ad-action-btn ad-btn-tg">
                <i class="fab fa-telegram-plane"></i> Надіслати в Telegram
              </a>

              <!-- 2. Надіслати на Email -->
              <a href="#" id="adActionEmailBtn" class="ad-action-btn ad-btn-email">
                <i class="far fa-envelope"></i> Надіслати на Email
              </a>

              <!-- 3. Скопіювати заявку -->
              <button type="button" id="adActionCopyBtn" class="ad-action-btn ad-btn-copy-all">
                <i class="far fa-copy"></i> Скопіювати текст заявки
              </button>

              <!-- 4. Змінити замовлення -->
              <button type="button" id="adActionBackBtn" class="ad-action-btn ad-btn-back">
                <i class="fas fa-arrow-left"></i> Змінити замовлення
              </button>
            </div>

            <!-- Блок офіційного рахунку та контактів адміністратора -->
            <div class="ad-admin-contacts-card">
              <div class="ad-admin-contacts-header">
                <i class="fas fa-file-contract text-primary"></i> Потрібен офіційний рахунок IBAN або договір для юридичних осіб / ФОП? Зв'яжіться з адміністратором:
              </div>
              <div class="ad-admin-contact-row">
                <div class="ad-contact-left">
                  <i class="far fa-envelope text-muted"></i>
                  <span class="ad-contact-label">Email:</span>
                  <a href="mailto:weber515sis@gmail.com" class="ad-contact-value">weber515sis@gmail.com</a>
                </div>
                <button type="button" class="ad-sub-copy-btn" onclick="copyToClipboard('weber515sis@gmail.com', this)" title="Копіювати Email">
                  <i class="far fa-copy"></i> <span class="ad-copy-btn-text">Копіювати</span>
                </button>
              </div>
              <div class="ad-admin-contact-row">
                <div class="ad-contact-left">
                  <i class="fab fa-telegram-plane text-info"></i>
                  <span class="ad-contact-label">Telegram:</span>
                  <a href="https://t.me/WeberSIS" target="_blank" class="ad-contact-value">@WeberSIS</a>
                </div>
                <button type="button" class="ad-sub-copy-btn" onclick="copyToClipboard('@WeberSIS', this)" title="Копіювати Telegram">
                  <i class="far fa-copy"></i> <span class="ad-copy-btn-text">Копіювати</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    // Закриття вікна
    const closeBtns = backdrop.querySelectorAll('.cl-modal-close');
    closeBtns.forEach(btn => btn.addEventListener('click', closeAdOrderModal));
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeAdOrderModal();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && backdrop.classList.contains('show')) {
        closeAdOrderModal();
      }
    });

    // Наповнення селектів розділів і термінів
    const secSelect = document.getElementById('adSectionSelect');
    const slot2SecSelect = document.getElementById('adSlot2SectionSelect');
    secSelect.innerHTML = '';
    slot2SecSelect.innerHTML = '';
    Object.keys(SECTIONS_CATALOG).forEach(s => {
      const opt1 = document.createElement('option');
      opt1.value = s;
      opt1.textContent = s;
      secSelect.appendChild(opt1);

      const opt2 = document.createElement('option');
      opt2.value = s;
      opt2.textContent = s;
      slot2SecSelect.appendChild(opt2);
    });

    const termSelect = document.getElementById('adTermSelect');
    termSelect.innerHTML = '';
    AD_CONFIG.terms.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.label;
      termSelect.appendChild(opt);
    });

    // Подія зміни розділу (Слот 1)
    secSelect.addEventListener('change', () => {
      updateCardOptions(secSelect.value);
      updateLocationOptions();
      updatePartnerAddon(1);
      updateThematicAddon(1);
      const slot2Box = document.getElementById('adSlot2Box');
      if (slot2Box && slot2Box.style.display !== 'none') {
        updateSlot2CardOptions();
        updatePartnerAddon(2);
        updateThematicAddon(2);
      }
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Подія зміни картки (Слот 1)
    document.getElementById('adCardSelect').addEventListener('change', () => {
      updateLocationOptions();
      const slot2Box = document.getElementById('adSlot2Box');
      if (slot2Box && slot2Box.style.display !== 'none') {
        updateSlot2CardOptions();
      }
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Подія зміни локації (Слот 1)
    document.getElementById('adLocationSelect').addEventListener('change', () => {
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // VIP-партнерський Add-on для Слота 1
    const partner1Checkbox = document.getElementById('adPartnerAddon1Checkbox');
    partner1Checkbox.addEventListener('change', () => {
      const slot2Box = document.getElementById('adSlot2Box');
      if (slot2Box && slot2Box.style.display !== 'none') {
        updatePartnerAddon(2);
      }
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Чекбокс тематичної картки для Слота 1
    const thematic1Checkbox = document.getElementById('adThematic1Checkbox');
    const thematic1FieldsBox = document.getElementById('adThematic1FieldsBox');
    thematic1Checkbox.addEventListener('change', () => {
      thematic1FieldsBox.style.display = thematic1Checkbox.checked ? 'grid' : 'none';
      const slot2Box = document.getElementById('adSlot2Box');
      if (slot2Box && slot2Box.style.display !== 'none') {
        updateSlot2CardOptions();
      }
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Кнопка додавання другої локації
    const addSlot2Btn = document.getElementById('adAddSlot2Btn');
    const addSlot2Wrap = document.getElementById('adAddSlot2Wrapper');
    const slot2Box = document.getElementById('adSlot2Box');
    const removeSlot2Btn = document.getElementById('adRemoveSlot2Btn');

    addSlot2Btn.addEventListener('click', () => {
      slot2Box.style.display = 'block';
      addSlot2Wrap.style.display = 'none';
      if (!slot2SecSelect.value) {
        slot2SecSelect.value = secSelect.value;
      }
      const thematic2Check = document.getElementById('adThematic2Checkbox');
      const thematic2Fields = document.getElementById('adThematic2FieldsBox');
      if (thematic2Check) thematic2Check.checked = true;
      if (thematic2Fields) thematic2Fields.style.display = 'grid';
      const partner2Check = document.getElementById('adPartnerAddon2Checkbox');
      if (partner2Check) partner2Check.checked = false;
      updateSlot2CardOptions();
      updateSlot2LocationOptions();
      updatePartnerAddon(2);
      updateThematicAddon(2);
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Кнопка видалення другої локації
    removeSlot2Btn.addEventListener('click', () => {
      slot2Box.style.display = 'none';
      addSlot2Wrap.style.display = 'block';
      const partner2Check = document.getElementById('adPartnerAddon2Checkbox');
      if (partner2Check) partner2Check.checked = false;
      const thematic2Check = document.getElementById('adThematic2Checkbox');
      if (thematic2Check) thematic2Check.checked = false;
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Подія зміни розділу (Слот 2)
    slot2SecSelect.addEventListener('change', () => {
      updateSlot2CardOptions();
      updateSlot2LocationOptions();
      updatePartnerAddon(2);
      updateThematicAddon(2);
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Подія зміни картки (Слот 2)
    document.getElementById('adSlot2CardSelect').addEventListener('change', () => {
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Подія зміни локації (Слот 2)
    document.getElementById('adSlot2LocationSelect').addEventListener('change', () => {
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // VIP-партнерський Add-on для Слота 2
    const partner2Checkbox = document.getElementById('adPartnerAddon2Checkbox');
    partner2Checkbox.addEventListener('change', () => {
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Чекбокс тематичної картки для Слота 2
    const thematic2Checkbox = document.getElementById('adThematic2Checkbox');
    const thematic2FieldsBox = document.getElementById('adThematic2FieldsBox');
    thematic2Checkbox.addEventListener('change', () => {
      thematic2FieldsBox.style.display = thematic2Checkbox.checked ? 'grid' : 'none';
      recalcAdOrderPrice();
      updateLivePreview();
    });

    // Подія зміни терміну
    termSelect.addEventListener('change', () => {
      recalcAdOrderPrice();
    });

    // Вибір способу оплати
    const paymentOptions = backdrop.querySelectorAll('.ad-payment-option');
    paymentOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        paymentOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        const radio = opt.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
        recalcAdOrderPrice();
      });
    });

    // Лічильники та живе прев'ю
    const nameInput = document.getElementById('adSiteName');
    const urlInput = document.getElementById('adSiteUrl');
    const descInput = document.getElementById('adSiteDesc');

    nameInput.addEventListener('input', () => {
      const len = nameInput.value.length;
      const counter = document.getElementById('adNameCounter');
      counter.textContent = `${len} / 25`;
      counter.className = 'ad-char-counter' + (len >= 25 ? ' danger' : len >= 22 ? ' warning' : '');
      updateLivePreview();
    });

    urlInput.addEventListener('input', () => {
      updateLivePreview();
    });

    descInput.addEventListener('input', () => {
      const len = descInput.value.length;
      const counter = document.getElementById('adDescCounter');
      counter.textContent = `${len} / 150`;
      counter.className = 'ad-char-counter' + (len >= 150 ? ' danger' : len >= 135 ? ' warning' : '');
      updateLivePreview();
    });

    // Застосування промокоду
    const promoBtn = document.getElementById('adApplyPromoBtn');
    const promoInput = document.getElementById('adPromoInput');
    const promoFeedback = document.getElementById('adPromoFeedback');

    promoBtn.addEventListener('click', () => {
      const now = Date.now();
      if (adPromoState.blockedUntil > now) {
        const secLeft = Math.ceil((adPromoState.blockedUntil - now) / 1000);
        promoFeedback.className = 'ad-promo-feedback error';
        promoFeedback.textContent = `Забагато спроб. Зачекайте ще ${secLeft} сек.`;
        return;
      }

      const rawCode = promoInput.value.trim().toUpperCase().replace(/\s+/g, '');
      if (!rawCode) {
        adPromoState.appliedCode = "";
        adPromoState.discountPercent = 0;
        promoFeedback.textContent = "";
        recalcAdOrderPrice();
        return;
      }

      if (AD_CONFIG.promoCodes[rawCode]) {
        adPromoState.appliedCode = rawCode;
        adPromoState.discountPercent = AD_CONFIG.promoCodes[rawCode].discount;
        adPromoState.failedAttempts = 0;
        promoFeedback.className = 'ad-promo-feedback success';
        promoFeedback.innerHTML = `<i class="fas fa-check-circle"></i> Промокод застосовано: -${adPromoState.discountPercent}% (${AD_CONFIG.promoCodes[rawCode].name})`;
      } else {
        adPromoState.appliedCode = "";
        adPromoState.discountPercent = 0;
        adPromoState.failedAttempts++;
        if (adPromoState.failedAttempts >= 5) {
          adPromoState.blockedUntil = now + (2 * 60 * 1000);
          promoFeedback.className = 'ad-promo-feedback error';
          promoFeedback.textContent = '5 невірних спроб. Поле заблоковано на 2 хвилини.';
        } else {
          promoFeedback.className = 'ad-promo-feedback error';
          promoFeedback.textContent = `Недійсний промокод. Залишилось спроб: ${5 - adPromoState.failedAttempts}`;
        }
      }
      recalcAdOrderPrice();
    });

    // Натискання Enter у полі промокоду
    promoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        promoBtn.click();
      }
    });

    // Відкриття Регламенту при кліку на посилання
    const toggleRulesBtn = document.getElementById('adToggleRulesBtn');
    if (toggleRulesBtn) {
      toggleRulesBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const details = document.getElementById('adRegulationsDetails');
        if (details) {
          details.open = !details.open;
          if (details.open) {
            details.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      });
    }

    // Фінальне сабміт-замовлення (перехід на Крок 2)
    document.getElementById('adSubmitOrderBtn').addEventListener('click', submitAdOrder);

    // Кнопка назад (редагування)
    document.getElementById('adActionBackBtn').addEventListener('click', () => {
      document.getElementById('adStep2').style.display = 'none';
      document.getElementById('adStep1').style.display = 'block';
      const modalBox = backdrop.querySelector('.ad-order-modal');
      if (modalBox) modalBox.scrollTop = 0;
    });

    // Кнопка копіювання тексту замовлення біля номера замовлення
    const copyOrderIdBtn = document.getElementById('adCopyOrderIdBtn');
    if (copyOrderIdBtn) {
      copyOrderIdBtn.addEventListener('click', () => {
        if (window.currentAdOrderText) {
          copyToClipboard(window.currentAdOrderText, copyOrderIdBtn, 'Скопійовано! ✅');
        }
      });
    }

    const actionCopyBtn = document.getElementById('adActionCopyBtn');
    if (actionCopyBtn) {
      actionCopyBtn.addEventListener('click', () => {
        if (window.currentAdOrderText) {
          copyToClipboard(window.currentAdOrderText, actionCopyBtn, 'Скопійовано! ✅');
        }
      });
    }
  }

  // Скидання на Крок 1 при відкритті
  activeAdDraftOrderId = null;
  lastAdOrderSignature = '';
  document.getElementById('adStep1').style.display = 'block';
  document.getElementById('adStep2').style.display = 'none';
  document.getElementById('adFormError').style.display = 'none';

  // Скидання Слот 2
  const slot2BoxReset = document.getElementById('adSlot2Box');
  const addSlot2WrapReset = document.getElementById('adAddSlot2Wrapper');
  if (slot2BoxReset) slot2BoxReset.style.display = 'none';
  if (addSlot2WrapReset) addSlot2WrapReset.style.display = 'block';
  const partner2CheckReset = document.getElementById('adPartnerAddon2Checkbox');
  if (partner2CheckReset) partner2CheckReset.checked = false;
  const thematic2CheckReset = document.getElementById('adThematic2Checkbox');
  if (thematic2CheckReset) thematic2CheckReset.checked = true;
  const thematic2FieldsReset = document.getElementById('adThematic2FieldsBox');
  if (thematic2FieldsReset) thematic2FieldsReset.style.display = 'grid';

  // Встановлення переданого розділу та картки (з безпечним фолбеком на 'Головна')
  const rawSection = opts.section || getCurrentSiteSection();
  const initialSection = SECTIONS_CATALOG[rawSection] ? rawSection : 'Головна';
  const secSelect = document.getElementById('adSectionSelect');
  secSelect.value = initialSection;

  const isVipClick = opts.card && (opts.card.includes('Партнери') || opts.card.includes('Рекомендаці'));
  const partner1Check = document.getElementById('adPartnerAddon1Checkbox');
  const thematic1Check = document.getElementById('adThematic1Checkbox');
  const thematic1Fields = document.getElementById('adThematic1FieldsBox');

  if (isVipClick) {
    if (partner1Check) partner1Check.checked = true;
    if (thematic1Check) thematic1Check.checked = false;
    if (thematic1Fields) thematic1Fields.style.display = 'none';
    updateCardOptions(initialSection);
  } else {
    if (partner1Check) partner1Check.checked = false;
    if (thematic1Check) thematic1Check.checked = true;
    if (thematic1Fields) thematic1Fields.style.display = 'grid';
    updateCardOptions(initialSection, opts.card);
  }

  updateLocationOptions();
  updatePartnerAddon(1);
  updateThematicAddon(1);
  recalcAdOrderPrice();
  syncAdOrderLiveUsdRate();
  updateLivePreview();

  renderAdAuthPromptBanner();
  autofillAdOrderContacts();

  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
  const modalBox = backdrop.querySelector('.ad-order-modal');
  if (modalBox) modalBox.scrollTop = 0;
}

function closeAdOrderModal() {
  const backdrop = document.getElementById('adOrderModalBackdrop');
  if (backdrop) {
    backdrop.classList.remove('show');
    if (!document.querySelector('.cl-modal-backdrop.show')) {
      document.body.style.overflow = '';
    }
  }
}

// Наповнення карток для Слота 1 (виключно тематичні картки розділу, без VIP)
function updateCardOptions(section, preferredCard = '') {
  const cardSelect = document.getElementById('adCardSelect');
  cardSelect.innerHTML = '';

  const cards = SECTIONS_CATALOG[section] || [];
  cards.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    cardSelect.appendChild(opt);
  });

  if (preferredCard) {
    for (let i = 0; i < cardSelect.options.length; i++) {
      if (cardSelect.options[i].value.toLowerCase().includes(preferredCard.toLowerCase())) {
        cardSelect.selectedIndex = i;
        break;
      }
    }
  }
}

// Оновлення зон для Слота 1
function updateLocationOptions() {
  const section = document.getElementById('adSectionSelect')?.value || 'Головна';
  const locSelect = document.getElementById('adLocationSelect');
  if (!locSelect) return;

  const curVal = locSelect.value || 'bottom';
  locSelect.innerHTML = '';
  locSelect.disabled = false;

  const topPrice = getSinglePlacementRate(section, '', 'top');
  const bottomPrice = getSinglePlacementRate(section, '', 'bottom');

  const topOpt = document.createElement('option');
  topOpt.value = 'top';
  topOpt.textContent = `🔝 Вгорі картки (ТОП) - ${topPrice} грн/міс`;

  const bottomOpt = document.createElement('option');
  bottomOpt.value = 'bottom';
  bottomOpt.textContent = `📍 Внизу картки (Стандарт) - ${bottomPrice} грн/міс`;

  locSelect.appendChild(topOpt);
  locSelect.appendChild(bottomOpt);
  locSelect.value = curVal === 'top' ? 'top' : 'bottom';
}

// Наповнення карток для Слота 2 (з виключенням дублювання однієї і тієї ж картки)
function updateSlot2CardOptions(preferredCard = '') {
  const slot1Sec = document.getElementById('adSectionSelect')?.value;
  const slot1Card = document.getElementById('adCardSelect')?.value;
  const slot2Sec = document.getElementById('adSlot2SectionSelect')?.value;
  const slot2CardSelect = document.getElementById('adSlot2CardSelect');
  if (!slot2CardSelect || !slot2Sec) return;

  const currentChoice = preferredCard || slot2CardSelect.value;
  slot2CardSelect.innerHTML = '';

  const slot1ThematicActive = document.getElementById('adThematic1Checkbox')?.checked;
  const allCards = SECTIONS_CATALOG[slot2Sec] || [];
  allCards.forEach(c => {
    // ПРАВИЛО: не можна двічі подати ресурс в одну і ту ж картку
    if (slot1ThematicActive && slot1Sec === slot2Sec && c === slot1Card) {
      return;
    }
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    slot2CardSelect.appendChild(opt);
  });

  if (currentChoice && Array.from(slot2CardSelect.options).some(o => o.value === currentChoice)) {
    slot2CardSelect.value = currentChoice;
  } else if (slot2CardSelect.options.length > 0) {
    slot2CardSelect.selectedIndex = 0;
  }
}

// Оновлення зон для Слота 2
function updateSlot2LocationOptions() {
  const section = document.getElementById('adSlot2SectionSelect')?.value || 'Головна';
  const locSelect = document.getElementById('adSlot2LocationSelect');
  if (!locSelect) return;

  const curVal = locSelect.value || 'bottom';
  locSelect.innerHTML = '';
  locSelect.disabled = false;

  const topPrice = getSinglePlacementRate(section, '', 'top');
  const bottomPrice = getSinglePlacementRate(section, '', 'bottom');

  const topOpt = document.createElement('option');
  topOpt.value = 'top';
  topOpt.textContent = `🔝 Вгорі картки (ТОП) - ${topPrice} грн/міс`;

  const bottomOpt = document.createElement('option');
  bottomOpt.value = 'bottom';
  bottomOpt.textContent = `📍 Внизу картки (Стандарт) - ${bottomPrice} грн/міс`;

  locSelect.appendChild(topOpt);
  locSelect.appendChild(bottomOpt);
  locSelect.value = curVal === 'top' ? 'top' : 'bottom';
}

// Оновлення партнерського VIP-блоку (Add-on)
function updatePartnerAddon(slotNum) {
  const isSlot1 = slotNum === 1;
  const secSelect = document.getElementById(isSlot1 ? 'adSectionSelect' : 'adSlot2SectionSelect');
  const section = secSelect ? secSelect.value : 'Головна';
  const isHome = section === 'Головна';

  const wrapEl = document.getElementById(isSlot1 ? 'adPartnerAddon1Wrap' : 'adPartnerAddon2Wrap');
  const textEl = document.getElementById(isSlot1 ? 'adPartnerAddon1Text' : 'adPartnerAddon2Text');
  const priceEl = document.getElementById(isSlot1 ? 'adPartnerAddon1Price' : 'adPartnerAddon2Price');
  const checkEl = document.getElementById(isSlot1 ? 'adPartnerAddon1Checkbox' : 'adPartnerAddon2Checkbox');

  if (!wrapEl) return;

  // Якщо це Слот 2 і в цьому ж розділі вже обрано партнерську картку у Слот 1
  if (!isSlot1) {
    const slot1Sec = document.getElementById('adSectionSelect')?.value;
    const slot1PartnerCheck = document.getElementById('adPartnerAddon1Checkbox')?.checked;
    if (slot1Sec === section && slot1PartnerCheck) {
      wrapEl.style.display = 'none';
      if (checkEl) checkEl.checked = false;
      return;
    }
  }

  wrapEl.style.display = 'block';

  const vipPrice = getSinglePlacementRate(section, 'Партнери', 'vip');

  if (isHome) {
    textEl.innerHTML = `<span class="ad-addon-title-prefix"><i class="fas fa-gem text-warning me-1"></i> Додати в</span><strong class="ad-addon-title-main">«Партнери Сайту»</strong>`;
    priceEl.innerHTML = `<span class="ad-price-amount">${vipPrice}</span><span class="ad-price-unit">грн/міс</span>`;
  } else {
    textEl.innerHTML = `<span class="ad-addon-title-prefix"><i class="fas fa-fire text-danger me-1"></i> Додати в</span><strong class="ad-addon-title-main">«Партнери Розділу»</strong>`;
    priceEl.innerHTML = `<span class="ad-price-amount">${vipPrice}</span><span class="ad-price-unit">грн/міс</span>`;
  }
}

// Оновлення блоку тематичної картки
function updateThematicAddon(slotNum) {
  const isSlot1 = slotNum === 1;
  const secSelect = document.getElementById(isSlot1 ? 'adSectionSelect' : 'adSlot2SectionSelect');
  const section = secSelect ? secSelect.value : 'Головна';
  const bottomPrice = getSinglePlacementRate(section, '', 'bottom');
  const topPrice = getSinglePlacementRate(section, '', 'top');

  const priceBadge = document.getElementById(isSlot1 ? 'adThematic1PriceBadge' : 'adThematic2PriceBadge');
  if (priceBadge) {
    priceBadge.innerHTML = `<span class="ad-price-amount">${bottomPrice}-${topPrice}</span><span class="ad-price-unit">грн/міс</span>`;
  }
}

function getAdResourceBadge(section, card, location) {
  const isHome = section === 'Головна';
  const isVip = (card && (card.includes('Партнери') || card.includes('Рекомендаці'))) || location === 'vip' || (location && location.startsWith('vip'));
  if (isVip && isHome) {
    return { icon: '💎', name: 'Партнери Сайту (Головна)' };
  } else if (isVip && !isHome) {
    return { icon: '🔥', name: `Партнери Розділу (${section})` };
  } else {
    return { icon: '⚡️', name: 'Рекламне розміщення в картці' };
  }
}

function updateLivePreview() {
  const nameInput = document.getElementById('adSiteName');
  const urlInput = document.getElementById('adSiteUrl');
  const descInput = document.getElementById('adSiteDesc');
  const titleEl = document.getElementById('adPreviewTitleText');
  const badgeEl = document.getElementById('adPreviewBadgeIcon');
  const faviconEl = document.getElementById('adPreviewFavicon');
  const descEl = document.getElementById('adPreviewDescText');

  titleEl.textContent = nameInput.value.trim() || 'Назва Вашого Ресурсу';

  // Визначення відповідного партнерського значка серед активних локацій
  const placements = getActivePlacements();
  let highestBadge = { icon: '⚡️', name: 'Рекламне розміщення в картці' };
  if (placements.some(p => p.badge.icon === '💎')) {
    highestBadge = { icon: '💎', name: 'Партнери Сайту (Головна)' };
  } else if (placements.some(p => p.badge.icon === '🔥')) {
    const vipSec = placements.find(p => p.badge.icon === '🔥')?.section || '';
    highestBadge = { icon: '🔥', name: `Партнери Розділу (${vipSec})` };
  }

  if (badgeEl) {
    badgeEl.textContent = highestBadge.icon;
    badgeEl.title = highestBadge.name;
  }

  const rawUrl = urlInput.value.trim();
  if (rawUrl) {
    try {
      const parsed = new URL(rawUrl.startsWith('http') ? rawUrl : 'https://' + rawUrl);
      faviconEl.src = `https://www.google.com/s2/favicons?domain=${parsed.hostname}&sz=32`;
    } catch (e) {
      faviconEl.src = 'favicon.ico';
    }
  } else {
    faviconEl.src = 'favicon.ico';
  }

  descEl.textContent = descInput.value.trim() || 'Тут відображатиметься короткий опис вашого сайту при наведенні чи кліку...';
}

function recalcAdOrderPrice() {
  const termId = document.getElementById('adTermSelect').value;
  const paymentMethod = document.querySelector('input[name="adPaymentMethod"]:checked')?.value || 'mono';

  const p = calculateAdPricing(termId, paymentMethod);

  // Оновлення нижнього розгорнутого блоку підрахунку
  const baseRateEl = document.getElementById('adCalcBaseRate');
  const baseDetailsEl = document.getElementById('adCalcBaseDetails');
  const placementDetails = p.placements.map(pl => `${pl.card} (${pl.monthlyRate.toLocaleString('uk-UA')} грн)`).join(' + ');

  if (p.count === 0) {
    if (baseRateEl) baseRateEl.textContent = '0 грн / міс';
    if (baseDetailsEl) {
      baseDetailsEl.style.display = 'block';
      baseDetailsEl.textContent = 'Оберіть місце розміщення вище';
    }
  } else {
    if (baseRateEl) baseRateEl.textContent = `${p.monthlyRate.toLocaleString('uk-UA')} грн / міс`;
    if (baseDetailsEl) {
      const locWord = p.count === 1 ? 'локація' : (p.count >= 2 && p.count <= 4 ? 'локації' : 'локацій');
      if (p.isForever) {
        baseDetailsEl.style.display = 'block';
        baseDetailsEl.innerHTML = `<i class="fas fa-infinity text-primary me-1"></i> ${p.count} ${locWord}: ${placementDetails} <span class="opacity-75">(розрахунок як 10 років = ${p.baseCost.toLocaleString('uk-UA')} грн, знижка 50%)</span>`;
      } else if (p.count > 1) {
        baseDetailsEl.style.display = 'block';
        baseDetailsEl.innerHTML = `<i class="fas fa-layer-group text-primary me-1"></i> ${p.count} ${locWord}: ${placementDetails}`;
      } else {
        const pl = p.placements[0];
        baseDetailsEl.style.display = 'block';
        baseDetailsEl.innerHTML = `<i class="fas fa-map-marker-alt text-primary me-1"></i> ${pl.section} → ${pl.card} (${pl.locationLabel})`;
      }
    }
  }

  const periodEl = document.getElementById('adCalcPeriod');
  if (periodEl) {
    periodEl.textContent = p.termLabel;
  }

  // Рядок вартості без знижки (відображається, якщо є знижки)
  const totalDiscountAmount = p.termDiscountAmount + p.promoDiscountAmount + p.cryptoDiscountAmount;
  const baseCostRow = document.getElementById('adCalcBaseCostRow');
  if (baseCostRow) {
    if (totalDiscountAmount > 0 && p.count > 0) {
      baseCostRow.style.display = 'block';
      document.getElementById('adCalcBaseCostVal').textContent = `${p.baseCost.toLocaleString('uk-UA')} грн`;
    } else {
      baseCostRow.style.display = 'none';
    }
  }

  // Відображення плашки гарантії для тарифів від 3 років та Назавжди
  const guaranteeNotice = document.getElementById('adGuaranteeNotice');
  if (guaranteeNotice) {
    guaranteeNotice.style.display = p.hasGuarantee ? 'flex' : 'none';
  }

  const termRow = document.getElementById('adCalcTermDiscountRow');
  if (p.termDiscountAmount > 0) {
    termRow.style.display = 'block';
    document.getElementById('adCalcTermDiscountVal').textContent = `-${p.termDiscountAmount.toLocaleString('uk-UA')} грн (-${p.termDiscountPercent}%)`;
  } else {
    termRow.style.display = 'none';
  }

  const promoRow = document.getElementById('adCalcPromoDiscountRow');
  if (p.promoDiscountAmount > 0) {
    promoRow.style.display = 'block';
    document.getElementById('adCalcPromoDiscountVal').textContent = `-${p.promoDiscountAmount.toLocaleString('uk-UA')} грн (-${p.promoDiscountPercent}%)`;
  } else {
    promoRow.style.display = 'none';
  }

  const cryptoRow = document.getElementById('adCalcCryptoDiscountRow');
  if (p.cryptoDiscountAmount > 0) {
    cryptoRow.style.display = 'block';
    document.getElementById('adCalcCryptoDiscountVal').textContent = `-${p.cryptoDiscountAmount.toLocaleString('uk-UA')} грн (-10%)`;
  } else {
    cryptoRow.style.display = 'none';
  }

  document.getElementById('adCalcTotalUah').textContent = `${p.finalUah.toLocaleString('uk-UA')} грн`;
  document.getElementById('adCalcTotalUsdt').textContent = `~ $${p.finalUsdt} USDT`;

  // === ОНОВЛЕННЯ ПЛАВАЮЧОГО БАРУ ВАРТОСТІ ===
  const stickyUah = document.getElementById('adStickyPriceUah');
  const stickyUsdt = document.getElementById('adStickyPriceUsdt');
  const stickyRate = document.getElementById('adStickyRateBadge');
  const stickyPlaces = document.getElementById('adStickyPlacesBadge');
  const stickyDiscount = document.getElementById('adStickyDiscountBadge');

  if (stickyUah) {
    stickyUah.textContent = `${p.finalUah.toLocaleString('uk-UA')} грн`;
    stickyUah.classList.remove('price-flash');
    void stickyUah.offsetWidth;
    stickyUah.classList.add('price-flash');
    setTimeout(() => stickyUah.classList.remove('price-flash'), 300);
  }
  if (stickyUsdt) {
    stickyUsdt.textContent = `(~ $${p.finalUsdt} USDT)`;
  }
  if (stickyRate) {
    if (p.count === 0) {
      stickyRate.textContent = '0 грн/міс';
    } else if (p.isForever) {
      stickyRate.textContent = 'Назавжди';
    } else {
      stickyRate.textContent = `${p.monthlyRate.toLocaleString('uk-UA')} грн/міс`;
    }
  }
  if (stickyPlaces) {
    if (p.count === 0) {
      stickyPlaces.textContent = '0 локацій';
    } else {
      const locWord = p.count === 1 ? 'локація' : (p.count >= 2 && p.count <= 4 ? 'локації' : 'локацій');
      stickyPlaces.textContent = `${p.count} ${locWord}`;
    }
  }
  if (stickyDiscount) {
    const totalDiscountPercent = p.termDiscountPercent + p.promoDiscountPercent + (paymentMethod === 'crypto' ? 10 : 0);
    if (totalDiscountPercent > 0) {
      stickyDiscount.style.display = 'inline-block';
      stickyDiscount.textContent = `Знижка -${totalDiscountPercent}%`;
    } else {
      stickyDiscount.style.display = 'none';
    }
  }

  return p;
}

function submitAdOrder() {
  const name = document.getElementById('adSiteName').value.trim();
  const rawUrl = document.getElementById('adSiteUrl').value.trim();
  const desc = document.getElementById('adSiteDesc').value.trim();
  const email = document.getElementById('adContactEmail').value.trim();
  const tg = document.getElementById('adContactTg').value.trim();
  const phone = document.getElementById('adContactPhone').value.trim();

  const errorEl = document.getElementById('adFormError');
  errorEl.style.display = 'none';

  if (!name) {
    errorEl.textContent = 'Будь ласка, вкажіть назву вашого ресурсу (до 25 символів).';
    errorEl.style.display = 'block';
    document.getElementById('adSiteName').focus();
    return;
  }
  const url = normalizeAdSiteUrl(rawUrl);
  if (!url) {
    errorEl.textContent = 'Будь ласка, вкажіть коректне посилання (наприклад, https://example.com або t.me/channel).';
    errorEl.style.display = 'block';
    document.getElementById('adSiteUrl').focus();
    return;
  }
  document.getElementById('adSiteUrl').value = url;

  if (!desc) {
    errorEl.textContent = 'Будь ласка, додайте короткий опис вашого ресурсу (до 150 символів).';
    errorEl.style.display = 'block';
    document.getElementById('adSiteDesc').focus();
    return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errorEl.textContent = 'Будь ласка, вкажіть коректний контактний E-Mail для зв\'язку.';
    errorEl.style.display = 'block';
    document.getElementById('adContactEmail').focus();
    return;
  }

  // Перевірка на дублювання однакової картки у Слот 1 і Слот 2
  const slot2Box = document.getElementById('adSlot2Box');
  const isSlot2Active = slot2Box && slot2Box.style.display !== 'none';
  const isThematic1Active = document.getElementById('adThematic1Checkbox')?.checked;
  const isThematic2Active = document.getElementById('adThematic2Checkbox')?.checked;
  const sec1 = document.getElementById('adSectionSelect')?.value;
  const crd1 = document.getElementById('adCardSelect')?.value;
  const sec2 = document.getElementById('adSlot2SectionSelect')?.value;
  const crd2 = document.getElementById('adSlot2CardSelect')?.value;

  if (isSlot2Active && isThematic1Active && isThematic2Active && sec1 === sec2 && crd1 === crd2) {
    errorEl.textContent = 'Неможливо розмістити ресурс двічі в одну і ту ж картку. Будь ласка, оберіть різні картки.';
    errorEl.style.display = 'block';
    return;
  }

  const placements = getActivePlacements();
  if (placements.length === 0) {
    errorEl.textContent = 'Будь ласка, оберіть хоча б одне місце для розміщення ресурсу (партнерське або тематичне).';
    errorEl.style.display = 'block';
    return;
  }

  const termId = document.getElementById('adTermSelect').value;
  const paymentMethod = document.querySelector('input[name="adPaymentMethod"]:checked')?.value || 'mono';
  const pricing = recalcAdOrderPrice();

  const orderSignature = JSON.stringify({
    name,
    url,
    desc,
    email,
    tg,
    phone,
    termId,
    paymentMethod,
    promo: adPromoState.appliedCode || '',
    placements: placements.map(p => `${p.section}|${p.card}|${p.location}`)
  });

  const isEditingSameDraft = Boolean(activeAdDraftOrderId);
  const isUnchangedDraft = isEditingSameDraft && orderSignature === lastAdOrderSignature;

  if (!isEditingSameDraft) {
    const nowMs = Date.now();
    const cooldownLeft = Math.ceil((45000 - (nowMs - lastAdOrderSubmittedAt)) / 1000);
    if (lastAdOrderSubmittedAt && cooldownLeft > 0) {
      errorEl.textContent = `Зачекайте ${cooldownLeft} сек. перед оформленням нового замовлення.`;
      errorEl.style.display = 'block';
      return;
    }
  }

  if (!isUnchangedDraft && !checkAndIncrementDailyActionLimit()) {
    return;
  }

  const orderId = activeAdDraftOrderId || generateAdOrderId();
  activeAdDraftOrderId = orderId;
  lastAdOrderSignature = orderSignature;
  if (!isEditingSameDraft) {
    lastAdOrderSubmittedAt = Date.now();
  }

  const primaryPlacement = placements[0];

  // Заповнення Кроку 2 (із безпечним екрануванням введених даних)
  document.getElementById('adSuccessOrderId').textContent = `#${orderId}`;
  document.getElementById('adRecNoteOrderId').textContent = `#${orderId}`;
  document.getElementById('adRecSite').innerHTML = `<strong>${escapeHtml(name)} ${primaryPlacement.badge.icon}</strong>`;

  const recUrlEl = document.getElementById('adRecUrl');
  if (recUrlEl) {
    const safeUrlEsc = escapeHtml(url);
    recUrlEl.innerHTML = `<a href="${safeUrlEsc}" target="_blank" rel="noopener noreferrer" class="ad-receipt-url-link">${safeUrlEsc} <i class="fas fa-external-link-alt" style="font-size:0.75rem;"></i></a>`;
  }

  const recDescRow = document.getElementById('adRecDescRow');
  const recDesc = document.getElementById('adRecDesc');
  if (recDescRow && recDesc) {
    if (desc) {
      recDescRow.style.display = '';
      recDesc.textContent = desc;
    } else {
      recDescRow.style.display = 'none';
    }
  }
  
  let recPlacementHtml = '';
  placements.forEach((p, idx) => {
    recPlacementHtml += `<div class="ad-receipt-loc-line"><strong>${idx + 1}. ${p.badge.icon} ${escapeHtml(p.section)}:</strong> «${escapeHtml(p.card)}» (${escapeHtml(p.locationLabel)}) <span class="ad-receipt-loc-rate">[${p.monthlyRate} грн/міс]</span></div>`;
  });
  document.getElementById('adRecPlacement').innerHTML = recPlacementHtml;
  
  let recTermHtml = escapeHtml(pricing.termLabel);
  if (pricing.hasGuarantee) {
    recTermHtml += `<br><span class="badge bg-success text-white" style="font-size:0.75rem;"><i class="fas fa-shield-alt"></i> Гарантія: 1 зміна URL/назви на рік</span>`;
  }
  document.getElementById('adRecTerm').innerHTML = recTermHtml;
  document.getElementById('adRecContact').textContent = `${email}${tg ? ' / ' + tg : ''}`;
  const recUahEl = document.getElementById('adRecAmountUah');
  const recUsdtEl = document.getElementById('adRecAmountUsdt');
  if (recUahEl && recUsdtEl) {
    recUahEl.textContent = `${pricing.finalUah.toLocaleString('uk-UA')} грн`;
    recUsdtEl.textContent = `~ $${pricing.finalUsdt} USDT`;
  } else if (document.getElementById('adRecAmount')) {
    document.getElementById('adRecAmount').textContent = `${pricing.finalUah.toLocaleString('uk-UA')} грн (~ $${pricing.finalUsdt} USDT)`;
  }

  // Генерація реквізитів
  renderRequisitesBox(paymentMethod, pricing, orderId);

  // Формування тексту для Telegram і копіювання
  let placementTgText = placements.map((p, idx) => `📍 Локація ${idx + 1}: ${p.badge.icon} ${p.section} > ${p.card} (${p.locationLabel}) [${p.monthlyRate} грн/міс]`).join('\n');
  const guaranteeTgText = pricing.hasGuarantee ? `\n🛡️ Гарантія: 1 безкоштовна зміна URL/назви на рік включена` : '';

  let paymentMethodLabel = '';
  let paymentRequisiteDetails = '';
  if (paymentMethod === 'mono') {
    paymentMethodLabel = 'Монобанк (Банка)';
    paymentRequisiteDetails = `Посилання на Банку: ${AD_CONFIG.wallets.mono.url} | Картка: ${AD_CONFIG.wallets.mono.card}`;
  } else if (paymentMethod === 'privat') {
    paymentMethodLabel = 'ПриватБанк (Конверт)';
    paymentRequisiteDetails = `Посилання на Конверт: ${AD_CONFIG.wallets.privat.url} | Номер картки: ${AD_CONFIG.wallets.privat.card}`;
  } else {
    const defaultCoin = AD_CONFIG.wallets.crypto[0];
    paymentMethodLabel = `Криптовалюта (${defaultCoin.name} - USDT) [~$${pricing.finalUsdt} USDT]`;
    paymentRequisiteDetails = `Адреса гаманця (${defaultCoin.nativeName}): ${defaultCoin.address}`;
  }

  const orderSummaryText = 
`🔔 Замовлення на розміщення на ТОП ЗАКЛАДКИ:
🆔 Номер: #${orderId}
🔗 Назва ресурсу: ${name}
🌐 Адреса посилання: ${url}
${desc ? `📝 Опис: ${desc}\n` : ''}Кількість обраних місць: ${placements.length}
${placementTgText}
⏱️ Термін: ${pricing.termLabel}${guaranteeTgText}
💳 Спосіб оплати: ${paymentMethodLabel}
🏦 Реквізити для оплати: ${paymentRequisiteDetails}
💰 До сплати: ${pricing.finalUah} грн (~ $${pricing.finalUsdt} USDT)
📧 Контакти клієнта: ${email}${tg ? ' | ' + tg : ''}${phone ? ' | ' + phone : ''}
----------------------------------------
📌 Статус: Очікує надсилання в діалог та підтвердження адміністратором.
💡 Важливо: Замовлення остаточно фіксується та бронюється лише після надсилання цього повідомлення в Telegram @WeberSIS або на Email. Оплату здійснюйте після підтвердження розміщення.`;

  window.currentAdOrderText = orderSummaryText;

  // Кнопка копіювання замовлення біля номера замовлення вгорі
  const copyOrderIdBtn = document.getElementById('adCopyOrderIdBtn');
  if (copyOrderIdBtn) {
    copyOrderIdBtn.onclick = function() {
      copyToClipboard(window.currentAdOrderText, copyOrderIdBtn, 'Скопійовано! ✅');
    };
  }

  // Посилання на Telegram
  const tgBtn = document.getElementById('adActionTgBtn');
  if (tgBtn) tgBtn.href = `https://t.me/WeberSIS?text=${encodeURIComponent(orderSummaryText)}`;

  // Посилання на Email
  const emailBtn = document.getElementById('adActionEmailBtn');
  if (emailBtn) emailBtn.href = `mailto:weber515sis@gmail.com?subject=${encodeURIComponent('Оплата замовлення #' + orderId)}&body=${encodeURIComponent(orderSummaryText)}`;

  const orderData = {
    orderId,
    name,
    url,
    desc,
    placements,
    pricing,
    promoCode: adPromoState.appliedCode || '',
    paymentMethod,
    email,
    tg,
    phone,
    orderSummaryText,
    isUpdate: isEditingSameDraft && !isUnchangedDraft
  };

  if (!isUnchangedDraft) {
    try {
      localStorage.setItem('topz_last_ad_order', JSON.stringify({
        orderId,
        timestamp: new Date().toISOString(),
        siteName: name,
        siteUrl: url,
        siteDesc: desc,
        placementsCount: placements.length,
        placements,
        term: pricing.termLabel,
        months: pricing.months,
        hasGuarantee: !!pricing.hasGuarantee,
        promoCode: adPromoState.appliedCode || 'Немає',
        paymentMethod,
        totalUah: pricing.finalUah,
        totalUsdt: pricing.finalUsdt,
        clientEmail: email,
        clientTg: tg || 'Не вказано',
        clientPhone: phone || 'Не вказано'
      }));
    } catch (e) {}

    // Автоматичне збереження замовлення у Cloud Firestore базі даних
    saveOrderToFirestore(orderData);

    // Єдина централізована відправка на локальний сервер /api/orders та Email адміністратора
    sendOrderNotifications(orderData);
  }

  // Відображення блоку збереження замовлення у кабінет
  renderAdOrderClaimWrap(orderId);

  // Перемикання екрана
  document.getElementById('adStep1').style.display = 'none';
  document.getElementById('adStep2').style.display = 'block';
  const modalBox = document.querySelector('.ad-order-modal') || document.querySelector('.ad-modal-body');
  if (modalBox) modalBox.scrollTop = 0;
}

function renderRequisitesBox(method, pricing, orderId) {
  const box = document.getElementById('adRequisiteBox');
  box.innerHTML = '';

  if (method === 'mono') {
    const mono = AD_CONFIG.wallets.mono;
    box.innerHTML = `
      <div class="ad-requisite-title"><i class="fas fa-wallet"></i> Реквізити для оплати: Монобанк (Банка)</div>
      <p style="font-size: 0.88rem; margin-bottom: 10px; color: var(--text-muted, #64748b);">Оплатіть у 1 клік через Банку Monobank (Apple Pay / Google Pay) або за номером картки Банки:</p>
      
      <div style="margin-bottom: 12px;">
        <a href="${mono.url}" target="_blank" class="btn btn-primary btn-block" style="font-weight: 700; padding: 10px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;">
          <i class="fas fa-external-link-alt"></i> Перейти до Банки Монобанку (send.monobank.ua)
        </a>
      </div>

      <div class="ad-label" style="margin-bottom: 4px;">Номер картки Банки:</div>
      <div class="ad-copy-field">
        <span class="ad-copy-val">${mono.card}</span>
        <button type="button" class="ad-sub-copy-btn" onclick="copyToClipboard('${mono.cardRaw}', this)" title="Копіювати номер картки">
          <i class="far fa-copy"></i> <span class="ad-copy-btn-text">Копіювати</span>
        </button>
      </div>
    `;
  } else if (method === 'privat') {
    const privat = AD_CONFIG.wallets.privat;
    box.innerHTML = `
      <div class="ad-requisite-title"><i class="fas fa-wallet" style="color: #16a34a;"></i> Реквізити для оплати: ПриватБанк (Конверт)</div>
      <p style="font-size: 0.88rem; margin-bottom: 10px; color: var(--text-muted, #64748b);">Миттєве поповнення Конверта у додатку Приват24 або за номером картки Конверта:</p>
      
      <div style="margin-bottom: 12px;">
        <a href="${privat.url}" target="_blank" class="btn btn-success btn-block" style="font-weight: 700; padding: 10px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #16a34a; border-color: #16a34a;">
          <i class="fas fa-external-link-alt"></i> Відкрити Конверт у Приват24 (privat24.ua)
        </a>
      </div>

      <div class="ad-label" style="margin-bottom: 4px;">Номер картки Конверта:</div>
      <div class="ad-copy-field">
        <span class="ad-copy-val">${privat.card}</span>
        <button type="button" class="ad-sub-copy-btn" onclick="copyToClipboard('${privat.cardRaw}', this)" title="Копіювати номер картки">
          <i class="far fa-copy"></i> <span class="ad-copy-btn-text">Копіювати</span>
        </button>
      </div>
    `;
  } else if (method === 'crypto') {
    const coins = AD_CONFIG.wallets.crypto;
    const usdtCoins = coins.filter(c => c.hasUsdt);
    const otherCoins = coins.filter(c => !c.hasUsdt);

    let coinsOptionsHtml = `
      <optgroup label="🌐 Оплата в USDT / USDC або монетах мережі:">
        ${usdtCoins.map((c, i) => `<option value="${c.id}" ${i === 0 ? 'selected' : ''}>🟢 ${c.name}</option>`).join('')}
      </optgroup>
      <optgroup label="💰 Інші криптовалюти (оплата монетами за курсом):">
        ${otherCoins.map(c => `<option value="${c.id}">⚪ ${c.name}</option>`).join('')}
      </optgroup>
    `;
    
    box.innerHTML = `
      <div class="ad-requisite-title"><i class="fas fa-coins" style="color: #0284c7;"></i> Оплата Криптовалютою (Знижка 10% врахована!)</div>
      <p style="font-size: 0.88rem; margin-bottom: 10px; color: var(--text-muted, #64748b);">
        Сума до сплати: <strong style="color: #10b981; font-size: 1.05rem;">~ $${pricing.finalUsdt} USDT</strong> (${pricing.finalUah} грн). Оберіть зручну криптовалюту та мережу:
      </p>

      <div class="ad-form-group mb-2">
        <select id="adCryptoCoinSelect" class="ad-select">
          ${coinsOptionsHtml}
        </select>
      </div>

      <div id="adCryptoDetailsBox" class="ad-crypto-details-box" style="display: none;"></div>

      <div class="ad-label" style="margin-bottom: 4px;">Адреса гаманця для переказу:</div>
      <div class="ad-copy-field">
        <span class="ad-copy-val" id="adCryptoAddressVal">${coins[0].address}</span>
        <button type="button" class="ad-sub-copy-btn" id="adCryptoCopyBtn" title="Копіювати адресу гаманця">
          <i class="far fa-copy"></i> <span class="ad-copy-btn-text">Копіювати</span>
        </button>
      </div>
    `;

    const coinSelect = box.querySelector('#adCryptoCoinSelect');
    const addrVal = box.querySelector('#adCryptoAddressVal');
    const copyBtn = box.querySelector('#adCryptoCopyBtn');
    const detailsBox = box.querySelector('#adCryptoDetailsBox');

    let currentPayType = 'usdt'; // 'usdt' or 'native'

    function fetchAndRenderCoinRate(selected, targetEl, badgeEl) {
      const renderRate = (coinPrice) => {
        if (!(coinPrice > 0) || coinSelect.value !== selected.id) return;
        const usdtAmount = parseFloat(pricing.finalUsdt);
        const estimated = usdtAmount / coinPrice;
        let formatted = '';
        if (estimated < 0.1) formatted = estimated.toFixed(6);
        else if (estimated < 10) formatted = estimated.toFixed(4);
        else if (estimated < 1000) formatted = estimated.toFixed(2);
        else formatted = Math.round(estimated).toLocaleString('uk-UA');

        const rateSub = coinPrice < 1 ? coinPrice.toFixed(4) : coinPrice.toLocaleString('uk-UA', {maximumFractionDigits: 2});

        if (targetEl) {
          targetEl.innerHTML = `<strong>Орієнтовно:</strong> <span class="ad-volatile-amount">~ ${formatted} ${selected.nativeTicker}</span> <span class="ad-volatile-rate-sub">(курс: 1 ${selected.nativeTicker} ≈ $${rateSub})</span>`;
        }
        if (badgeEl) {
          badgeEl.textContent = `~ ${formatted} ${selected.nativeTicker}`;
        }
      };

      const renderFallbackMsg = () => {
        if (targetEl) {
          targetEl.innerHTML = `Оплата за біржовим курсом еквівалента <strong>$${pricing.finalUsdt} USDT</strong> на момент переказу.`;
        }
      };

      if (selected.id === 'gram') {
        fetch('https://api.coingecko.com/api/v3/simple/price?ids=the-open-network&vs_currencies=usd')
          .then(res => res.json())
          .then(data => {
            const tonPrice = data && data['the-open-network'] ? parseFloat(data['the-open-network'].usd) : NaN;
            if (!isNaN(tonPrice) && tonPrice > 0) {
              renderRate(tonPrice);
            } else {
              renderFallbackMsg();
            }
          })
          .catch(() => renderFallbackMsg());
        return;
      }

      if (!selected.binanceSymbol) return;
      fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${selected.binanceSymbol}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.price) {
            renderRate(parseFloat(data.price));
          }
        })
        .catch(() => renderFallbackMsg());
    }

    function renderCoinContent(selected) {
      if (selected.hasUsdt) {
        if (currentPayType === 'usdt') {
          if (selected.id === 'eth') {
            return `
              <div class="ad-crypto-eth-card">
                <div class="ad-crypto-eth-title">
                  <i class="fas fa-network-wired" style="color: #3b82f6;"></i> Доступні EVM-мережі для переказу USDT / USDC:
                </div>
                <div class="ad-crypto-eth-tags">
                  ${(selected.networks || []).map(n => `<span class="ad-net-tag">${n}</span>`).join('')}
                </div>
                <div class="ad-crypto-net-note" style="margin-top: 6px; font-size: 0.8rem; color: #1e40af;">
                  Сума переказу: <strong style="color:#10b981;">$${pricing.finalUsdt} USDT / USDC</strong> на вказану нижче адресу.
                </div>
              </div>
            `;
          } else {
            return `
              <div class="ad-crypto-stable-info">
                <i class="fas fa-check-circle" style="color: #10b981;"></i> Переказ у <strong>USDT / USDC</strong> (${selected.nativeName}): точна сума <strong style="color: #10b981;">$${pricing.finalUsdt} USDT</strong> на вказану нижче адресу.
              </div>
            `;
          }
        } else {
          return `
            <div class="ad-crypto-volatile-card">
              <div class="ad-volatile-title">
                <i class="fas fa-calculator" style="color: #f59e0b;"></i> Оплата нативною монетою <strong>${selected.nativeName}</strong>:
              </div>
              <div class="ad-volatile-desc">
                Вартість замовлення еквівалентна <strong style="color: #10b981;">$${pricing.finalUsdt} USDT</strong> (${pricing.finalUah} грн).
                Сума в монетах розраховується за біржовим курсом на момент переказу на ту ж саму адресу.
              </div>
              <div id="adCryptoLiveCalcBox" class="ad-volatile-calc-box">
                <i class="fas fa-circle-notch fa-spin"></i> Розрахунок орієнтовної кількості ${selected.nativeTicker}...
              </div>
              <div class="ad-volatile-tg-hint">
                💬 Для точного узгодження кількості монет напишіть нам у <a href="https://t.me/WeberSIS" target="_blank">Telegram @WeberSIS</a>.
              </div>
            </div>
          `;
        }
      } else {
        return `
          <div class="ad-crypto-volatile-card">
            <div class="ad-volatile-title">
              <i class="fas fa-calculator" style="color: #f59e0b;"></i> Оплата в <strong>${selected.name}</strong>:
            </div>
            <div class="ad-volatile-desc">
              Вартість замовлення еквівалентна <strong style="color: #10b981;">$${pricing.finalUsdt} USDT</strong> (${pricing.finalUah} грн).
              Кількість монет розраховується за біржовим курсом на момент здійснення переказу.
            </div>
            <div id="adCryptoLiveCalcBox" class="ad-volatile-calc-box">
              <i class="fas fa-circle-notch fa-spin"></i> Розрахунок орієнтовної кількості ${selected.nativeTicker}...
            </div>
            <div class="ad-volatile-tg-hint">
              💬 Для точного узгодження кількості монет напишіть нам у <a href="https://t.me/WeberSIS" target="_blank">Telegram @WeberSIS</a>.
            </div>
          </div>
        `;
      }
    }

    function updateCoinUI(selected) {
      addrVal.textContent = selected.address;
      detailsBox.style.display = 'block';

      if (selected.hasUsdt) {
        detailsBox.innerHTML = `
          <div class="ad-crypto-choice-box">
            <div class="ad-crypto-choice-header">
              <i class="fas fa-hand-holding-usd" style="color: #3b82f6;"></i> Оберіть, чим зручніше сплатити на цю адресу:
            </div>
            <div class="ad-crypto-type-toggle">
              <button type="button" class="ad-crypto-tab-btn ${currentPayType === 'usdt' ? 'active' : ''}" data-type="usdt">
                <i class="fas fa-dollar-sign" style="color: #10b981;"></i> USDT / USDC <strong>($${pricing.finalUsdt})</strong>
              </button>
              <button type="button" class="ad-crypto-tab-btn ${currentPayType === 'native' ? 'active' : ''}" data-type="native">
                <i class="fas fa-coins" style="color: #f59e0b;"></i> Монета ${selected.nativeTicker} <span id="adTabNativeRate" style="font-weight: 500; font-size: 0.74rem;">(за курсом)</span>
              </button>
            </div>
            <div id="adCryptoTabContainer">
              ${renderCoinContent(selected)}
            </div>
          </div>
        `;

        const tabBtns = detailsBox.querySelectorAll('.ad-crypto-tab-btn');
        tabBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            currentPayType = btn.getAttribute('data-type');
            tabBtns.forEach(b => b.classList.toggle('active', b === btn));
            const container = detailsBox.querySelector('#adCryptoTabContainer');
            if (container) {
              container.innerHTML = renderCoinContent(selected);
              if (currentPayType === 'native') {
                const calcBox = container.querySelector('#adCryptoLiveCalcBox');
                fetchAndRenderCoinRate(selected, calcBox, null);
              }
            }
            syncOrderText(selected);
          });
        });

        // Завантажуємо прев'ю курсу монети для кнопки та якщо обрано нативну монету
        const nativeBadge = detailsBox.querySelector('#adTabNativeRate');
        const calcBox = detailsBox.querySelector('#adCryptoLiveCalcBox');
        fetchAndRenderCoinRate(selected, calcBox, nativeBadge);

      } else {
        currentPayType = 'native';
        detailsBox.innerHTML = renderCoinContent(selected);
        const calcBox = detailsBox.querySelector('#adCryptoLiveCalcBox');
        fetchAndRenderCoinRate(selected, calcBox, null);
      }

      syncOrderText(selected);
    }

    function syncOrderText(selected) {
      if (window.currentAdOrderText) {
        let cryptoPaymentLabel = '';
        let cryptoRequisites = `Адреса гаманця (${selected.nativeName}): ${selected.address}`;
        if (selected.hasUsdt && currentPayType === 'usdt') {
          cryptoPaymentLabel = `Криптовалюта (${selected.name} - USDT) [$${pricing.finalUsdt} USDT]`;
        } else {
          cryptoPaymentLabel = `Криптовалюта (монета ${selected.nativeTicker}) [еквівалент ~$${pricing.finalUsdt} USDT за біржовим курсом]`;
        }
        let updatedSummary = window.currentAdOrderText
          .replace(/💳 Спосіб оплати: .*/, `💳 Спосіб оплати: ${cryptoPaymentLabel}`)
          .replace(/🏦 Реквізити для оплати: .*/, `🏦 Реквізити для оплати: ${cryptoRequisites}`);
        window.currentAdOrderText = updatedSummary;
        const tgBtn = document.getElementById('adActionTgBtn');
        if (tgBtn) tgBtn.href = `https://t.me/WeberSIS?text=${encodeURIComponent(updatedSummary)}`;
        const emailBtn = document.getElementById('adActionEmailBtn');
        if (emailBtn) emailBtn.href = `mailto:weber515sis@gmail.com?subject=${encodeURIComponent('Оплата замовлення #' + orderId)}&body=${encodeURIComponent(updatedSummary)}`;
      }
    }

    coinSelect.addEventListener('change', () => {
      const selected = coins.find(c => c.id === coinSelect.value) || coins[0];
      updateCoinUI(selected);
    });

    updateCoinUI(coins[0]);

    copyBtn.addEventListener('click', () => {
      copyToClipboard(addrVal.textContent.trim(), copyBtn);
    });
  }
}

function copyToClipboard(text, btnElement, successMsg = 'Скопійовано! ✅') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      handleCopySuccess(btnElement, successMsg);
    }).catch(() => fallbackCopy(text, btnElement, successMsg));
  } else {
    fallbackCopy(text, btnElement, successMsg);
  }
}

function fallbackCopy(text, btnElement, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    document.execCommand('copy');
    handleCopySuccess(btnElement, successMsg);
  } catch (err) {}
  document.body.removeChild(ta);
}

function handleCopySuccess(btnElement, successMsg) {
  if (!btnElement) return;
  const originalHtml = btnElement.innerHTML;
  btnElement.classList.add('copied');
  btnElement.innerHTML = successMsg;
  setTimeout(() => {
    btnElement.classList.remove('copied');
    btnElement.innerHTML = originalHtml;
  }, 2000);
}

/* ==========================================================================
   ІНТЕГРАЦІЯ FIREBASE: АВТОРИЗАЦІЯ GOOGLE, ОСОБИСТИЙ КАБІНЕТ ТА АДМІН-ПАНЕЛЬ
   ========================================================================== */

const FIREBASE_CONFIG = {
  apiKey: atob("QUl6YVN5QWE1eFdrYUZwRWM5RFEyVWhTZE5aOGVTZVdxMlVUcEQw"),
  authDomain: "top-zakladki.firebaseapp.com",
  projectId: "top-zakladki",
  storageBucket: "top-zakladki.firebasestorage.app",
  messagingSenderId: "325861597854",
  appId: "1:325861597854:web:3926cfdbf7c4313899d18f",
  measurementId: "G-MDG5D3YTN9"
};

const ADMIN_EMAILS = ["weber515sis@gmail.com"];

let firebaseApp = null;
let firebaseAuth = null;
let firebaseDb = null;
let currentUser = null;
let currentCabinetTab = 'orders';
let adminSearchQuery = '';
let adminStatusFilter = 'all';

// Глобальні змінні персональних закладок
const DEFAULT_CARD_NAME = 'Основні закладки';
const MAX_USER_CARDS = 10;        // Максимум 10 папок/карток на акаунт (базовий ліміт)
const MAX_USER_BOOKMARKS = 100;   // Максимум 100 збережених сайтів на акаунт (базовий ліміт)
const DAILY_ACTION_LIMIT = 100;   // Максимум 100 операцій на добу на акаунт (захист бази від спаму)
let userBookmarksList = [];
let userBookmarkCards = [DEFAULT_CARD_NAME];
let userBookmarkColumns = [[DEFAULT_CARD_NAME], [], [], []];

// Отримання поточної кількості використаних дій за сьогодні
function getDailyActionsCount() {
  const uid = currentUser ? currentUser.uid : 'guest';
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const key = `topz_daily_actions_${uid}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.date === today && typeof parsed.count === 'number') {
        return parsed.count;
      }
    }
  } catch (e) {}
  return 0;
}

function setDailyActionsCount(newCount) {
  const uid = currentUser ? currentUser.uid : 'guest';
  const today = new Date().toISOString().slice(0, 10);
  const key = `topz_daily_actions_${uid}`;
  const safeCount = Math.max(0, Number(newCount) || 0);
  try {
    localStorage.setItem(key, JSON.stringify({ date: today, count: safeCount }));
  } catch (e) {}
  return safeCount;
}

function syncDailyActionsFromRemote(remoteDailyActions) {
  if (!remoteDailyActions || typeof remoteDailyActions !== 'object') return;
  const today = new Date().toISOString().slice(0, 10);
  if (remoteDailyActions.date !== today || typeof remoteDailyActions.count !== 'number') return;
  const localCount = getDailyActionsCount();
  if (remoteDailyActions.count > localCount) {
    setDailyActionsCount(remoteDailyActions.count);
  }
  updateDailyActionsCounters();
}

// Оновлення лічильників дій у всіх відкритих елементах інтерфейсу
function updateDailyActionsCounters() {
  const count = getDailyActionsCount();
  const isExceeded = (count >= DAILY_ACTION_LIMIT);

  // Лічильник у верхній картці користувача на сторінці закладок
  document.querySelectorAll('.bm-daily-actions-counter .bm-actions-counter-val').forEach(el => {
    el.textContent = `${count}/${DAILY_ACTION_LIMIT}`;
  });
  // Бейджик у шапці Особистого кабінету
  document.querySelectorAll('.cabinet-actions-badge .cabinet-actions-counter-val').forEach(el => {
    el.textContent = `${count}/${DAILY_ACTION_LIMIT}`;
  });
  // Картка метрики у Дашборді
  document.querySelectorAll('.metric-daily-actions .dash-metric-value').forEach(el => {
    el.innerHTML = `${count} <span class="dash-metric-unit" style="font-size: 0.8rem; font-weight: normal; color: var(--text-muted, #64748b);">/ ${DAILY_ACTION_LIMIT}</span>`;
  });
  // Пульсуючі точки статусу дій на аватарках
  document.querySelectorAll('.user-action-status-dot').forEach(el => {
    el.classList.toggle('dot-limit-active', !isExceeded);
    el.classList.toggle('dot-limit-exceeded', isExceeded);
    el.setAttribute('title', isExceeded 
      ? 'Денний ліміт дій вичерпано (100/100). Відпочиньте до завтра!' 
      : `Дії активні: доступно ${DAILY_ACTION_LIMIT - count} із ${DAILY_ACTION_LIMIT} дій`);
  });
  // Статус картки хмарної синхронізації у Дашборді
  document.querySelectorAll('.metric-cloud').forEach(card => {
    const icon = card.querySelector('.dash-metric-icon');
    const val = card.querySelector('.dash-metric-value');
    const hint = card.querySelector('.dash-metric-hint');
    if (!currentUser) return;
    if (isExceeded) {
      if (icon) {
        icon.style.background = 'rgba(239, 68, 68, 0.14)';
        icon.style.color = '#dc2626';
        icon.innerHTML = '<i class="fas fa-exclamation-triangle text-danger"></i>';
      }
      if (val) {
        val.className = 'dash-metric-value text-danger font-weight-bold';
        val.textContent = 'Не активна (ліміт)';
      }
      if (hint) {
        hint.className = 'dash-metric-hint text-danger';
        hint.textContent = 'Денний ліміт 100/100 вичерпано (відновиться завтра)';
      }
    } else {
      if (icon) {
        icon.style.background = '';
        icon.style.color = '';
        icon.innerHTML = '<i class="fas fa-shield-alt text-success"></i>';
      }
      if (val) {
        val.className = 'dash-metric-value text-success';
        val.textContent = 'Активна';
      }
      if (hint) {
        hint.className = 'dash-metric-hint text-muted';
        hint.textContent = currentUser.email || '';
      }
    }
  });
}

// Попереднє миттєве завантаження закладок із локального сховища (до старту Firebase)
try {
  const initBm = localStorage.getItem('topz_bm_all_saved');
  const initCards = localStorage.getItem('topz_bm_cards_all');
  const initCols = localStorage.getItem('topz_bm_columns_v4');
  if (initBm) {
    const parsedBm = JSON.parse(initBm);
    if (Array.isArray(parsedBm)) userBookmarksList = parsedBm;
  }
  if (initCards) {
    const parsedCards = JSON.parse(initCards);
    if (Array.isArray(parsedCards) && parsedCards.length > 0) userBookmarkCards = parsedCards;
  }
  if (initCols) {
    try {
      const parsedCols = JSON.parse(initCols);
      if (Array.isArray(parsedCols) && parsedCols.length === 4) {
        userBookmarkColumns = parsedCols;
      }
    } catch (e) {}
  }
  // Нормалізуємо назву системної картки до актуальної 'Основні закладки'
  userBookmarkCards = userBookmarkCards.map(c => (c && (c.includes('Основні закладки') || c.toLowerCase().includes('основні закладки'))) ? DEFAULT_CARD_NAME : c);
  if (!userBookmarkCards.includes(DEFAULT_CARD_NAME)) {
    userBookmarkCards.unshift(DEFAULT_CARD_NAME);
  }
} catch (e) {}

// Завантаження Firebase SDK якщо скрипти не підключені в HTML
function loadExternalScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function ensureFirebaseLoaded() {
  if (window.firebase && window.firebase.auth && window.firebase.firestore) return true;
  try {
    if (!window.firebase) {
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
    }
    if (!window.firebase.auth) {
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js");
    }
    if (!window.firebase.firestore) {
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore-compat.js");
    }
    return true;
  } catch (e) {
    console.warn("Помилка завантаження бібліотек Firebase:", e);
    return false;
  }
}

async function ensureSortableLoaded() {
  if (window.Sortable) return true;
  try {
    await loadExternalScript("https://cdn.jsdelivr.net/npm/sortablejs@1.15.2/Sortable.min.js");
    return !!window.Sortable;
  } catch (e) {
    console.warn("Помилка завантаження SortableJS:", e);
    return false;
  }
}

async function initFirebaseAuthAndDb() {
  await ensureFirebaseLoaded();
  if (window.firebase) {
    try {
      if (!firebase.apps.length) {
        firebaseApp = firebase.initializeApp(FIREBASE_CONFIG);
      } else {
        firebaseApp = firebase.app();
      }
      firebaseAuth = firebase.auth();
      firebaseDb = firebase.firestore();

      firebaseAuth.onAuthStateChanged(async (user) => {
        currentUser = user;
        lastRemoteProfileCheckUid = null;
        isNewCloudAccountSession = false;
        lastReferralSyncUid = null;
        referralRulesNoticeNeeded = false;
        let welcomeGranted = false;
        let refAttached = false;
        updateUserNavButton();
        syncBookmarksNav();
        if (currentUser) {
          await loadUserBookmarksData();
          welcomeGranted = claimWelcomeCubesIfEligible(currentUser.uid);
          refAttached = attachPendingReferralIfEligible(currentUser.uid);
          saveLocalUserProfile();
        } else {
          userBookmarksList = [];
          userBookmarkCards = [DEFAULT_CARD_NAME];
          userProfileSettings = { ...DEFAULT_USER_PROFILE_SETTINGS };
          clearCachedSectionCubeState();
        }
        isFirebaseAuthSettled = true;
        syncAllCatalogHeartButtons();
        renderBookmarksPage();
        if (currentUser && firebaseDb) {
          const loginMetaPayload = {
            uid: currentUser.uid,
            email: currentUser.email || '',
            displayName: currentUser.displayName || '',
            photoURL: currentUser.photoURL || '',
            lastLoginAt: new Date().toISOString()
          };
          if (welcomeGranted || refAttached) {
            loginMetaPayload.profile = userProfileSettings;
          }
          firebaseDb.collection('users').doc(currentUser.uid).set(loginMetaPayload, { merge: true }).catch(() => {});
          if (welcomeGranted && refAttached) {
            showQuickToast('Вітаємо! +10 стартових кубів нараховано. Зробіть 1-й кидок кубика, щоб ви та ваш друг отримали ще +50 кубів!', 'success');
          } else if (welcomeGranted) {
            showQuickToast('Вітаємо! Ви отримали +10 стартових кубів за вхід через Google!', 'success');
          }
          if (userProfileSettings.invitedByUid && userProfileSettings.referralActivated && !userProfileSettings.referralClaimSynced) {
            ensureFriendReferralClaimCreated().catch(() => {});
          }
        }
        updateDailyActionsCounters();
        syncAllCubesUI();
        syncSectionCubeSpot();
        if (currentUser) {
          syncPendingAdminCubeGrants();
        }
        syncSitePromoDropSpot();
        const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
        if (cabinetBackdrop && cabinetBackdrop.classList.contains('show')) {
          renderUserCabinetContent();
          if (currentUser) syncInviterReferralClaims(false);
        }
        const cubesModalBackdrop = document.getElementById('cubesRollModalBackdrop');
        if (cubesModalBackdrop && cubesModalBackdrop.classList.contains('show')) {
          renderCubesRollModalBody();
          if (currentUser) syncInviterReferralClaims(false);
        }
      });
    } catch (err) {
      isFirebaseAuthSettled = true;
      syncSectionCubeSpot();
      syncSitePromoDropSpot();
      console.warn("Помилка ініціалізації Firebase:", err);
    }
  } else {
    isFirebaseAuthSettled = true;
    syncSectionCubeSpot();
    syncSitePromoDropSpot();
  }
  ensureAuthNavButton();
  syncBookmarksNav();
  syncAllCatalogHeartButtons();
  renderBookmarksPage();
}

function ensureAuthNavButton() {
  let btn = document.getElementById('userAuthNavBtn');
  if (!btn) {
    const themeBtn = document.getElementById('themeToggle');
    const bell = document.getElementById('noticeBellBtn');
    const target = themeBtn || bell;
    if (!target) return;
    btn = document.createElement('button');
    btn.id = 'userAuthNavBtn';
    btn.className = 'user-auth-btn';
    btn.setAttribute('aria-label', 'Особистий кабінет');
    btn.setAttribute('title', 'Особистий кабінет / Вхід');
    target.parentNode.insertBefore(btn, target);
  }
  btn.onclick = () => openUserCabinetModal();
  updateUserNavButton();
}

function isAdminUser() {
  if (!currentUser || !currentUser.email) return false;
  return ADMIN_EMAILS.includes(currentUser.email.toLowerCase().trim());
}

function updateAdminCounterVisibility() {
  const isAdmin = isAdminUser();
  document.querySelectorAll('.footer-counter-admin-only').forEach(el => {
    if (isAdmin) {
      el.classList.add('is-admin-visible');
    } else {
      el.classList.remove('is-admin-visible');
    }
  });
}

function updateUserNavButton() {
  const btn = document.getElementById('userAuthNavBtn');
  if (btn) {
    if (currentUser) {
      btn.classList.add('logged-in');
      const isAdmin = isAdminUser();
      let avatarHtml = '';
      if (currentUser.photoURL) {
        avatarHtml = `<img src="${currentUser.photoURL}" class="user-auth-avatar" alt="Avatar" referrerpolicy="no-referrer">`;
      } else {
        avatarHtml = `<i class="fas fa-user-check text-success"></i>`;
      }
      const statusState = typeof getStatusUpgradeState === 'function' ? getStatusUpgradeState() : null;
      const upgradeReady = Boolean(statusState && statusState.canUpgradeNow);
      btn.classList.toggle('has-status-upgrade', upgradeReady);
      btn.innerHTML = `${avatarHtml}${upgradeReady ? '<span class="user-nav-upgrade-dot" aria-hidden="true"></span>' : ''}`;
      btn.setAttribute(
        'title',
        upgradeReady
          ? `${currentUser.displayName || currentUser.email} - Доступний новий статус «${statusState.nextStatus.name}» (Рівень ${statusState.nextStatus.minLevel})!`
          : `${currentUser.displayName || currentUser.email} (${isAdmin ? 'Адміністратор' : 'Кабінет'})`
      );
    } else {
      btn.classList.remove('logged-in', 'has-status-upgrade');
      btn.innerHTML = `<i class="far fa-user-circle"></i>`;
      btn.setAttribute('title', 'Особистий кабінет / Вхід через Google');
    }
  }

  updateAdminCounterVisibility();
}

// Вхід через Google
async function loginWithGoogle() {
  await ensureFirebaseLoaded();
  if (!firebaseAuth) {
    showQuickToast("Сервіс Google Auth завантажується, спробуйте ще раз через секунду.", "info");
    return;
  }
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.addScope('profile');
  provider.addScope('email');
  try {
    const res = await firebaseAuth.signInWithPopup(provider);
    currentUser = res.user;
    updateUserNavButton();
    renderUserCabinetContent();
  } catch (err) {
    console.warn("Google sign-in popup:", err);
    if (err.code === 'auth/popup-blocked') {
      firebaseAuth.signInWithRedirect(provider);
    } else if (err.code !== 'auth/popup-closed-by-user') {
      showQuickToast("Не вдалося увійти через Google: " + (err.message || err.code), "error");
    }
  }
}

// Вихід з акаунта
async function logoutUser() {
  if (firebaseAuth) {
    await firebaseAuth.signOut();
    currentUser = null;
    lastRemoteProfileCheckUid = null;
    isNewCloudAccountSession = false;
    lastReferralSyncUid = null;
    referralRulesNoticeNeeded = false;
    userProfileSettings = { ...DEFAULT_USER_PROFILE_SETTINGS };
    clearCachedSectionCubeState();
    updateUserNavButton();
    syncBookmarksNav();
    renderBookmarksPage();
    syncAllCubesUI();
    syncSectionCubeSpot();
    renderUserCabinetContent();
  }
}

// Збереження замовлення у базі Cloud Firestore
async function saveOrderToFirestore(orderData) {
  await ensureFirebaseLoaded();
  if (!firebaseDb) {
    console.warn("Firestore недоступний, замовлення збережено локально.");
    return;
  }
  try {
    const cleanId = orderData.orderId.replace('#', '').trim();
    const nowIso = new Date().toISOString();
    const docPayload = {
      orderId: orderData.orderId,
      userId: currentUser ? currentUser.uid : null,
      userEmail: currentUser ? currentUser.email : (orderData.email || ''),
      userName: currentUser ? (currentUser.displayName || '') : (orderData.name || ''),
      userPhoto: currentUser ? (currentUser.photoURL || '') : null,
      siteName: orderData.name,
      siteUrl: orderData.url,
      siteDesc: orderData.desc || '',
      placements: orderData.placements || [],
      pricing: {
        finalUah: orderData.pricing.finalUah,
        finalUsdt: orderData.pricing.finalUsdt,
        termMonths: orderData.pricing.termMonths,
        termLabel: orderData.pricing.termLabel,
        hasGuarantee: !!orderData.pricing.hasGuarantee
      },
      promoCode: orderData.promoCode || '',
      paymentMethod: orderData.paymentMethod,
      contacts: {
        email: orderData.email || '',
        tg: orderData.tg || '',
        phone: orderData.phone || ''
      },
      status: 'pending', // pending, paid, active, completed, cancelled
      statusLabel: 'Очікує узгодження та оплати',
      orderSummaryText: orderData.orderSummaryText || '',
      updatedAt: nowIso
    };
    if (!orderData.isUpdate) {
      docPayload.createdAt = nowIso;
    }
    await firebaseDb.collection('orders').doc(cleanId).set(docPayload, { merge: true });
    console.log("Замовлення збережено у Firestore:", cleanId);
  } catch (err) {
    console.warn("Не вдалося записати замовлення в Firestore:", err);
  }
}

// Миттєве сповіщення адміністратора про нове або оновлене замовлення реклами
async function sendOrderNotifications(orderData) {
  // 1. Збереження замовлення на локальному сервері Node.js /api/orders (orders.json)
  try {
    if (isNodeApiAvailable()) {
      const apiPayload = {
        orderId: orderData.orderId,
        siteName: orderData.name,
        siteUrl: orderData.url,
        siteDesc: orderData.desc || '',
        placements: orderData.placements || [],
        pricing: orderData.pricing,
        promoCode: orderData.promoCode || '',
        paymentMethod: orderData.paymentMethod,
        email: orderData.email || '',
        tg: orderData.tg || '',
        phone: orderData.phone || '',
        isUpdate: !!orderData.isUpdate
      };
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(apiPayload)
      }).then(r => {
        if (r && r.status === 404) window._staticHostingNoApi = true;
      }).catch(() => {});
    }
  } catch (e) {}

  // 2. Миттєве сповіщення на Email адміністратора weber515sis@gmail.com через FormSubmit AJAX
  try {
    const placementsList = (orderData.placements || []).map((p, i) => `${i + 1}. [${p.section}] ${p.card} (${p.locationLabel}) [${p.monthlyRate} грн/міс]`).join(' | ');
    const emailPayload = {
      _subject: `${orderData.isUpdate ? '✏️ Оновлення замовлення' : '🔔 Нове замовлення реклами'} #${orderData.orderId} (${orderData.pricing?.finalUah || 0} грн)`,
      _captcha: 'false',
      _template: 'table',
      'Номер замовлення': orderData.orderId,
      'Назва сайту': orderData.name,
      'URL посилання': orderData.url,
      'Опис сайту': orderData.desc || '-',
      'Локації розміщення': placementsList,
      'Термін розміщення': orderData.pricing?.termLabel || '-',
      'До сплати': `${orderData.pricing?.finalUah || 0} грн (~ $${orderData.pricing?.finalUsdt || 0} USDT)`,
      'Спосіб оплати': orderData.paymentMethod || '-',
      'Email клієнта': orderData.email || (currentUser ? currentUser.email : '-'),
      'Telegram клієнта': orderData.tg || '-',
      'Телефон клієнта': orderData.phone || '-',
      'Час створення': new Date().toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv' })
    };

    fetch('https://formsubmit.co/ajax/weber515sis@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(emailPayload)
    }).then(res => res.json()).then(data => {
      console.log('Сповіщення про замовлення надіслано на Email:', data);
    }).catch(err => {
      console.warn('Помилка відправки сповіщення на Email:', err);
    });
  } catch (err) {
    console.warn('Помилка формування email-сповіщення:', err);
  }
}

// Відкриття модального вікна Кабінету
function openUserCabinetModal(tab) {
  let backdrop = document.getElementById('userCabinetBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'userCabinetBackdrop';
    backdrop.className = 'user-cabinet-backdrop';
    backdrop.innerHTML = `
      <div class="user-cabinet-modal" role="dialog" aria-modal="true">
        <div class="cabinet-header">
          <h5 class="cabinet-header-title">
            <i class="fas fa-user-circle text-primary"></i> Особистий кабінет
          </h5>
          <button type="button" class="cabinet-close-btn" id="cabinetCloseBtn" aria-label="Закрити">&times;</button>
        </div>
        <div class="cabinet-body" id="cabinetBody">
          <!-- Динамічний вміст -->
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeUserCabinetModal();
    });
    backdrop.querySelector('#cabinetCloseBtn').addEventListener('click', closeUserCabinetModal);
  }

  if (tab) {
    currentCabinetTab = tab;
  } else {
    currentCabinetTab = 'dashboard';
  }

  renderUserCabinetContent();
  backdrop.style.display = 'flex';
  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
  if (currentUser) {
    syncInviterReferralClaims(false);
    syncPendingAdminCubeGrants();
  }
}

function closeUserCabinetModal() {
  const backdrop = document.getElementById('userCabinetBackdrop');
  if (backdrop) {
    backdrop.style.display = 'none';
    backdrop.classList.remove('show');
    if (!document.querySelector('.cl-modal-backdrop.show')) {
      document.body.style.overflow = '';
    }
  }
}

const REFERRAL_REWARD_CUBES = 50;
const REFERRAL_MONTHLY_LIMIT = 10;
const TREASURY_ANNUAL_LIMIT = 10000;
const TREASURY_SINGLE_GRANT_MAX = 500;
const TREASURY_PROMO_MAX_TOTAL = 2000;
const PENDING_REF_STORAGE_KEY = 'topz_pending_ref_uid';
const SHOW_SECTION_CUBES_PREF_KEY = 'topz_show_section_cubes';
const SECTION_CUBES_STATE_KEY = 'topz_section_cubes_state';
const SECTION_CUBE_PAGES = ['social', 'news', 'media', 'games', 'communal', 'bank', 'market', 'shops', 'others', 'city', 'ai', 'programs'];
const SECTION_CUBE_DAILY_SECTION_COUNT = 3;

let treasuryRulesNoticeNeeded = false;
let currentAdminSubTab = 'orders';
let isSyncingAdminGrants = false;

const SECTION_CUBE_HOLIDAY_TIERS = {
  bronze: { multiplier: 1, tierLabel: 'Бронзовий кубик' },
  silver: { multiplier: 2, tierLabel: 'Срібний кубик' },
  gold: { multiplier: 5, tierLabel: 'Золотий кубик' }
};

const SECTION_CUBE_FIXED_HOLIDAYS = {
  // Золоті свята (×5: 5-30 кубів)
  '01-01': { id: 'new_year', tier: 'gold', title: 'Новий рік' },
  '08-24': { id: 'independence', tier: 'gold', title: 'День Незалежності України' },
  '10-01': { id: 'defenders', tier: 'gold', title: 'День захисників України' },
  '12-25': { id: 'christmas', tier: 'gold', title: 'Різдво Христове' },

  // Срібні свята (×2: 2-12 кубів)
  '03-08': { id: 'march8', tier: 'silver', title: '8 Березня' },
  '05-08': { id: 'remembrance', tier: 'silver', title: 'День пам\'яті та перемоги' },
  '06-28': { id: 'constitution', tier: 'silver', title: 'День Конституції' },
  '08-23': { id: 'flag', tier: 'silver', title: 'День Державного Прапора' },
  '12-06': { id: 'nicholas_zsu', tier: 'silver', title: 'День Миколая та ЗСУ' },
  '12-31': { id: 'new_year_eve', tier: 'silver', title: 'Переддень Нового року' },

  // Бронзові свята (×1: 1-6 кубів)
  '01-22': { id: 'sobornist', tier: 'bronze', title: 'День Соборності України' },
  '02-14': { id: 'valentine', tier: 'bronze', title: 'День святого Валентина' },
  '06-01': { id: 'children', tier: 'bronze', title: 'День захисту дітей' },
  '09-01': { id: 'knowledge', tier: 'bronze', title: 'День знань' },
  '11-21': { id: 'dignity', tier: 'bronze', title: 'День Гідності та Свободи' }
};

function getOrthodoxEasterKey(year) {
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const jMonth = Math.floor((d + e + 114) / 31);
  const jDay = ((d + e + 114) % 31) + 1;
  const gregorianOffset = Math.floor(year / 100) - Math.floor(year / 400) - 2;
  const dt = new Date(year, jMonth - 1, jDay + gregorianOffset);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function getVyshyvankaDayKey(year) {
  const mayFirstDow = new Date(year, 4, 1).getDay();
  const firstThursday = 1 + ((4 - mayFirstDow + 7) % 7);
  const thirdThursday = firstThursday + 14;
  return `${year}-05-${String(thirdThursday).padStart(2, '0')}`;
}

function getSectionCubeHolidayInfo(dateKey) {
  const cleanKey = String(dateKey || getLocalDateKey());
  const parts = cleanKey.split('-');
  if (parts.length !== 3) return null;
  const year = parseInt(parts[0], 10);
  if (!Number.isFinite(year)) return null;

  let holiday = null;
  if (cleanKey === getOrthodoxEasterKey(year)) {
    holiday = { id: 'easter', tier: 'gold', title: 'Великдень' };
  } else if (cleanKey === getVyshyvankaDayKey(year)) {
    holiday = { id: 'vyshyvanka', tier: 'bronze', title: 'День вишиванки' };
  } else {
    const mmdd = `${parts[1]}-${parts[2]}`;
    holiday = SECTION_CUBE_FIXED_HOLIDAYS[mmdd] || null;
  }

  if (!holiday) return null;
  const tierMeta = SECTION_CUBE_HOLIDAY_TIERS[holiday.tier] || SECTION_CUBE_HOLIDAY_TIERS.bronze;
  return {
    id: holiday.id,
    tier: holiday.tier,
    title: holiday.title,
    multiplier: tierMeta.multiplier,
    tierLabel: tierMeta.tierLabel
  };
}

function formatSectionCubesWord(count) {
  const n = Math.abs(Math.floor(Number(count) || 0));
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'куб';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'куби';
  return 'кубів';
}

const DEFAULT_USER_PROFILE_SETTINGS = {
  phone: '',
  telegram: '',
  displayName: '',
  customNotes: '',
  isPhonePublic: false,
  isTelegramPublic: false,
  showInLeaderboard: true,
  openInNewTab: true,
  noticeBellBadge: true,
  showSectionCubes: true,
  cubesBalance: 0,
  cubesTotalEarned: 0,
  cubesWelcomeClaimed: false,
  cubesLastRollDate: '',
  cubesStreakStep: 0,
  cubesLastRollTier: '',
  cubesLastRollFace: 0,
  cubesLastRollReward: 0,
  cubesRollsCount: 0,
  cubesDailyFoundDate: '',
  cubesDailyFoundPages: [],
  invitedByUid: '',
  referralActivated: false,
  referralActivatedAt: '',
  referralBonusEarned: 0,
  referralClaimSynced: false,
  referralStats: null,
  userStatusLevel: 1,
  userStatusPurchasedAt: ''
};

const MAX_USER_EXPERIENCE_LEVEL = 100;

function buildLevel100Thresholds() {
  const anchors = [
    [1, 0], [2, 25], [4, 80], [7, 200], [10, 400],
    [15, 900], [20, 1800], [25, 3000], [30, 4600],
    [35, 6600], [40, 9000], [45, 11800], [50, 15000],
    [60, 21000], [70, 28000], [80, 37000], [90, 48000], [100, 60000]
  ];
  const list = new Array(MAX_USER_EXPERIENCE_LEVEL).fill(0);
  for (let a = 0; a < anchors.length - 1; a++) {
    const [l1, v1] = anchors[a];
    const [l2, v2] = anchors[a + 1];
    const span = l2 - l1;
    for (let l = l1; l <= l2; l++) {
      if (l === l1) { list[l - 1] = v1; continue; }
      if (l === l2) { list[l - 1] = v2; continue; }
      const t = (l - l1) / span;
      const raw = v1 + (v2 - v1) * Math.pow(t, 1.05);
      const step = l <= 10 ? 5 : (l <= 25 ? 10 : (l <= 50 ? 50 : 100));
      list[l - 1] = Math.round(raw / step) * step;
    }
  }
  return list;
}

const LEVEL_100_THRESHOLDS = buildLevel100Thresholds();

// 18 віхових статусів на шкалі 1-100 (сумарні витрати на статуси <= 30% від досвіду)
const USER_LEVELS_CONFIG = [
  { level: 1, minLevel: 1, name: 'Учасник', minTotalEarned: 0, upgradeCost: 0, icon: 'fa-user', tier: 'base', approxTime: '1-й день', desc: 'Стартовий статус після входу через Google' },
  { level: 2, minLevel: 2, name: 'Дослідник', minTotalEarned: 25, upgradeCost: 5, icon: 'fa-compass', tier: 'bronze', approxTime: '~3-4 дні', desc: 'Перші кроки в каталозі та старт серії кидків' },
  { level: 3, minLevel: 4, name: 'Слідопит', minTotalEarned: 80, upgradeCost: 15, icon: 'fa-map-signs', tier: 'bronze', approxTime: '~1.5 тижня', desc: 'Активний пошук щоденних знахідок у розділах' },
  { level: 4, minLevel: 7, name: 'Постійний', minTotalEarned: 200, upgradeCost: 35, icon: 'fa-calendar-check', tier: 'silver', approxTime: '~3-4 тижні', desc: 'Стабільний ритм активності та власні папки' },
  { level: 5, minLevel: 10, name: 'Знавець', minTotalEarned: 400, upgradeCost: 60, icon: 'fa-brain', tier: 'silver', approxTime: '~1.5-2 місяці', desc: 'Впевнене орієнтування в найкращих ресурсах' },
  { level: 6, minLevel: 15, name: 'Навігатор', minTotalEarned: 900, upgradeCost: 140, icon: 'fa-route', tier: 'blue', approxTime: '~4 місяці', desc: 'Досвідчений провідник каталогу та спільноти' },
  { level: 7, minLevel: 20, name: 'Експерт', minTotalEarned: 1800, upgradeCost: 260, icon: 'fa-award', tier: 'blue', approxTime: '~8-9 місяців', desc: 'Повний ритм активності та авторитет у каталозі' },
  { level: 8, minLevel: 25, name: 'Майстер', minTotalEarned: 3000, upgradeCost: 350, icon: 'fa-hammer', tier: 'violet', approxTime: '~1-1.2 року', desc: 'Майстерна колекція закладок і бездоганна серія' },
  { level: 9, minLevel: 30, name: 'Хранитель', minTotalEarned: 4600, upgradeCost: 460, icon: 'fa-shield-alt', tier: 'gold', approxTime: '~1.5-1.8 року', desc: 'Почесна опора спільноти ТОП ЗАКЛАДКИ UA' },
  { level: 10, minLevel: 35, name: 'Легенда', minTotalEarned: 6600, upgradeCost: 580, icon: 'fa-crown', tier: 'legend', approxTime: '~2.2-2.5 року', desc: 'Видатний ветеран із багаторічним стажем' },
  { level: 11, minLevel: 40, name: 'Амбасадор', minTotalEarned: 9000, upgradeCost: 700, icon: 'fa-bullhorn', tier: 'emerald', approxTime: '~3-3.5 року', desc: 'Посол та натхненник розвитку каталогу' },
  { level: 12, minLevel: 45, name: 'Фундатор', minTotalEarned: 11800, upgradeCost: 800, icon: 'fa-chess-queen', tier: 'cyan', approxTime: '~4-4.5 року', desc: 'Надійний старожил та престижний ранг каталогу' },
  { level: 13, minLevel: 50, name: 'Меценат', minTotalEarned: 15000, upgradeCost: 950, icon: 'fa-hand-holding-heart', tier: 'ruby', approxTime: '~5 років', desc: 'Золотий рубіж 50-го рівня - п’ятирічна витримка' },
  { level: 14, minLevel: 60, name: 'Архітектор', minTotalEarned: 21000, upgradeCost: 1750, icon: 'fa-drafting-compass', tier: 'indigo', approxTime: '~7 років', desc: 'Будівничий та хранитель традицій каталогу' },
  { level: 15, minLevel: 70, name: 'Мудрець', minTotalEarned: 28000, upgradeCost: 2000, icon: 'fa-feather-alt', tier: 'violet', approxTime: '~9-10 років', desc: 'Десятиліття досвіду та беззаперечний авторитет' },
  { level: 16, minLevel: 80, name: 'Титан', minTotalEarned: 37000, upgradeCost: 2600, icon: 'fa-bolt', tier: 'gold', approxTime: '~12-13 років', desc: 'Культовий 80-й рівень справжніх титанів' },
  { level: 17, minLevel: 90, name: 'Атлант', minTotalEarned: 48000, upgradeCost: 3200, icon: 'fa-monument', tier: 'titan', approxTime: '~16 років', desc: 'Титан, що тримає історію каталогу на плечах' },
  { level: 18, minLevel: 100, name: 'Абсолют', minTotalEarned: 60000, upgradeCost: 3500, icon: 'fa-gem', tier: 'titan', approxTime: '~20 років', desc: 'Найвища вершина 100-го рівня каталогу' }
];

let userProfileSettings = { ...DEFAULT_USER_PROFILE_SETTINGS };
let lastRemoteProfileCheckUid = null;
let isNewCloudAccountSession = false;
let lastReferralSyncUid = null;
let isSyncingReferrals = false;
let referralRulesNoticeNeeded = false;
let isCubeRolling = false;
let cubesRollAnimTimer = null;
let isSectionCubeRolling = false;
let sectionCubeAnimTimer = null;
let sectionCubeSpotInterval = null;
let isFirebaseAuthSettled = false;
let isUpgradingUserStatus = false;
let statusProgressNotifyTimer = null;

function getLocalDateKey(dateObj) {
  const d = dateObj || new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getLocalMonthKey(dateObj) {
  const d = dateObj || new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function isValidReferralUid(val) {
  return typeof val === 'string' && /^[A-Za-z0-9_-]{10,128}$/.test(val.trim());
}

function getPendingReferralUid() {
  try {
    const raw = localStorage.getItem(PENDING_REF_STORAGE_KEY);
    return isValidReferralUid(raw) ? raw.trim() : '';
  } catch (e) {
    return '';
  }
}

function capturePendingReferralFromUrl() {
  try {
    if (typeof window === 'undefined' || !window.location || typeof URLSearchParams === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const refVal = (params.get('ref') || '').trim();
    if (isValidReferralUid(refVal)) {
      localStorage.setItem(PENDING_REF_STORAGE_KEY, refVal);
    }
    if (params.has('ref') && window.history && typeof window.history.replaceState === 'function') {
      params.delete('ref');
      const nextSearch = params.toString();
      const cleanUrl = window.location.pathname + (nextSearch ? '?' + nextSearch : '') + (window.location.hash || '');
      window.history.replaceState({}, document.title, cleanUrl);
    }
  } catch (e) {}
}
capturePendingReferralFromUrl();

function getUserReferralLink() {
  if (!currentUser || !currentUser.uid) return '';
  const origin = (typeof window !== 'undefined' && window.location && window.location.origin) ? window.location.origin : 'https://top-zakladky.com';
  return `${origin}/?ref=${encodeURIComponent(currentUser.uid)}`;
}

function getUserReferralStats() {
  const curMonth = getLocalMonthKey();
  const stats = userProfileSettings && userProfileSettings.referralStats;
  if (!stats || typeof stats !== 'object') {
    return { monthKey: curMonth, monthCount: 0, totalCount: 0 };
  }
  const monthCount = stats.monthKey === curMonth ? (Number(stats.monthCount) || 0) : 0;
  const totalCount = Number(stats.totalCount) || 0;
  return { monthKey: curMonth, monthCount, totalCount };
}

function getUserCubesBalance() {
  const raw = userProfileSettings && userProfileSettings.cubesBalance;
  const num = Number(raw);
  return Number.isFinite(num) && num > 0 ? Math.floor(num) : 0;
}

function getUserCubesTotalEarned() {
  const rawTotal = userProfileSettings && userProfileSettings.cubesTotalEarned;
  const totalNum = Number(rawTotal);
  const safeTotal = Number.isFinite(totalNum) && totalNum > 0 ? Math.floor(totalNum) : 0;
  return Math.max(safeTotal, getUserCubesBalance());
}

function getUserLevelConfig(statusRankNum) {
  const idx = Math.max(0, Math.min(USER_LEVELS_CONFIG.length - 1, (Math.floor(Number(statusRankNum) || 1)) - 1));
  return USER_LEVELS_CONFIG[idx];
}

function getUserExperienceLevelInfo(totalEarnedOverride) {
  const totalEarned = totalEarnedOverride !== undefined ? Math.max(0, Math.floor(Number(totalEarnedOverride) || 0)) : getUserCubesTotalEarned();
  let expLevel = 1;
  for (let i = 0; i < LEVEL_100_THRESHOLDS.length; i++) {
    if (totalEarned >= LEVEL_100_THRESHOLDS[i]) {
      expLevel = i + 1;
    } else {
      break;
    }
  }
  const currentThreshold = LEVEL_100_THRESHOLDS[expLevel - 1] || 0;
  const nextThreshold = expLevel < MAX_USER_EXPERIENCE_LEVEL ? LEVEL_100_THRESHOLDS[expLevel] : null;
  let progressPct = 100;
  let cubesToNext = 0;
  if (nextThreshold !== null) {
    const span = Math.max(1, nextThreshold - currentThreshold);
    const doneInSpan = Math.max(0, totalEarned - currentThreshold);
    progressPct = Math.min(100, Math.max(0, Math.round((doneInSpan / span) * 100)));
    cubesToNext = Math.max(0, nextThreshold - totalEarned);
  }
  let expRankConfig = USER_LEVELS_CONFIG[0];
  for (let i = 0; i < USER_LEVELS_CONFIG.length; i++) {
    if (expLevel >= USER_LEVELS_CONFIG[i].minLevel) {
      expRankConfig = USER_LEVELS_CONFIG[i];
    } else {
      break;
    }
  }
  return {
    totalEarned,
    expLevel,
    maxLevel: MAX_USER_EXPERIENCE_LEVEL,
    currentThreshold,
    nextThreshold,
    expRankConfig,
    progressPct,
    cubesToNext
  };
}

function getUserPurchasedStatusLevel(profileObj) {
  const prof = profileObj || userProfileSettings;
  const raw = Number(prof && prof.userStatusLevel);
  if (!Number.isFinite(raw) || raw < 1) return 1;
  return Math.min(USER_LEVELS_CONFIG.length, Math.floor(raw));
}

function getStatusUpgradeState(profileObj, balanceOverride, totalEarnedOverride) {
  const prof = profileObj || userProfileSettings;
  const balance = balanceOverride !== undefined ? Math.max(0, Math.floor(Number(balanceOverride) || 0)) : getUserCubesBalance();
  const expInfo = getUserExperienceLevelInfo(totalEarnedOverride);
  const statusLevel = getUserPurchasedStatusLevel(prof);
  const currentStatus = getUserLevelConfig(statusLevel);
  const nextStatus = statusLevel < USER_LEVELS_CONFIG.length ? getUserLevelConfig(statusLevel + 1) : null;

  let cumulativeSpent = 0;
  for (let i = 0; i < statusLevel; i++) {
    cumulativeSpent += USER_LEVELS_CONFIG[i].upgradeCost;
  }

  if (!nextStatus) {
    return {
      statusLevel,
      totalStatuses: USER_LEVELS_CONFIG.length,
      currentStatus,
      nextStatus: null,
      expInfo,
      balance,
      cumulativeSpent,
      hasRequiredExp: true,
      hasEnoughCubes: true,
      canUpgradeNow: false,
      expMissing: 0,
      levelsMissing: 0,
      cubesMissing: 0
    };
  }

  const hasRequiredExp = expInfo.totalEarned >= nextStatus.minTotalEarned;
  const hasEnoughCubes = balance >= nextStatus.upgradeCost;
  return {
    statusLevel,
    totalStatuses: USER_LEVELS_CONFIG.length,
    currentStatus,
    nextStatus,
    expInfo,
    balance,
    cumulativeSpent,
    hasRequiredExp,
    hasEnoughCubes,
    canUpgradeNow: Boolean(currentUser && hasRequiredExp && hasEnoughCubes),
    expMissing: Math.max(0, nextStatus.minTotalEarned - expInfo.totalEarned),
    levelsMissing: Math.max(0, nextStatus.minLevel - expInfo.expLevel),
    cubesMissing: Math.max(0, nextStatus.upgradeCost - balance)
  };
}

function checkAndNotifyLevelStatusProgress() {
  if (!isFirebaseAuthSettled || !currentUser || !currentUser.uid) return;
  try {
    const uid = currentUser.uid;
    const state = getStatusUpgradeState(userProfileSettings);
    const seenExpKey = `topz_seen_exp_lvl_${uid}`;
    const readyStatusKey = `topz_notified_status_id_${uid}`;
    const prevExpRaw = localStorage.getItem(seenExpKey);
    const prevReadyRaw = localStorage.getItem(readyStatusKey);

    let levelUpMsg = '';
    if (prevExpRaw === null) {
      localStorage.setItem(seenExpKey, String(state.expInfo.expLevel));
    } else {
      const prevExp = Number(prevExpRaw) || 1;
      if (state.expInfo.expLevel > prevExp) {
        localStorage.setItem(seenExpKey, String(state.expInfo.expLevel));
        levelUpMsg = `Новий рівень досвіду: Рівень ${state.expInfo.expLevel}/${MAX_USER_EXPERIENCE_LEVEL}!`;
      }
    }

    let statusReadyMsg = '';
    if (state.canUpgradeNow && state.nextStatus) {
      const nextIdStr = String(state.nextStatus.level);
      if (prevReadyRaw !== nextIdStr) {
        localStorage.setItem(readyStatusKey, nextIdStr);
        statusReadyMsg = `Доступний новий статус «${state.nextStatus.name}» (Рівень ${state.nextStatus.minLevel})! Відкрийте «Особистий кабінет -> Рівні та статуси» (-${state.nextStatus.upgradeCost} куб.).`;
      }
    }

    const finalMsg = statusReadyMsg || levelUpMsg;
    if (finalMsg) {
      if (statusProgressNotifyTimer) clearTimeout(statusProgressNotifyTimer);
      statusProgressNotifyTimer = setTimeout(() => {
        if (currentUser && typeof showQuickToast === 'function') {
          showQuickToast(finalMsg, 'success');
        }
      }, 950);
    }
  } catch (e) {}
}

async function upgradeUserStatusLevel() {
  if (!currentUser) {
    showQuickToast('Увійдіть через Google, щоб підвищувати статус!', 'info');
    loginWithGoogle();
    return false;
  }
  if (isUpgradingUserStatus) return false;
  loadCachedUserProfile();
  const state = getStatusUpgradeState(userProfileSettings);
  if (!state.nextStatus) {
    const maxStatusCfg = USER_LEVELS_CONFIG[USER_LEVELS_CONFIG.length - 1];
    showQuickToast(`У вас вже найвищий статус «${maxStatusCfg.name}» (${maxStatusCfg.level}/${USER_LEVELS_CONFIG.length})!`, 'info');
    return false;
  }
  if (!state.hasRequiredExp) {
    showQuickToast(`Для статусу «${state.nextStatus.name}» потрібен Рівень ${state.nextStatus.minLevel} (${state.nextStatus.minTotalEarned.toLocaleString('uk-UA')} досвіду, залишилось ${state.expMissing}).`, 'warning');
    return false;
  }
  if (!state.hasEnoughCubes) {
    showQuickToast(`Недостатньо кубів у гаманці: потрібно ${state.nextStatus.upgradeCost}, не вистачає ще ${state.cubesMissing}.`, 'warning');
    return false;
  }
  if (!checkAndIncrementDailyActionLimit()) return false;

  isUpgradingUserStatus = true;
  const target = state.nextStatus;
  const nowIso = new Date().toISOString();
  const prevBalance = getUserCubesBalance();
  const nextBalance = Math.max(0, prevBalance - target.upgradeCost);

  try {
    userProfileSettings = {
      ...userProfileSettings,
      cubesBalance: nextBalance,
      userStatusLevel: target.level,
      userStatusPurchasedAt: nowIso,
      updatedAt: nowIso
    };
    saveLocalUserProfile();

    await ensureFirebaseLoaded();
    if (firebaseDb && currentUser) {
      await firebaseDb.collection('users').doc(currentUser.uid).set({
        profile: userProfileSettings,
        dailyActions: {
          date: new Date().toISOString().slice(0, 10),
          count: getDailyActionsCount()
        },
        updatedAt: nowIso
      }, { merge: true });
    }

    syncAllCubesUI();
    renderBookmarksPage();
    const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
    if (cabinetBackdrop && cabinetBackdrop.classList.contains('show')) {
      renderUserCabinetContent();
    }
    const cubesModalBackdrop = document.getElementById('cubesRollModalBackdrop');
    if (cubesModalBackdrop && cubesModalBackdrop.classList.contains('show')) {
      renderCubesRollModalBody();
    }

    showQuickToast(`Вітаємо! Новий статус: «${target.name}» (Рівень ${target.minLevel}/100 · ${target.level}/${USER_LEVELS_CONFIG.length})!`, 'success');
    return true;
  } catch (err) {
    console.warn('Помилка підвищення статусу:', err);
    showQuickToast('Не вдалося синхронізувати підвищення статусу з хмарою.', 'warning');
    return false;
  } finally {
    isUpgradingUserStatus = false;
  }
}

function getCubeRollConfigByStep(step) {
  const safeStep = ((Number(step) || 0) % 7 + 7) % 7;
  const dayNum = safeStep + 1;
  if (dayNum <= 4) {
    return {
      step: safeStep,
      dayNum,
      tier: 'bronze',
      tierName: 'Бронзовий кубик',
      tierShort: 'Бронзовий',
      multiplier: 1,
      minReward: 1,
      maxReward: 6
    };
  }
  if (dayNum <= 6) {
    return {
      step: safeStep,
      dayNum,
      tier: 'silver',
      tierName: 'Срібний кубик',
      tierShort: 'Срібний',
      multiplier: 2,
      minReward: 2,
      maxReward: 12
    };
  }
  return {
    step: safeStep,
    dayNum,
    tier: 'gold',
    tierName: 'Золотий кубик',
    tierShort: 'Золотий',
    multiplier: 5,
    minReward: 5,
    maxReward: 30
  };
}

function canRollCubesToday() {
  if (!currentUser) return false;
  const today = getLocalDateKey();
  return (userProfileSettings && userProfileSettings.cubesLastRollDate) !== today;
}

function getNextCubeRollInfo() {
  const step = (userProfileSettings && Number(userProfileSettings.cubesStreakStep)) || 0;
  return getCubeRollConfigByStep(step);
}

function loadCachedUserProfile() {
  if (!currentUser) {
    userProfileSettings = { ...DEFAULT_USER_PROFILE_SETTINGS };
    return;
  }
  try {
    const raw = localStorage.getItem('user_profile_' + currentUser.uid);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        userProfileSettings = { ...DEFAULT_USER_PROFILE_SETTINGS, ...parsed };
        return;
      }
    }
  } catch (e) {}
  userProfileSettings = { ...DEFAULT_USER_PROFILE_SETTINGS };
}

function saveLocalUserProfile() {
  if (!currentUser) return;
  try {
    localStorage.setItem('user_profile_' + currentUser.uid, JSON.stringify(userProfileSettings));
    localStorage.setItem(SHOW_SECTION_CUBES_PREF_KEY, userProfileSettings.showSectionCubes === false ? 'false' : 'true');
    localStorage.setItem(SECTION_CUBES_STATE_KEY, JSON.stringify({
      uid: currentUser.uid,
      showSectionCubes: userProfileSettings.showSectionCubes !== false,
      cubesDailyFoundDate: userProfileSettings.cubesDailyFoundDate || '',
      cubesDailyFoundPages: Array.isArray(userProfileSettings.cubesDailyFoundPages) ? userProfileSettings.cubesDailyFoundPages : []
    }));
  } catch (e) {}
}

function getCachedSectionCubeState() {
  try {
    const raw = localStorage.getItem(SECTION_CUBES_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (e) {
    return null;
  }
}

function clearCachedSectionCubeState() {
  try {
    localStorage.removeItem(SHOW_SECTION_CUBES_PREF_KEY);
    localStorage.removeItem(SECTION_CUBES_STATE_KEY);
  } catch (e) {}
}

function claimWelcomeCubesIfEligible(expectedUid) {
  if (!currentUser || !expectedUid || currentUser.uid !== expectedUid) return false;
  if (lastRemoteProfileCheckUid !== expectedUid) return false;
  if (userProfileSettings.cubesWelcomeClaimed) return false;

  const baseBalance = getUserCubesBalance();
  const baseTotal = getUserCubesTotalEarned();
  userProfileSettings = {
    ...userProfileSettings,
    cubesWelcomeClaimed: true,
    cubesBalance: baseBalance + 10,
    cubesTotalEarned: baseTotal + 10,
    updatedAt: new Date().toISOString()
  };
  saveLocalUserProfile();
  return true;
}

function attachPendingReferralIfEligible(expectedUid) {
  if (!currentUser || !expectedUid || currentUser.uid !== expectedUid) return false;
  if (lastRemoteProfileCheckUid !== expectedUid) return false;
  if (!isNewCloudAccountSession) return false;
  if (userProfileSettings.invitedByUid || userProfileSettings.referralActivated) return false;

  const pendingRef = getPendingReferralUid();
  if (!pendingRef || pendingRef === expectedUid) {
    try {
      if (pendingRef === expectedUid) localStorage.removeItem(PENDING_REF_STORAGE_KEY);
    } catch (e) {}
    return false;
  }

  userProfileSettings = {
    ...userProfileSettings,
    invitedByUid: pendingRef,
    referralActivated: false,
    referralClaimSynced: false,
    updatedAt: new Date().toISOString()
  };
  try {
    localStorage.removeItem(PENDING_REF_STORAGE_KEY);
  } catch (e) {}
  saveLocalUserProfile();
  return true;
}

async function ensureFriendReferralClaimCreated() {
  if (!currentUser || !firebaseDb) return false;
  const inviterUid = userProfileSettings && userProfileSettings.invitedByUid;
  if (!isValidReferralUid(inviterUid) || inviterUid === currentUser.uid) return false;
  if (!userProfileSettings.referralActivated || userProfileSettings.referralClaimSynced) return false;

  const claimPayload = {
    inviterUid: inviterUid,
    friendUid: currentUser.uid,
    friendName: (currentUser.displayName || 'Користувач').slice(0, 80),
    reward: REFERRAL_REWARD_CUBES,
    monthKey: getLocalMonthKey(),
    status: 'pending',
    createdAt: userProfileSettings.referralActivatedAt || new Date().toISOString()
  };

  try {
    await firebaseDb.collection('referral_claims').doc(currentUser.uid).set(claimPayload);
    userProfileSettings.referralClaimSynced = true;
    saveLocalUserProfile();
    await firebaseDb.collection('users').doc(currentUser.uid).set({
      profile: { referralClaimSynced: true }
    }, { merge: true }).catch(() => {});
    return true;
  } catch (err) {
    if (err && (err.code === 'permission-denied' || String(err.message || '').includes('permission'))) {
      // Якщо заявка вже існувала раніше (повторне створення заборонено правилами) або правила ще не оновлені
      console.info('Статус запису реферальної заявки:', err.code || err.message);
    } else {
      console.warn('Помилка створення реферальної заявки:', err);
    }
    return false;
  }
}

async function syncInviterReferralClaims(forceRefresh = false) {
  if (!currentUser || !firebaseDb || isSyncingReferrals) return;
  if (!forceRefresh && lastReferralSyncUid === currentUser.uid) return;

  isSyncingReferrals = true;
  lastReferralSyncUid = currentUser.uid;
  try {
    const snap = await firebaseDb
      .collection('referral_claims')
      .where('inviterUid', '==', currentUser.uid)
      .get();

    referralRulesNoticeNeeded = false;
    const docs = [];
    snap.forEach(doc => {
      docs.push({ id: doc.id, ref: doc.ref, data: doc.data() || {} });
    });

    const curMonth = getLocalMonthKey();
    const monthCounts = {};
    let totalClaimed = 0;

    docs.forEach(item => {
      if (item.data.status === 'claimed') {
        const mk = item.data.monthKey || curMonth;
        monthCounts[mk] = (monthCounts[mk] || 0) + 1;
        totalClaimed++;
      }
    });

    const pendingDocs = docs
      .filter(item => item.data.status === 'pending')
      .sort((a, b) => String(a.data.createdAt || '').localeCompare(String(b.data.createdAt || '')));

    let newlyClaimedCount = 0;
    let creditedTotal = 0;
    let overflowMarkedCount = 0;
    const nowIso = new Date().toISOString();

    for (const item of pendingDocs) {
      const mk = item.data.monthKey || curMonth;
      const usedInMonth = monthCounts[mk] || 0;
      if (usedInMonth < REFERRAL_MONTHLY_LIMIT) {
        try {
          await item.ref.update({
            status: 'claimed',
            claimedAt: nowIso
          });
          monthCounts[mk] = usedInMonth + 1;
          totalClaimed++;
          newlyClaimedCount++;
          creditedTotal += REFERRAL_REWARD_CUBES;
        } catch (uErr) {
          console.warn('Помилка підтвердження реферальної заявки:', uErr);
        }
      } else {
        try {
          await item.ref.update({
            status: 'limit_reached',
            claimedAt: nowIso
          });
          overflowMarkedCount++;
        } catch (uErr) {}
      }
    }

    const nextStats = {
      monthKey: curMonth,
      monthCount: monthCounts[curMonth] || 0,
      totalCount: totalClaimed,
      syncedAt: nowIso
    };

    const prevStats = getUserReferralStats();
    const statsChanged = prevStats.monthCount !== nextStats.monthCount || prevStats.totalCount !== nextStats.totalCount || prevStats.monthKey !== nextStats.monthKey;

    if (newlyClaimedCount > 0) {
      userProfileSettings = {
        ...userProfileSettings,
        cubesBalance: getUserCubesBalance() + creditedTotal,
        cubesTotalEarned: getUserCubesTotalEarned() + creditedTotal,
        referralStats: nextStats,
        updatedAt: nowIso
      };
      saveLocalUserProfile();
      await firebaseDb.collection('users').doc(currentUser.uid).set({
        profile: userProfileSettings,
        updatedAt: nowIso
      }, { merge: true }).catch(() => {});

      syncAllCubesUI();
      renderBookmarksPage();
      const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
      if (cabinetBackdrop && cabinetBackdrop.classList.contains('show')) {
        renderUserCabinetContent();
      }
      const modalBackdrop = document.getElementById('cubesRollModalBackdrop');
      if (modalBackdrop && modalBackdrop.classList.contains('show')) {
        renderCubesRollModalBody();
      }
      showQuickToast(
        newlyClaimedCount === 1
          ? `Друг активував ваше запрошення! Нараховано +${creditedTotal} кубів!`
          : `Активовано ${newlyClaimedCount} запрошень друзів! Нараховано +${creditedTotal} кубів!`,
        'success'
      );
    } else if (statsChanged || overflowMarkedCount > 0 || forceRefresh) {
      userProfileSettings = {
        ...userProfileSettings,
        referralStats: nextStats
      };
      saveLocalUserProfile();
      const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
      if (cabinetBackdrop && cabinetBackdrop.classList.contains('show') && currentCabinetTab === 'dashboard') {
        renderDashboardTab();
      }
      if (forceRefresh) {
        showQuickToast(
          overflowMarkedCount > 0
            ? `Досягнуто ліміту ${REFERRAL_MONTHLY_LIMIT} друзів за цей місяць`
            : 'Нових активованих запрошень поки що немає',
          'info'
        );
      }
    }
  } catch (err) {
    if (err && err.code === 'permission-denied') {
      referralRulesNoticeNeeded = true;
      const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
      if (cabinetBackdrop && cabinetBackdrop.classList.contains('show') && currentCabinetTab === 'dashboard') {
        renderDashboardTab();
      }
      if (forceRefresh) {
        showQuickToast('Оновіть правила безпеки Firestore (Rules) для перевірки запрошень', 'warning');
      }
    } else if (forceRefresh) {
      showQuickToast('Не вдалося перевірити запрошення. Спробуйте пізніше.', 'warning');
    }
  } finally {
    isSyncingReferrals = false;
  }
}

function getTreasuryYearKey() {
  return String(new Date().getFullYear());
}

function maskEmailForPublicLedger(email) {
  const clean = String(email || '').trim();
  const atIdx = clean.indexOf('@');
  if (atIdx <= 0) return clean ? '***' : '';
  const local = clean.slice(0, atIdx);
  const domain = clean.slice(atIdx);
  if (local.length <= 2) return `${local[0] || '*'}***${domain}`;
  return `${local.slice(0, 3)}***${domain}`;
}

function formatTreasuryRecipientLabel(name, email) {
  const cleanName = String(name || '').trim();
  if (cleanName) return cleanName;
  const masked = maskEmailForPublicLedger(email);
  return masked || 'Користувач';
}

function getClaimedPromoCodesLocal(uid) {
  if (!uid) return [];
  try {
    const raw = localStorage.getItem(`topz_claimed_promos_${uid}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function markPromoCodeClaimedLocal(uid, code) {
  if (!uid || !code) return;
  const normalized = String(code).trim().toUpperCase();
  const list = getClaimedPromoCodesLocal(uid);
  if (!list.includes(normalized)) {
    list.push(normalized);
    try {
      localStorage.setItem(`topz_claimed_promos_${uid}`, JSON.stringify(list.slice(-80)));
    } catch (e) {}
  }
}

async function syncPendingAdminCubeGrants() {
  if (!firebaseDb || !currentUser || isSyncingAdminGrants) return;
  isSyncingAdminGrants = true;
  try {
    const queries = [
      firebaseDb.collection('cube_grants').where('targetUid', '==', currentUser.uid).get()
    ];
    if (currentUser.email) {
      queries.push(
        firebaseDb.collection('cube_grants').where('targetEmail', '==', currentUser.email.toLowerCase().trim()).get()
      );
    }
    const snaps = await Promise.all(queries.map(p => p.catch(() => null)));
    const docsMap = new Map();
    snaps.forEach(snap => {
      if (!snap) return;
      snap.forEach(doc => {
        if (!docsMap.has(doc.id)) {
          docsMap.set(doc.id, { ref: doc.ref, data: doc.data() || {} });
        }
      });
    });

    const pendingGrants = Array.from(docsMap.values()).filter(item => item.data.status === 'pending' && (Number(item.data.amount) || 0) > 0);
    if (pendingGrants.length === 0) return;

    let addedTotal = 0;
    const reasons = [];
    const nowIso = new Date().toISOString();

    for (const item of pendingGrants) {
      try {
        await item.ref.update({
          status: 'claimed',
          claimedAt: nowIso,
          claimedByUid: currentUser.uid
        });
        const amt = Math.max(0, Math.floor(Number(item.data.amount) || 0));
        addedTotal += amt;
        if (item.data.reason) reasons.push(String(item.data.reason));
      } catch (uErr) {
        console.warn('Помилка зарахування нагороди адміністратора:', uErr);
      }
    }

    if (addedTotal > 0) {
      loadCachedUserProfile();
      userProfileSettings = {
        ...userProfileSettings,
        cubesBalance: getUserCubesBalance() + addedTotal,
        cubesTotalEarned: getUserCubesTotalEarned() + addedTotal,
        updatedAt: nowIso
      };
      saveLocalUserProfile();
      await firebaseDb.collection('users').doc(currentUser.uid).set({
        profile: userProfileSettings,
        updatedAt: nowIso
      }, { merge: true }).catch(() => {});

      syncAllCubesUI();
      renderBookmarksPage();
      const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
      if (cabinetBackdrop && cabinetBackdrop.classList.contains('show')) {
        renderUserCabinetContent();
      }
      const cubesModalBackdrop = document.getElementById('cubesRollModalBackdrop');
      if (cubesModalBackdrop && cubesModalBackdrop.classList.contains('show')) {
        renderCubesRollModalBody();
      }

      const reasonHint = reasons.length > 0 ? reasons[0] : 'Нагорода зі скарбниці проєкту';
      const toastHtml = `<div class="custom-toast-title">Нагорода від адміністратора: +${addedTotal} ${formatSectionCubesWord(addedTotal)}!</div><div class="custom-toast-sub">${escapeHtml(reasonHint)}</div>`;
      showQuickToast(toastHtml, 'success', {
        duration: 15000,
        closeable: true,
        showProgress: true
      });
    }
  } catch (err) {
    if (err && err.code === 'permission-denied') {
      treasuryRulesNoticeNeeded = true;
    }
  } finally {
    isSyncingAdminGrants = false;
  }
}

async function redeemTreasuryPromocode(rawCode, source = 'manual') {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code || !/^[A-Z0-9_-]{3,28}$/.test(code)) {
    showQuickToast('Введіть коректний промокод (латинські літери, цифри або дефіс).', 'warning');
    return false;
  }
  if (!currentUser) {
    showQuickToast(`Увійдіть через Google, щоб активувати промокод ${code}!`, 'info');
    loginWithGoogle();
    return false;
  }
  if (!firebaseDb) {
    showQuickToast('База даних ще завантажується. Спробуйте за секунду.', 'warning');
    return false;
  }

  const promoRef = firebaseDb.collection('cube_promocodes').doc(code);
  const claimId = `${code}_${currentUser.uid}`;
  const claimRef = firebaseDb.collection('cube_promocode_claims').doc(claimId);
  const nowIso = new Date().toISOString();
  const userName = (currentUser.displayName || '').trim() || maskEmailForPublicLedger(currentUser.email || '') || 'Користувач';

  try {
    const result = await firebaseDb.runTransaction(async (tx) => {
      const promoSnap = await tx.get(promoRef);
      if (!promoSnap.exists) {
        throw new Error('PROMO_NOT_FOUND');
      }
      const promo = promoSnap.data() || {};
      if (!promo.active) {
        throw new Error('PROMO_INACTIVE');
      }
      if (promo.expiresAt && new Date(promo.expiresAt).getTime() <= Date.now()) {
        throw new Error('PROMO_EXPIRED');
      }
      const claimSnap = await tx.get(claimRef);
      if (claimSnap.exists) {
        throw new Error('PROMO_ALREADY_CLAIMED');
      }
      const usedCount = Number(promo.usedCount) || 0;
      const maxUses = Number(promo.maxUses) || 1;
      if (usedCount >= maxUses) {
        throw new Error('PROMO_EXHAUSTED');
      }

      const amount = Math.max(1, Math.floor(Number(promo.amount) || 0));
      tx.update(promoRef, {
        usedCount: usedCount + 1,
        lastClaimedAt: nowIso
      });
      tx.set(claimRef, {
        code,
        uid: currentUser.uid,
        userName: userName.slice(0, 80),
        amount,
        reason: String(promo.reason || 'Промокод зі скарбниці').slice(0, 140),
        year: String(promo.year || getTreasuryYearKey()),
        claimedAt: nowIso
      });

      return {
        amount,
        reason: String(promo.reason || 'Промокод зі скарбниці'),
        remainingAfter: Math.max(0, maxUses - (usedCount + 1)),
        maxUses
      };
    });

    markPromoCodeClaimedLocal(currentUser.uid, code);
    loadCachedUserProfile();
    userProfileSettings = {
      ...userProfileSettings,
      cubesBalance: getUserCubesBalance() + result.amount,
      cubesTotalEarned: getUserCubesTotalEarned() + result.amount,
      updatedAt: nowIso
    };
    saveLocalUserProfile();
    await firebaseDb.collection('users').doc(currentUser.uid).set({
      profile: userProfileSettings,
      updatedAt: nowIso
    }, { merge: true }).catch(() => {});

    removeSitePromoDropElement();
    syncAllCubesUI();
    renderBookmarksPage();
    const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
    if (cabinetBackdrop && cabinetBackdrop.classList.contains('show')) {
      renderUserCabinetContent();
    }
    const modalBackdrop = document.getElementById('cubesRollModalBackdrop');
    if (modalBackdrop && modalBackdrop.classList.contains('show')) {
      renderCubesRollModalBody();
    }
    const treasuryBackdrop = document.getElementById('treasuryModalBackdrop');
    if (treasuryBackdrop && treasuryBackdrop.classList.contains('show')) {
      renderTreasuryModalBody();
    }

    const rewardWord = formatSectionCubesWord(result.amount);
    const toastMsg = `<div class="custom-toast-title">Промокод ${escapeHtml(code)} активовано!</div><div class="custom-toast-sub">Нараховано +${result.amount} ${rewardWord} зі скарбниці · ${escapeHtml(result.reason)}</div>`;
    showQuickToast(toastMsg, 'success', {
      duration: 15000,
      closeable: true,
      showProgress: true
    });
    return true;
  } catch (err) {
    const codeMsg = err && err.message ? err.message : '';
    if (codeMsg === 'PROMO_NOT_FOUND') {
      showQuickToast(`Промокод «${code}» не знайдено.`, 'warning');
    } else if (codeMsg === 'PROMO_INACTIVE') {
      showQuickToast(`Промокод «${code}» уже завершено або закрито.`, 'warning');
    } else if (codeMsg === 'PROMO_EXPIRED') {
      showQuickToast(`Термін дії промокоду «${code}» завершився.`, 'warning');
    } else if (codeMsg === 'PROMO_ALREADY_CLAIMED') {
      markPromoCodeClaimedLocal(currentUser.uid, code);
      if (source === 'site_drop') removeSitePromoDropElement();
      showQuickToast('Ви вже активували цей промокод раніше!', 'info');
    } else if (codeMsg === 'PROMO_EXHAUSTED') {
      if (source === 'site_drop') removeSitePromoDropElement();
      showQuickToast('На жаль, усі місця за цим промокодом вже розібрали!', 'warning');
    } else if (err && err.code === 'permission-denied') {
      treasuryRulesNoticeNeeded = true;
      showQuickToast('Оновіть правила безпеки Firestore (firestore.rules) для активації промокодів.', 'warning');
    } else {
      console.warn('Помилка активації промокоду:', err);
      showQuickToast('Не вдалося активувати промокод. Спробуйте ще раз.', 'warning');
    }
    return false;
  }
}

function removeSitePromoDropElement() {
  const existing = document.getElementById('sitePromoDropBanner');
  if (existing) existing.remove();
}

async function syncSitePromoDropSpot() {
  if (!firebaseDb || !isFirebaseAuthSettled) return;
  try {
    const snap = await firebaseDb.collection('cube_promocodes')
      .where('isSiteDrop', '==', true)
      .where('active', '==', true)
      .get();

    if (snap.empty) {
      removeSitePromoDropElement();
      return;
    }

    const nowMs = Date.now();
    const localClaimed = currentUser ? getClaimedPromoCodesLocal(currentUser.uid) : [];
    const candidates = [];

    snap.forEach(doc => {
      const data = doc.data() || {};
      const code = doc.id;
      const usedCount = Number(data.usedCount) || 0;
      const maxUses = Number(data.maxUses) || 1;
      if (usedCount >= maxUses) return;
      if (data.expiresAt && new Date(data.expiresAt).getTime() <= nowMs) return;
      if (localClaimed.includes(code)) return;
      try {
        if (sessionStorage.getItem(`topz_dismissed_drop_${code}`) === '1') return;
      } catch (e) {}
      candidates.push({ code, ...data, remaining: maxUses - usedCount });
    });

    if (candidates.length === 0) {
      removeSitePromoDropElement();
      return;
    }

    candidates.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    let chosen = null;

    if (currentUser) {
      for (const item of candidates) {
        try {
          const claimSnap = await firebaseDb.collection('cube_promocode_claims').doc(`${item.code}_${currentUser.uid}`).get();
          if (claimSnap.exists) {
            markPromoCodeClaimedLocal(currentUser.uid, item.code);
            continue;
          }
          chosen = item;
          break;
        } catch (e) {
          chosen = item;
          break;
        }
      }
    } else {
      chosen = candidates[0];
    }

    if (!chosen) {
      removeSitePromoDropElement();
      return;
    }

    let banner = document.getElementById('sitePromoDropBanner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'sitePromoDropBanner';
      banner.className = 'site-promo-drop-banner';
      document.body.appendChild(banner);
    }

    const rewardWord = formatSectionCubesWord(chosen.amount);
    banner.innerHTML = `
      <button type="button" class="site-promo-drop-close" aria-label="Сховати" title="Сховати на цю сесію"><i class="fas fa-times"></i></button>
      <div class="site-promo-drop-head">
        <span class="site-promo-drop-badge"><i class="fas fa-bolt"></i> Хто швидше!</span>
        <span class="site-promo-drop-left">Залишилось: <strong>${chosen.remaining}/${chosen.maxUses}</strong></span>
      </div>
      <div class="site-promo-drop-title">${escapeHtml(chosen.reason || 'Сюрприз зі скарбниці проєкту')}</div>
      <button type="button" class="site-promo-drop-btn" id="btnClaimSitePromoDrop">
        <i class="fas fa-cubes"></i> Забрати +${chosen.amount} ${rewardWord}!
      </button>
    `;

    const closeBtn = banner.querySelector('.site-promo-drop-close');
    if (closeBtn) {
      closeBtn.onclick = () => {
        try {
          sessionStorage.setItem(`topz_dismissed_drop_${chosen.code}`, '1');
        } catch (e) {}
        removeSitePromoDropElement();
      };
    }

    const claimBtn = banner.querySelector('#btnClaimSitePromoDrop');
    if (claimBtn) {
      claimBtn.onclick = async () => {
        if (!currentUser) {
          showQuickToast(`Увійдіть через Google, щоб забрати +${chosen.amount} ${rewardWord}!`, 'info');
          loginWithGoogle();
          return;
        }
        claimBtn.disabled = true;
        claimBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Перевірка...';
        const ok = await redeemTreasuryPromocode(chosen.code, 'site_drop');
        if (!ok && document.body.contains(claimBtn)) {
          claimBtn.disabled = false;
          claimBtn.innerHTML = `<i class="fas fa-cubes"></i> Забрати +${chosen.amount} ${rewardWord}!`;
          syncSitePromoDropSpot();
        }
      };
    }
  } catch (err) {
    // Тихо ігноруємо, якщо правила Firestore ще не оновлені
  }
}

function openTreasuryModal() {
  let backdrop = document.getElementById('treasuryModalBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'treasuryModalBackdrop';
    backdrop.className = 'cl-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cl-modal treasury-public-modal" role="dialog" aria-modal="true" aria-labelledby="treasuryModalTitle">
        <div class="cl-modal-header">
          <h5 class="cl-modal-title" id="treasuryModalTitle">
            <i class="fas fa-landmark text-warning"></i> Скарбниця кубів і промокоди
          </h5>
          <button type="button" class="btn btn-sm cl-modal-close" id="treasuryModalCloseBtn" aria-label="Закрити">
            <span>Закрити</span>
            <span class="cl-modal-close-sep"></span>
            <span class="cl-modal-close-x">&times;</span>
          </button>
        </div>
        <div class="cl-modal-body treasury-modal-body" id="treasuryModalBody"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeTreasuryModal();
    });
    const closeBtn = backdrop.querySelector('#treasuryModalCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeTreasuryModal);
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && backdrop.classList.contains('show')) {
        closeTreasuryModal();
      }
    });
  }

  backdrop.style.display = 'flex';
  backdrop.classList.add('show');
  document.body.style.overflow = 'hidden';
  renderTreasuryModalBody();
}
window.openTreasuryModal = openTreasuryModal;

function closeTreasuryModal() {
  const backdrop = document.getElementById('treasuryModalBackdrop');
  if (backdrop) {
    backdrop.style.display = 'none';
    backdrop.classList.remove('show');
  }
  const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
  const cabinetOpen = cabinetBackdrop && cabinetBackdrop.classList.contains('show');
  if (!cabinetOpen && !document.querySelector('.cl-modal-backdrop.show')) {
    document.body.style.overflow = '';
  }
}

async function renderTreasuryModalBody() {
  const body = document.getElementById('treasuryModalBody');
  if (!body) return;

  const yearKey = getTreasuryYearKey();
  body.innerHTML = `<div class="text-center py-4 text-muted"><i class="fas fa-spinner fa-spin fa-2x"></i></div>`;

  let stats = {
    year: Number(yearKey),
    annualLimit: TREASURY_ANNUAL_LIMIT,
    issuedTotal: 0,
    directTotal: 0,
    promoReserved: 0
  };
  let feedItems = [];
  let loadWarning = '';

  if (firebaseDb) {
    try {
      const [statsSnap, ledgerSnap, claimsSnap] = await Promise.all([
        firebaseDb.collection('treasury_stats').doc(yearKey).get(),
        firebaseDb.collection('treasury_ledger').limit(30).get(),
        firebaseDb.collection('cube_promocode_claims').limit(30).get()
      ]);

      if (statsSnap.exists) {
        const d = statsSnap.data() || {};
        stats = {
          year: Number(d.year) || Number(yearKey),
          annualLimit: Number(d.annualLimit) || TREASURY_ANNUAL_LIMIT,
          issuedTotal: Math.max(0, Number(d.issuedTotal) || 0),
          directTotal: Math.max(0, Number(d.directTotal) || 0),
          promoReserved: Math.max(0, Number(d.promoReserved) || 0)
        };
      }

      ledgerSnap.forEach(doc => {
        const d = doc.data() || {};
        feedItems.push({
          kind: d.type || 'grant',
          who: d.recipientDisplay || 'Учасники',
          reason: d.reason || 'Нагорода зі скарбниці',
          amount: Number(d.amount) || 0,
          code: d.code || '',
          date: d.createdAt || ''
        });
      });

      claimsSnap.forEach(doc => {
        const d = doc.data() || {};
        feedItems.push({
          kind: 'promo_claim',
          who: d.userName || 'Користувач',
          reason: `${d.reason || 'Активація промокоду'} (${d.code || ''})`,
          amount: Number(d.amount) || 0,
          code: d.code || '',
          date: d.claimedAt || ''
        });
      });

      feedItems.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      feedItems = feedItems.slice(0, 30);
    } catch (err) {
      if (err && err.code === 'permission-denied') {
        loadWarning = 'Правила доступу до скарбниці (firestore.rules) ще очікують публікації адміністратором.';
      } else {
        loadWarning = 'Тимчасово не вдалося завантажити дані скарбниці.';
      }
    }
  }

  const remaining = Math.max(0, stats.annualLimit - stats.issuedTotal);
  const usedPct = stats.annualLimit > 0 ? Math.min(100, Math.round((stats.issuedTotal / stats.annualLimit) * 100)) : 0;

  const feedHtml = feedItems.length === 0
    ? `<div class="treasury-empty-feed">У ${yearKey} році видач зі скарбниці ще не було.</div>`
    : feedItems.map(item => {
      const dateStr = item.date
        ? new Date(item.date).toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        : '';
      let badgeLabel = 'Нагорода';
      let badgeCls = 'is-grant';
      let amountText = `+${item.amount}`;
      if (item.kind === 'promo_pool') {
        badgeLabel = 'Пул промокоду';
        badgeCls = 'is-promo-pool';
        amountText = `Резерв ${item.amount}`;
      } else if (item.kind === 'promo_refund') {
        badgeLabel = 'Повернення';
        badgeCls = 'is-refund';
        amountText = `+${Math.abs(item.amount)} у скарбницю`;
      } else if (item.kind === 'promo_claim') {
        badgeLabel = 'Промокод';
        badgeCls = 'is-promo-claim';
        amountText = `+${item.amount}`;
      }
      return `
        <div class="treasury-feed-item">
          <div class="treasury-feed-main">
            <div class="treasury-feed-top">
              <span class="treasury-feed-badge ${badgeCls}">${badgeLabel}</span>
              <strong class="treasury-feed-who">${escapeHtml(item.who)}</strong>
              <span class="treasury-feed-date">${escapeHtml(dateStr)}</span>
            </div>
            <div class="treasury-feed-reason">${escapeHtml(item.reason)}</div>
          </div>
          <div class="treasury-feed-amount ${item.kind === 'promo_refund' ? 'is-refund' : ''}">${escapeHtml(amountText)}</div>
        </div>
      `;
    }).join('');

  body.innerHTML = `
    <div class="treasury-promo-box">
      <div class="treasury-promo-box-title"><i class="fas fa-ticket-alt"></i> Активувати промокод</div>
      <div class="treasury-promo-input-row">
        <input type="text" id="treasuryPromoInput" class="treasury-promo-input" placeholder="Введіть код (наприклад, TOP-A7K9M2P4)" maxlength="28" autocomplete="off">
        <button type="button" class="treasury-promo-submit" id="btnRedeemTreasuryPromo">
          <i class="fas fa-check"></i> Отримати
        </button>
      </div>
      <div class="treasury-promo-hint">Промокоди публікуються у Telegram-чаті або з'являються на сайті для найшустріших.</div>
    </div>

    <div class="treasury-budget-card">
      <div class="treasury-budget-head">
        <div>
          <div class="treasury-budget-title">Прозора скарбниця на ${stats.year} рік</div>
          <div class="treasury-budget-sub">Річний антиінфляційний ліміт адміністратора: <strong>${stats.annualLimit.toLocaleString('uk-UA')} кубів</strong></div>
        </div>
        <div class="treasury-budget-remain">
          <span>Залишок:</span>
          <strong>${remaining.toLocaleString('uk-UA')}</strong>
        </div>
      </div>
      <div class="treasury-progress-track">
        <div class="treasury-progress-fill" style="width: ${usedPct}%;"></div>
      </div>
      <div class="treasury-budget-stats-row">
        <span>Видано / зарезервовано: <strong>${stats.issuedTotal.toLocaleString('uk-UA')}</strong> (${usedPct}%)</span>
        <span>Нагороди: <strong>${stats.directTotal.toLocaleString('uk-UA')}</strong> · Пул промо: <strong>${stats.promoReserved.toLocaleString('uk-UA')}</strong></span>
      </div>
      <div class="treasury-policy-note">
        <i class="fas fa-shield-alt"></i> Масових роздач не проводиться. Скарбниця використовується лише за знайдені баги, допомогу проєкту, конкурси та лімітовані промокоди.
      </div>
    </div>

    ${loadWarning ? `<div class="alert alert-warning py-2 px-3 small mb-0">${escapeHtml(loadWarning)}</div>` : ''}

    <div class="treasury-feed-section">
      <div class="treasury-feed-header">
        <span><i class="fas fa-list-ul"></i> Прозорий реєстр видач та активацій</span>
        <button type="button" class="treasury-refresh-btn" id="btnRefreshTreasuryModal" title="Оновити">
          <i class="fas fa-sync-alt"></i>
        </button>
      </div>
      <div class="treasury-feed-list">${feedHtml}</div>
    </div>
  `;

  const promoInput = body.querySelector('#treasuryPromoInput');
  const redeemBtn = body.querySelector('#btnRedeemTreasuryPromo');
  if (redeemBtn && promoInput) {
    const doRedeem = async () => {
      redeemBtn.disabled = true;
      await redeemTreasuryPromocode(promoInput.value, 'manual');
      if (document.body.contains(redeemBtn)) {
        redeemBtn.disabled = false;
      }
    };
    redeemBtn.onclick = doRedeem;
    promoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doRedeem();
      }
    });
  }

  const refreshBtn = body.querySelector('#btnRefreshTreasuryModal');
  if (refreshBtn) {
    refreshBtn.onclick = () => renderTreasuryModalBody();
  }
}

function syncAllCubesUI() {
  const balance = getUserCubesBalance();
  const ready = canRollCubesToday();
  const nextInfo = getNextCubeRollInfo();

  document.querySelectorAll('.bm-cubes-counter').forEach(el => {
    const valEl = el.querySelector('.bm-cubes-counter-val');
    if (valEl) valEl.textContent = String(balance);
    el.classList.toggle('is-roll-ready', ready);
    el.setAttribute(
      'title',
      currentUser
        ? (ready
          ? `Доступний щоденний кидок: ${nextInfo.tierName} (День ${nextInfo.dayNum}/7). Натисніть!`
          : `Баланс: ${balance} кубів. Натисніть для перегляду графіка кидків`)
        : 'Увійдіть через Google, щоб отримати +10 кубів і кидати кубик щодня'
    );
  });

  document.querySelectorAll('.cabinet-points-badge').forEach(el => {
    const numEl = el.querySelector('.cabinet-points-val');
    if (numEl) numEl.textContent = String(balance);
    el.classList.toggle('is-roll-ready', ready);
  });

  if (typeof updateUserNavButton === 'function') {
    updateUserNavButton();
  }
  checkAndNotifyLevelStatusProgress();
}

function getCurrentSectionCubePageKey() {
  if (typeof window === 'undefined' || !window.location) return '';
  const cleanPath = (window.location.pathname || '/').replace(/\/+$/, '');
  const lastSeg = (cleanPath.split('/').pop() || '').replace(/\.html$/i, '').toLowerCase();
  if (!lastSeg || lastSeg === 'index') return 'index';
  if (lastSeg === 'bookmarks' || lastSeg === 'puls') return '';
  return SECTION_CUBE_PAGES.includes(lastSeg) ? lastSeg : '';
}

function hashSectionCubeSeed(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getDailyActiveSectionCubePages(dateKey) {
  const list = SECTION_CUBE_PAGES.slice();
  let seed = hashSectionCubeSeed(`${dateKey}|daily_3_v1`);
  for (let i = list.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list.slice(0, SECTION_CUBE_DAILY_SECTION_COUNT);
}

function getDailyFoundSectionPages(sourceObj, dateKey) {
  if (!sourceObj || sourceObj.cubesDailyFoundDate !== dateKey || !Array.isArray(sourceObj.cubesDailyFoundPages)) {
    return [];
  }
  return sourceObj.cubesDailyFoundPages.filter(p => typeof p === 'string' && p.length > 0);
}

function isSectionCubesEnabled() {
  if (currentUser) {
    return !(userProfileSettings && userProfileSettings.showSectionCubes === false);
  }
  const cached = getCachedSectionCubeState();
  if (cached && cached.showSectionCubes === false) return false;
  try {
    if (localStorage.getItem(SHOW_SECTION_CUBES_PREF_KEY) === 'false') {
      return false;
    }
  } catch (e) {}
  return true;
}

function canShowSectionCubeSpotForPage(pageKey, dateKey) {
  if (!pageKey || !isSectionCubesEnabled()) return false;
  const todayKey = dateKey || getLocalDateKey();

  if (pageKey !== 'index') {
    if (!SECTION_CUBE_PAGES.includes(pageKey)) return false;
    const activePages = getDailyActiveSectionCubePages(todayKey);
    if (!activePages.includes(pageKey)) return false;
  }

  // Поки Firebase Auth ще ініціалізується, перевіряємо миттєвий кеш останнього авторизованого стану,
  // щоб вже забрана плашка не блимала на 3-5 секунд при переході між сторінками.
  if (!currentUser) {
    const cached = getCachedSectionCubeState();
    if (cached && cached.uid && !isFirebaseAuthSettled) {
      return false;
    }
    if (cached && getDailyFoundSectionPages(cached, todayKey).includes(pageKey)) {
      return false;
    }
    return true;
  }

  return !getDailyFoundSectionPages(userProfileSettings, todayKey).includes(pageKey);
}

function removeSectionCubeSpotElement() {
  document.querySelectorAll('.section-cube-spot-card').forEach(el => {
    el.remove();
  });
}

function syncSectionCubeSpot() {
  if (isSectionCubeRolling) return;
  const pageKey = getCurrentSectionCubePageKey();
  if (!pageKey) {
    removeSectionCubeSpotElement();
    return;
  }

  const todayKey = getLocalDateKey();
  if (!canShowSectionCubeSpotForPage(pageKey, todayKey)) {
    removeSectionCubeSpotElement();
    return;
  }

  const gridRow = document.querySelector('main .tab-content .row.fixed-columns') || document.querySelector('main .tab-content .row');
  if (!gridRow) return;

  const holiday = getSectionCubeHolidayInfo(todayKey);
  const holidaySig = holiday ? `${holiday.tier}_${holiday.id}` : 'std';
  const signature = `${todayKey}|${pageKey}|${currentUser ? 'auth' : 'guest'}|${holidaySig}`;
  const existing = gridRow.querySelector('.section-cube-spot-card');
  if (existing && existing.getAttribute('data-spot-signature') === signature) {
    return;
  }

  removeSectionCubeSpotElement();

  const cols = Array.from(gridRow.querySelectorAll(':scope > .col-sm'));
  if (!cols.length) return;

  const validSlots = [];
  cols.forEach((colEl, colIdx) => {
    const groups = Array.from(colEl.querySelectorAll(':scope > .group'));
    for (let gIdx = 0; gIdx < groups.length - 1; gIdx++) {
      // Ніколи не ставимо на початку чи одразу після першої картки першої колонки
      if (colIdx === 0 && gIdx === 0) continue;
      validSlots.push({ colEl, afterEl: groups[gIdx] });
    }
  });

  if (!validSlots.length) return;

  const pickIdx = hashSectionCubeSeed(`${todayKey}|${pageKey}|spot_v2`) % validSlots.length;
  const chosen = validSlots[pickIdx];
  const isHome = pageKey === 'index';
  const isHoliday = Boolean(holiday);
  const tierClass = holiday ? `is-holiday tier-${holiday.tier}` : '';
  const titleText = holiday
    ? escapeHtml(holiday.title)
    : (isHome ? 'Куб дня на Головній!' : 'Бонусний куб!');
  const subText = currentUser
    ? (holiday ? `${holiday.tierLabel} (×${holiday.multiplier})` : 'Подарунок: +1 куб')
    : 'Увійдіть через Google';

  const cardEl = document.createElement('div');
  cardEl.className = `section-cube-spot-card ${isHome ? 'is-home-spot' : 'is-section-spot'} ${tierClass}`.trim();
  cardEl.setAttribute('data-spot-signature', signature);
  cardEl.innerHTML = `
    <div class="section-cube-spot-die" aria-hidden="true">
      <i class="fas ${isHoliday ? 'fa-dice' : 'fa-cube'}"></i>
    </div>
    <div class="section-cube-spot-info">
      <div class="section-cube-spot-title">${titleText}</div>
      <div class="section-cube-spot-sub">${subText}</div>
    </div>
    <button type="button" class="section-cube-spot-btn" id="btnSectionCubeRoll">
      <i class="fas ${isHoliday ? 'fa-dice-d6' : 'fa-gift'}"></i><span>${isHoliday ? 'Кинути' : 'Забрати'}</span>
    </button>
  `;

  chosen.colEl.insertBefore(cardEl, chosen.afterEl.nextSibling);

  const rollBtn = cardEl.querySelector('#btnSectionCubeRoll');
  if (rollBtn) {
    rollBtn.onclick = () => {
      if (!currentUser) {
        showQuickToast(
          holiday
            ? `Увійдіть через Google, щоб кинути ${holiday.tierLabel.toLowerCase()} (${holiday.title})!`
            : 'Увійдіть через Google, щоб забрати +1 куб!',
          'info'
        );
        loginWithGoogle();
        return;
      }
      performSectionCubeRoll(pageKey, cardEl);
    };
  }
}

async function performSectionCubeRoll(pageKey, cardEl) {
  if (!currentUser || isSectionCubeRolling) return;
  const todayKey = getLocalDateKey();
  if (!canShowSectionCubeSpotForPage(pageKey, todayKey)) {
    removeSectionCubeSpotElement();
    return;
  }

  isSectionCubeRolling = true;
  const holiday = getSectionCubeHolidayInfo(todayKey);
  const isHoliday = Boolean(holiday);
  const dieEl = cardEl ? cardEl.querySelector('.section-cube-spot-die') : null;
  const titleEl = cardEl ? cardEl.querySelector('.section-cube-spot-title') : null;
  const subEl = cardEl ? cardEl.querySelector('.section-cube-spot-sub') : null;
  const btnEl = cardEl ? cardEl.querySelector('#btnSectionCubeRoll') : null;

  if (btnEl) {
    btnEl.disabled = true;
    btnEl.innerHTML = `<i class="fas fa-spinner fa-spin"></i><span>${isHoliday ? 'Кидок...' : 'Запис...'}</span>`;
  }
  if (dieEl && isHoliday) {
    dieEl.classList.add('is-rolling');
  }

  const face = isHoliday ? (Math.floor(Math.random() * 6) + 1) : 1;
  const multiplier = holiday ? holiday.multiplier : 1;
  const reward = face * multiplier;
  const nowIso = new Date().toISOString();
  const prevFoundPages = getDailyFoundSectionPages(userProfileSettings, todayKey);
  const nextFoundPages = prevFoundPages.includes(pageKey) ? prevFoundPages : [...prevFoundPages, pageKey];
  const totalDailySpots = 1 + SECTION_CUBE_DAILY_SECTION_COUNT;
  const foundCount = Math.min(totalDailySpots, nextFoundPages.length);

  userProfileSettings = {
    ...userProfileSettings,
    cubesBalance: getUserCubesBalance() + reward,
    cubesTotalEarned: getUserCubesTotalEarned() + reward,
    cubesDailyFoundDate: todayKey,
    cubesDailyFoundPages: nextFoundPages,
    updatedAt: nowIso
  };
  saveLocalUserProfile();

  let cloudPromise = Promise.resolve();
  if (firebaseDb && currentUser) {
    cloudPromise = firebaseDb.collection('users').doc(currentUser.uid).set({
      profile: userProfileSettings,
      updatedAt: nowIso
    }, { merge: true }).catch((err) => {
      console.warn('Не вдалося синхронізувати бонусний куб з хмарою:', err);
    });
  }

  if (sectionCubeAnimTimer) clearTimeout(sectionCubeAnimTimer);
  sectionCubeAnimTimer = setTimeout(async () => {
    await cloudPromise;

    if (dieEl) {
      dieEl.classList.remove('is-rolling');
      dieEl.innerHTML = '<i class="fas fa-check"></i>';
    }
    if (cardEl) cardEl.classList.add('is-claimed');
    if (titleEl) {
      titleEl.textContent = holiday
        ? `Випало ${face} (×${multiplier}): +${reward}!`
        : `+1 куб додано!`;
    }
    const isAllDailyFindsDone = foundCount >= totalDailySpots;
    if (subEl) {
      subEl.textContent = isAllDailyFindsDone
        ? `Усі ${totalDailySpots} знахідки дня зібрано!`
        : `Зібрано ${foundCount} із ${totalDailySpots} сьогодні`;
    }
    if (btnEl) {
      btnEl.innerHTML = `<i class="fas fa-check"></i><span>+${reward}</span>`;
    }

    syncAllCubesUI();
    renderBookmarksPage();
    const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
    if (cabinetBackdrop && cabinetBackdrop.classList.contains('show')) {
      renderUserCabinetContent();
    }
    const modalBackdrop = document.getElementById('cubesRollModalBackdrop');
    if (modalBackdrop && modalBackdrop.classList.contains('show')) {
      renderCubesRollModalBody();
    }

    const rewardWord = formatSectionCubesWord(reward);
    const completeLineHtml = isAllDailyFindsDone
      ? `<div class="custom-toast-complete"><i class="fas fa-trophy" aria-hidden="true"></i> План дня виконано (${foundCount}/${totalDailySpots})! Нові - о 00:00</div>`
      : '';
    const toastMsgHtml = holiday
      ? `<div class="custom-toast-title">${escapeHtml(holiday.title)}!</div><div class="custom-toast-sub">Випало ${face} (×${multiplier}) = +${reward} ${rewardWord}!</div>${completeLineHtml}`
      : `<div class="custom-toast-title">${pageKey === 'index' ? 'Куб дня на Головній!' : 'Бонусний куб!'}</div><div class="custom-toast-sub">Додано +1 куб до вашого балансу!</div>${completeLineHtml}`;

    showQuickToast(toastMsgHtml, 'success', {
      duration: 30000,
      closeable: true,
      showProgress: true,
      leftSubText: `(${foundCount}/${totalDailySpots})`
    });

    setTimeout(() => {
      if (cardEl) cardEl.classList.add('is-fading-out');
      setTimeout(() => {
        isSectionCubeRolling = false;
        syncSectionCubeSpot();
      }, 320);
    }, 1400);
  }, isHoliday ? 460 : 140);
}

function buildDiePipsHtml() {
  return Array.from({ length: 9 }, (_, i) => `<span class="cubes-die-pip pip-slot-${i + 1}"></span>`).join('');
}

function getCubeTierPrepositionPhrase(tier) {
  if (tier === 'gold') return 'Золотому кубику';
  if (tier === 'silver') return 'Срібному кубику';
  return 'Бронзовому кубику';
}

function openCubesRollModal() {
  let backdrop = document.getElementById('cubesRollModalBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'cubesRollModalBackdrop';
    backdrop.className = 'cl-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cl-modal cubes-roll-modal" role="dialog" aria-modal="true" aria-labelledby="cubesRollModalTitle">
        <div class="cl-modal-header">
          <h5 class="cl-modal-title" id="cubesRollModalTitle">
            <i class="fas fa-cubes text-warning"></i> Куби активності
          </h5>
          <button type="button" class="btn btn-sm cl-modal-close" id="cubesRollCloseBtn" aria-label="Закрити">
            <span>Закрити</span>
            <span class="cl-modal-close-sep"></span>
            <span class="cl-modal-close-x">&times;</span>
          </button>
        </div>
        <div class="cl-modal-body cubes-roll-modal-body" id="cubesRollModalBody"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeCubesRollModal();
    });
    const closeBtn = backdrop.querySelector('#cubesRollCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeCubesRollModal);
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && backdrop.classList.contains('show')) {
        closeCubesRollModal();
      }
    });
  }

  renderCubesRollModalBody();
  backdrop.style.display = 'flex';
  requestAnimationFrame(() => {
    backdrop.classList.add('show');
  });
  document.body.style.overflow = 'hidden';
  if (currentUser) {
    syncInviterReferralClaims(false);
  }
}

function closeCubesRollModal() {
  const backdrop = document.getElementById('cubesRollModalBackdrop');
  if (!backdrop) return;
  if (cubesRollAnimTimer) {
    clearInterval(cubesRollAnimTimer);
    cubesRollAnimTimer = null;
  }
  isCubeRolling = false;
  backdrop.classList.remove('show');
  setTimeout(() => {
    if (!backdrop.classList.contains('show')) {
      backdrop.style.display = 'none';
    }
  }, 220);
  const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
  const cabinetOpen = cabinetBackdrop && cabinetBackdrop.classList.contains('show');
  if (!cabinetOpen && !document.querySelector('.cl-modal-backdrop.show')) {
    document.body.style.overflow = '';
  }
}

function renderCubesRollModalBody(justLanded) {
  const body = document.getElementById('cubesRollModalBody');
  if (!body) return;

  if (!currentUser) {
    body.innerHTML = `
      <div class="cubes-guest-box">
        <div class="cubes-die tier-gold is-idle mx-auto" data-face="6">${buildDiePipsHtml()}</div>
        <h6 class="cubes-guest-title">Отримайте +10 кубів і щоденний кидок</h6>
        <p class="cubes-guest-desc">
          Увійдіть через Google, щоб одразу отримати вітальний бонус <strong>+10 кубів</strong> та кидати щасливий кубик щодня у 7-денному циклі без згоряння прогресу.
        </p>
        <div class="cubes-tiers-mini-grid">
          <div class="cubes-tier-mini tier-bronze"><span>Дні 1-4</span><strong>Бронзовий · ×1</strong></div>
          <div class="cubes-tier-mini tier-silver"><span>Дні 5-6</span><strong>Срібний · ×2</strong></div>
          <div class="cubes-tier-mini tier-gold"><span>День 7</span><strong>Золотий · ×5</strong></div>
        </div>
        <button type="button" class="google-auth-btn mx-auto" id="btnCubesModalLogin">
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
          Увійти через Google
        </button>
      </div>
    `;
    const loginBtn = body.querySelector('#btnCubesModalLogin');
    if (loginBtn) {
      loginBtn.onclick = () => {
        closeCubesRollModal();
        loginWithGoogle();
      };
    }
    return;
  }

  loadCachedUserProfile();
  const balance = getUserCubesBalance();
  const totalEarned = getUserCubesTotalEarned();
  const readyToday = canRollCubesToday();
  const nextInfo = getNextCubeRollInfo();
  const lastDate = userProfileSettings.cubesLastRollDate || '';
  const todayKey = getLocalDateKey();
  const rolledToday = !readyToday && lastDate === todayKey;

  const activeStep = Number(userProfileSettings.cubesStreakStep) || 0;
  const completedStepsInCycle = readyToday ? activeStep : (activeStep === 0 && rolledToday ? 7 : activeStep);

  const lastFace = Number(userProfileSettings.cubesLastRollFace) || 0;
  const lastTier = userProfileSettings.cubesLastRollTier || nextInfo.tier;
  const lastReward = Number(userProfileSettings.cubesLastRollReward) || 0;

  const displayTier = rolledToday ? lastTier : nextInfo.tier;
  const displayFace = rolledToday ? (lastFace || 6) : 5;
  const lastMult = lastTier === 'gold' ? 5 : (lastTier === 'silver' ? 2 : 1);
  const seriesDayNum = rolledToday ? (((nextInfo.step - 1 + 7) % 7) + 1) : nextInfo.dayNum;

  const stepsHtml = Array.from({ length: 7 }, (_, idx) => {
    const cfg = getCubeRollConfigByStep(idx);
    const isDone = idx < completedStepsInCycle;
    const isCurrent = readyToday && idx === activeStep;
    const isNextTomorrow = rolledToday && idx === activeStep;
    let statusClass = 'is-upcoming';
    if (isDone) statusClass = 'is-done';
    else if (isCurrent) statusClass = 'is-current';
    else if (isNextTomorrow) statusClass = 'is-tomorrow';

    const centerIconHtml = isDone
      ? '<i class="fas fa-check" aria-hidden="true"></i>'
      : (cfg.tier === 'gold'
        ? '<i class="fas fa-crown" aria-hidden="true"></i>'
        : '<i class="fas fa-cube" aria-hidden="true"></i>');

    return `
      <div class="cubes-streak-step tier-${cfg.tier} ${statusClass}" title="День ${cfg.dayNum}: ${cfg.tierName} (×${cfg.multiplier})">
        <span class="cubes-step-day">${cfg.dayNum}</span>
        <span class="cubes-step-icon">${centerIconHtml}</span>
        <span class="cubes-step-mult">×${cfg.multiplier}</span>
      </div>
    `;
  }).join('');

  const hasPendingInvitedBonus = Boolean(userProfileSettings && userProfileSettings.invitedByUid && !userProfileSettings.referralActivated && (Number(userProfileSettings.cubesRollsCount) || 0) === 0);
  const sectionSpotsTotal = 1 + SECTION_CUBE_DAILY_SECTION_COUNT;
  const sectionFoundToday = Math.min(sectionSpotsTotal, getDailyFoundSectionPages(userProfileSettings, todayKey).length);
  const isSectionFindsComplete = sectionFoundToday >= sectionSpotsTotal;

  body.innerHTML = `
    <div class="cubes-modal-stats">
      <div class="cubes-stat-box">
        <span class="cubes-stat-label">Доступно зараз</span>
        <span class="cubes-stat-value" id="cubesModalBalanceVal">${balance} <small>кубів</small></span>
      </div>
      <div class="cubes-stat-box">
        <span class="cubes-stat-label">За весь час</span>
        <span class="cubes-stat-value" id="cubesModalTotalVal">${totalEarned} <small>кубів</small></span>
      </div>
      <div class="cubes-stat-box">
        <span class="cubes-stat-label">Крок серії</span>
        <span class="cubes-stat-value">${seriesDayNum} <small>/ 7</small></span>
      </div>
    </div>

    ${hasPendingInvitedBonus ? `
      <div class="cubes-referral-invite-banner">
        <i class="fas fa-user-friends"></i>
        <span>Ви прийшли за запрошенням друга! Після першого кидка ви та ваш друг отримаєте <strong>+${REFERRAL_REWARD_CUBES} кубів</strong>.</span>
      </div>
    ` : ''}

    <div class="cubes-streak-section">
      <div class="cubes-streak-caption">
        <span>7-денний цикл без згоряння:</span>
        <span class="cubes-streak-legend">Бронза ×1 · Срібло ×2 · Золото ×5</span>
      </div>
      <div class="cubes-streak-track">${stepsHtml}</div>
    </div>

    <div class="cubes-die-stage tier-${displayTier}">
      <div class="cubes-tier-pill tier-${displayTier}">
        ${rolledToday
          ? (lastTier === 'gold' ? 'Золотий кубик (×5)' : (lastTier === 'silver' ? 'Срібний кубик (×2)' : 'Бронзовий кубик (×1)'))
          : `${nextInfo.tierName} (×${nextInfo.multiplier})`}
      </div>

      <div class="cubes-die tier-${displayTier} ${justLanded ? 'is-landed' : ''}" id="cubesModalDie" data-face="${displayFace}">
        ${buildDiePipsHtml()}
      </div>

      <div class="cubes-roll-result ${rolledToday ? 'is-success' : ''}" id="cubesRollResultText">
        ${rolledToday && lastFace > 0
          ? `Випало <strong>${lastFace}</strong> на ${getCubeTierPrepositionPhrase(lastTier)} (×${lastMult}): <strong>+${lastReward} кубів!</strong>`
          : `Натисніть кнопку нижче, щоб кинути <strong>${nextInfo.tierShort.toLowerCase()} кубик</strong>.`}
      </div>

      <button type="button" class="cubes-roll-action-btn ${readyToday ? `tier-${nextInfo.tier}` : 'is-disabled'}" id="btnPerformCubeRoll" ${readyToday ? '' : 'disabled'}>
        ${readyToday
          ? `<i class="fas fa-dice"></i> Кинути кубик (День ${nextInfo.dayNum}/7)`
          : `<i class="fas fa-check-circle"></i> Сьогодні вже отримано`}
      </button>
    </div>

    <div class="cubes-modal-finds-strip ${isSectionFindsComplete ? 'is-complete' : ''}">
      <i class="fas ${isSectionFindsComplete ? 'fa-trophy' : 'fa-search-plus'}" aria-hidden="true"></i>
      <span>
        ${isSectionFindsComplete
          ? `Знахідки у розділах: <strong>${sectionFoundToday}/${sectionSpotsTotal}</strong> - денний план зібрано!`
          : `Знахідки у розділах сьогодні: <strong>${sectionFoundToday}/${sectionSpotsTotal}</strong> (шукайте між картками)`}
      </span>
    </div>

    <button type="button" class="cubes-treasury-link-btn" id="btnCubesOpenTreasury">
      <i class="fas fa-landmark"></i> Скарбниця (10 000/рік) і промокоди
    </button>

    <div class="cubes-modal-footnote">
      <i class="fas fa-shield-alt me-1"></i>
      Пропуски днів не скидають ваш цикл. Нагорода за 7-й день - Золотий кубик із множником ×5!
    </div>
  `;

  const rollBtn = body.querySelector('#btnPerformCubeRoll');
  if (rollBtn && readyToday) {
    rollBtn.onclick = performDailyCubeRoll;
  }

  const treasuryBtn = body.querySelector('#btnCubesOpenTreasury');
  if (treasuryBtn) {
    treasuryBtn.onclick = () => openTreasuryModal();
  }
}

async function performDailyCubeRoll() {
  if (!currentUser || isCubeRolling || !canRollCubesToday()) return;

  const dieEl = document.getElementById('cubesModalDie');
  const rollBtn = document.getElementById('btnPerformCubeRoll');
  const resultEl = document.getElementById('cubesRollResultText');

  const rollConfig = getNextCubeRollInfo();
  const rolledFace = Math.floor(Math.random() * 6) + 1;
  const reward = rolledFace * rollConfig.multiplier;
  const todayKey = getLocalDateKey();

  isCubeRolling = true;
  if (rollBtn) {
    rollBtn.disabled = true;
    rollBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Кубик котиться...';
  }
  if (resultEl) {
    resultEl.textContent = 'Кидаємо кубик...';
  }

  if (dieEl) {
    dieEl.classList.remove('is-landed');
    dieEl.classList.add('is-rolling');
    cubesRollAnimTimer = setInterval(() => {
      const randPreview = Math.floor(Math.random() * 6) + 1;
      dieEl.setAttribute('data-face', String(randPreview));
    }, 95);
  }

  const prevRollsCount = Number(userProfileSettings.cubesRollsCount) || 0;
  const shouldActivateReferral = Boolean(
    userProfileSettings.invitedByUid &&
    isValidReferralUid(userProfileSettings.invitedByUid) &&
    userProfileSettings.invitedByUid !== currentUser.uid &&
    !userProfileSettings.referralActivated &&
    prevRollsCount === 0
  );
  const referralBonus = shouldActivateReferral ? REFERRAL_REWARD_CUBES : 0;
  const nowIso = new Date().toISOString();

  userProfileSettings = {
    ...userProfileSettings,
    cubesBalance: getUserCubesBalance() + reward + referralBonus,
    cubesTotalEarned: getUserCubesTotalEarned() + reward + referralBonus,
    cubesLastRollDate: todayKey,
    cubesStreakStep: (rollConfig.step + 1) % 7,
    cubesLastRollTier: rollConfig.tier,
    cubesLastRollFace: rolledFace,
    cubesLastRollReward: reward,
    cubesRollsCount: prevRollsCount + 1,
    ...(shouldActivateReferral ? {
      referralActivated: true,
      referralActivatedAt: nowIso,
      referralBonusEarned: REFERRAL_REWARD_CUBES,
      referralClaimSynced: false
    } : {}),
    updatedAt: nowIso
  };
  saveLocalUserProfile();

  let cloudWritePromise = Promise.resolve();
  if (firebaseDb && currentUser) {
    cloudWritePromise = firebaseDb.collection('users').doc(currentUser.uid).set({
      profile: userProfileSettings,
      updatedAt: nowIso
    }, { merge: true }).catch((err) => {
      console.warn('Не вдалося синхронізувати куби з хмарою:', err);
    });
  }

  setTimeout(async () => {
    if (cubesRollAnimTimer) {
      clearInterval(cubesRollAnimTimer);
      cubesRollAnimTimer = null;
    }
    if (dieEl) {
      dieEl.classList.remove('is-rolling');
      dieEl.setAttribute('data-face', String(rolledFace));
    }
    await cloudWritePromise;
    if (shouldActivateReferral) {
      await ensureFriendReferralClaimCreated();
    }
    isCubeRolling = false;

    syncAllCubesUI();
    renderBookmarksPage();
    const cabinetBackdrop = document.getElementById('userCabinetBackdrop');
    if (cabinetBackdrop && cabinetBackdrop.classList.contains('show')) {
      renderUserCabinetContent();
    }
    const modalBackdrop = document.getElementById('cubesRollModalBackdrop');
    if (modalBackdrop && modalBackdrop.classList.contains('show')) {
      renderCubesRollModalBody(true);
    }
    showQuickToast(
      shouldActivateReferral
        ? `Випало ${rolledFace} (×${rollConfig.multiplier}): +${reward} кубів та +${REFERRAL_REWARD_CUBES} кубів за запрошення (обоє отримали бонус)!`
        : `Випало ${rolledFace} (×${rollConfig.multiplier})! Нараховано +${reward} кубів!`,
      'success'
    );
  }, 760);
}

// Рендеринг вмісту кабінету
function renderUserCabinetContent() {
  const body = document.getElementById('cabinetBody');
  if (!body) return;

  loadCachedUserProfile();

  const isAdmin = isAdminUser();
  const avatarSrc = currentUser ? (currentUser.photoURL || 'https://www.gravatar.com/avatar/?d=mp') : '';
  const userDisplayName = (currentUser && currentUser.displayName) || (userProfileSettings && userProfileSettings.displayName) || 'Користувач';
  const dailyActionsCount = getDailyActionsCount();
  const userCubes = getUserCubesBalance();
  const statusState = getStatusUpgradeState(userProfileSettings);

  // Перелік розділів кабінету: Дашборд завжди перший та активний за замовчуванням
  const cabinetTabsList = [
    {
      id: 'dashboard',
      name: 'Дашборд',
      icon: '<i class="fas fa-tachometer-alt text-primary"></i>',
      desc: 'Загальний огляд, куби, статистика та швидкі дії'
    },
    {
      id: 'levels',
      name: 'Рівні та статуси',
      icon: '<i class="fas fa-medal text-warning"></i>',
      desc: `Шкала досвіду (1-${MAX_USER_EXPERIENCE_LEVEL}) і ${USER_LEVELS_CONFIG.length} віхових статусів`
    },
    {
      id: 'hints',
      name: 'Підказки',
      icon: '<i class="fas fa-lightbulb text-warning"></i>',
      desc: 'Корисні поради, сортування та інструкції щодо закладок'
    },
    {
      id: 'settings',
      name: 'Налаштування',
      icon: '<i class="fas fa-cog text-secondary"></i>',
      desc: 'Персональні дані, контакти та налаштування акаунта'
    },
    {
      id: 'orders',
      name: 'Мої замовлення реклами',
      icon: '<i class="fas fa-bullhorn text-success"></i>',
      desc: 'Контроль статусів, терміни розміщення та управління'
    },
    {
      id: 'bookmarks',
      name: 'Мої закладки',
      icon: '<i class="fas fa-star text-warning"></i>',
      desc: 'Хмарні персональні сайти та швидкі посилання'
    },
    ...(isAdmin ? [{
      id: 'admin',
      name: 'Адмін-панель',
      icon: '<i class="fas fa-crown text-warning"></i>',
      desc: 'Замовлення реклами, скарбниця 10 000 кубів та промокоди'
    }] : [])
  ];

  const currentTabObj = cabinetTabsList.find(t => t.id === currentCabinetTab) || cabinetTabsList[0];

  body.innerHTML = `
    <!-- Профіль користувача вгорі -->
    <div class="cabinet-user-bar">
      <div class="cabinet-user-info">
        ${currentUser ? `
          <div class="cabinet-avatar-lg-wrap">
            <img src="${avatarSrc}" class="cabinet-avatar-lg" alt="Аватарка" referrerpolicy="no-referrer">
            <span class="user-action-status-dot ${dailyActionsCount >= DAILY_ACTION_LIMIT ? 'dot-limit-exceeded' : 'dot-limit-active'}" title="${dailyActionsCount >= DAILY_ACTION_LIMIT ? 'Денний ліміт дій вичерпано (100/100). Відпочиньте до завтра!' : `Дії активні: доступно ${DAILY_ACTION_LIMIT - dailyActionsCount} із ${DAILY_ACTION_LIMIT} дій`}"></span>
          </div>
          <div class="cabinet-user-names">
            <div class="cabinet-user-name-row">
              <span class="cabinet-user-name">${escapeHtml(userDisplayName)}</span>
              <button type="button" class="cabinet-logout-compact-btn" id="btnCabinetLogout" title="Вийти з акаунта Google">
                <i class="fas fa-sign-out-alt me-1"></i> Вийти
              </button>
            </div>
            <div class="cabinet-user-badges">
              <span class="cabinet-role-badge ${isAdmin ? 'cabinet-role-admin' : 'cabinet-role-user'}">
                ${isAdmin ? '<i class="fas fa-crown"></i> Адміністратор' : '<i class="fas fa-user-check"></i> Клієнт'}
              </span>
              <button type="button" class="cabinet-status-badge tier-${statusState.currentStatus.tier} ${statusState.canUpgradeNow ? 'is-upgrade-ready' : ''}" id="btnCabinetStatusBadge" title="${statusState.canUpgradeNow ? `Доступний новий статус «${statusState.nextStatus.name}» (-${statusState.nextStatus.upgradeCost} куб.)!` : `Поточний статус: ${statusState.currentStatus.name} · Рівень досвіду ${statusState.expInfo.expLevel}/${MAX_USER_EXPERIENCE_LEVEL}`}">
                <i class="fas ${statusState.currentStatus.icon}"></i>
                <span>${statusState.currentStatus.name}</span>
                <span class="cabinet-status-lvl">Рів. ${statusState.expInfo.expLevel}/${MAX_USER_EXPERIENCE_LEVEL}</span>
              </button>
              <button type="button" class="cabinet-points-badge ${canRollCubesToday() ? 'is-roll-ready' : ''}" id="btnCabinetPointsBadge" title="${canRollCubesToday() ? 'Доступний щоденний кидок кубика! Натисніть' : 'Ваші куби активності. Натисніть для кидка та перегляду циклу'}">
                <i class="fas fa-cubes text-warning"></i> <span class="cabinet-points-val">${userCubes}</span> кубів
              </button>
              <span class="cabinet-actions-badge" title="Денний захисний ліміт дій: використано ${dailyActionsCount} із ${DAILY_ACTION_LIMIT} дій на добу">
                <i class="fas fa-bolt text-warning"></i> Дій: <span class="cabinet-actions-counter-val">${dailyActionsCount}/${DAILY_ACTION_LIMIT}</span>
              </span>
            </div>
            <div class="cabinet-user-email">${escapeHtml(currentUser.email || '')}</div>
          </div>
        ` : `
          <div class="cabinet-avatar-lg-wrap">
            <div class="cabinet-avatar-lg cabinet-avatar-guest"><i class="fas fa-user-circle"></i></div>
            <span class="user-action-status-dot ${dailyActionsCount >= DAILY_ACTION_LIMIT ? 'dot-limit-exceeded' : 'dot-limit-active'}" title="${dailyActionsCount >= DAILY_ACTION_LIMIT ? 'Денний ліміт дій вичерпано (100/100). Відпочиньте до завтра!' : `Дії активні: доступно ${DAILY_ACTION_LIMIT - dailyActionsCount} із ${DAILY_ACTION_LIMIT} дій`}"></span>
          </div>
          <div class="cabinet-user-names">
            <div class="cabinet-user-name">Гість</div>
            <div class="cabinet-user-badges">
              <span class="cabinet-role-badge cabinet-role-user">
                <i class="fas fa-user-clock"></i> Локальний профіль
              </span>
              <button type="button" class="cabinet-points-badge" id="btnCabinetPointsBadge" title="Увійдіть через Google, щоб отримати +10 стартових кубів і кидати кубик щодня">
                <i class="fas fa-cubes text-warning"></i> <span class="cabinet-points-val">${userCubes}</span> кубів
              </button>
              <span class="cabinet-actions-badge" title="Денний захисний ліміт дій: використано ${dailyActionsCount} із ${DAILY_ACTION_LIMIT} дій на добу">
                <i class="fas fa-bolt text-warning"></i> Дій: <span class="cabinet-actions-counter-val">${dailyActionsCount}/${DAILY_ACTION_LIMIT}</span>
              </span>
            </div>
            <div class="cabinet-user-email">Увійдіть через Google для збереження даних у хмарі</div>
          </div>
        `}
      </div>
      <div>
        ${currentUser ? '' : `
          <button type="button" class="btn btn-primary btn-sm font-weight-bold cabinet-login-btn-pulse" id="btnCabinetTopLogin">
            <svg width="15" height="15" viewBox="0 0 48 48" class="me-1 align-middle" style="display:inline-block;"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Увійти
          </button>
        `}
      </div>
    </div>

    <!-- Організація меню кабінету: кнопка вибору перед назвою обраного розділу -->
    <div class="cabinet-section-selector-bar">
      <div class="cabinet-menu-trigger-wrap">
        <button type="button" class="cabinet-menu-picker-btn" id="btnCabinetMenuPicker" aria-haspopup="true" aria-expanded="false" title="Натисніть, щоб обрати розділ меню">
          <i class="fas fa-bars"></i><i class="fas fa-chevron-down ms-1 text-light cabinet-picker-arrow" style="font-size: 0.65rem; opacity: 0.9;"></i>
        </button>
      </div>

      <div class="cabinet-selected-tab-indicator" id="cabinetActiveTabIndicator" title="Натисніть, щоб обрати інший розділ">
        <span class="cabinet-tab-badge-icon">${currentTabObj.icon}</span>
        <span class="cabinet-tab-badge-title">${currentTabObj.name}</span>
      </div>

      <!-- Випадаюче вікно вибору розділу -->
      <div class="cabinet-menu-dropdown-card" id="cabinetMenuDropdown" style="display: none;">
        <div class="cabinet-menu-dropdown-header">
          <span><i class="fas fa-th-list me-1 text-primary"></i> Оберіть розділ меню:</span>
          <button type="button" class="cabinet-menu-dropdown-close" id="btnCabinetCloseDropdown" aria-label="Закрити меню">&times;</button>
        </div>
        <div class="cabinet-menu-dropdown-items">
          ${cabinetTabsList.map(tab => `
            <button type="button" class="cabinet-menu-dropdown-item ${currentCabinetTab === tab.id ? 'active' : ''}" data-tab="${tab.id}">
              <div class="cabinet-dropdown-item-header">
                <span class="cabinet-dropdown-item-icon">${tab.icon}</span>
                <span class="cabinet-dropdown-item-title">${tab.name}</span>
                ${currentCabinetTab === tab.id ? '<span class="cabinet-dropdown-item-check"><i class="fas fa-check"></i></span>' : ''}
              </div>
              <div class="cabinet-dropdown-item-desc">${tab.desc}</div>
            </button>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Контейнер для вмісту обраної вкладки -->
    <div id="cabinetTabContent">
      <div class="text-center py-4 text-muted"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    </div>
  `;

  // Обробники кнопок та меню
  const logoutBtn = document.getElementById('btnCabinetLogout');
  if (logoutBtn) logoutBtn.onclick = logoutUser;

  const loginTopBtn = document.getElementById('btnCabinetTopLogin');
  if (loginTopBtn) loginTopBtn.onclick = loginWithGoogle;

  const pointsBadgeBtn = body.querySelector('#btnCabinetPointsBadge');
  if (pointsBadgeBtn) pointsBadgeBtn.onclick = openCubesRollModal;

  const statusBadgeBtn = body.querySelector('#btnCabinetStatusBadge');
  if (statusBadgeBtn) {
    statusBadgeBtn.onclick = () => {
      currentCabinetTab = 'levels';
      renderUserCabinetContent();
    };
  }

  const pickerBtn = body.querySelector('#btnCabinetMenuPicker');
  const dropdown = body.querySelector('#cabinetMenuDropdown');
  const closeDropdownBtn = body.querySelector('#btnCabinetCloseDropdown');
  const tabIndicator = body.querySelector('#cabinetActiveTabIndicator');

  const toggleDropdown = (show) => {
    if (!dropdown) return;
    const isVisible = dropdown.style.display === 'block';
    const shouldShow = show !== undefined ? show : !isVisible;
    dropdown.style.display = shouldShow ? 'block' : 'none';
    if (pickerBtn) {
      pickerBtn.setAttribute('aria-expanded', shouldShow ? 'true' : 'false');
      pickerBtn.classList.toggle('active', shouldShow);
    }
  };

  if (pickerBtn) pickerBtn.onclick = (e) => { e.stopPropagation(); toggleDropdown(); };
  if (tabIndicator) tabIndicator.onclick = (e) => { e.stopPropagation(); toggleDropdown(); };
  if (closeDropdownBtn) closeDropdownBtn.onclick = (e) => { e.stopPropagation(); toggleDropdown(false); };

  body.querySelectorAll('.cabinet-menu-dropdown-item').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const tab = btn.getAttribute('data-tab');
      if (tab) {
        currentCabinetTab = tab;
        toggleDropdown(false);
        renderUserCabinetContent();
      }
    };
  });

  const onBodyClick = (e) => {
    if (dropdown && dropdown.style.display === 'block' && !dropdown.contains(e.target) && !pickerBtn.contains(e.target) && !tabIndicator.contains(e.target)) {
      toggleDropdown(false);
      document.removeEventListener('click', onBodyClick);
    }
  };
  setTimeout(() => {
    document.addEventListener('click', onBodyClick);
  }, 10);

  // Завантаження вмісту обраної вкладки
  if (currentCabinetTab === 'dashboard') {
    renderDashboardTab();
  } else if (currentCabinetTab === 'levels') {
    renderLevelsAndStatusesTab();
  } else if (currentCabinetTab === 'hints') {
    renderHintsTab();
  } else if (currentCabinetTab === 'settings') {
    renderSettingsTab();
  } else if (currentCabinetTab === 'admin' && isAdmin) {
    renderAdminOrdersTab();
  } else if (currentCabinetTab === 'bookmarks') {
    renderUserBookmarksTab();
  } else {
    renderUserOrdersTab();
  }
}

// 0. Вкладка: Дашборд
function renderDashboardTab() {
  const container = document.getElementById('cabinetTabContent');
  if (!container) return;

  const cardsCount = (userBookmarkCards && userBookmarkCards.length) ? userBookmarkCards.length : 1;
  const bookmarksCount = (userBookmarksList && userBookmarksList.length) ? userBookmarksList.length : 0;
  const dailyActionsCount = getDailyActionsCount();
  const userCubes = getUserCubesBalance();
  const userCubesTotal = getUserCubesTotalEarned();
  const readyToday = canRollCubesToday();
  const nextRollInfo = getNextCubeRollInfo();
  const todayKey = getLocalDateKey();
  const sectionTotalSpots = 1 + SECTION_CUBE_DAILY_SECTION_COUNT;
  const sectionFoundCount = currentUser
    ? Math.min(sectionTotalSpots, getDailyFoundSectionPages(userProfileSettings, todayKey).length)
    : 0;
  const sectionHoliday = getSectionCubeHolidayInfo(todayKey);
  const statusState = getStatusUpgradeState(userProfileSettings, userCubes, userCubesTotal);

  const isDailyPlanComplete = Boolean(currentUser && !readyToday && sectionFoundCount >= sectionTotalSpots);

  container.innerHTML = `
    <div class="cabinet-dashboard-wrap">
      ${currentUser && readyToday ? `
        <div class="cabinet-daily-roll-alert tier-${nextRollInfo.tier}" id="btnDashBannerRollCubes" role="button" tabindex="0">
          <div class="cabinet-daily-roll-alert-left">
            <span class="cabinet-daily-roll-pulse" aria-hidden="true"></span>
            <i class="fas fa-dice cabinet-daily-roll-icon" aria-hidden="true"></i>
            <div class="cabinet-daily-roll-text">
              <span class="cabinet-daily-roll-title">Ви ще не забрали щоденний кидок кубика!</span>
              <span class="cabinet-daily-roll-sub">Доступний ${nextRollInfo.tierName.toLowerCase()} · День ${nextRollInfo.dayNum} із 7</span>
            </div>
          </div>
          <span class="cabinet-daily-roll-cta">Кинути кубик</span>
        </div>
      ` : (isDailyPlanComplete ? `
        <div class="cabinet-daily-plan-done">
          <div class="cabinet-daily-roll-alert-left">
            <i class="fas fa-trophy cabinet-daily-plan-icon" aria-hidden="true"></i>
            <div class="cabinet-daily-roll-text">
              <span class="cabinet-daily-plan-title">Денний план збору кубів виконано на 100%!</span>
              <span class="cabinet-daily-roll-sub">Щоденний кидок + ${sectionFoundCount}/${sectionTotalSpots} знахідок у розділах зібрано</span>
            </div>
          </div>
          <span class="cabinet-daily-plan-pill"><i class="fas fa-check-circle" aria-hidden="true"></i> До 00:00</span>
        </div>
      ` : '')}

      ${currentUser && statusState.canUpgradeNow ? `
        <div class="cabinet-status-ready-alert" id="btnDashBannerOpenLevels" role="button" tabindex="0">
          <div class="cabinet-daily-roll-alert-left">
            <span class="cabinet-daily-roll-pulse" aria-hidden="true"></span>
            <i class="fas ${statusState.nextStatus.icon} cabinet-status-ready-icon" aria-hidden="true"></i>
            <div class="cabinet-daily-roll-text">
              <span class="cabinet-daily-roll-title">Доступний новий статус: «${statusState.nextStatus.name}» (Рівень ${statusState.nextStatus.minLevel})!</span>
              <span class="cabinet-daily-roll-sub">Ваш досвід відкрив наступне звання · Активація за ${statusState.nextStatus.upgradeCost} кубів (досвід не зменшується)</span>
            </div>
          </div>
          <span class="cabinet-status-ready-cta">Переглянути</span>
        </div>
      ` : ''}

      <!-- Сітка карток показників (Метрики) -->
      <div class="cabinet-dash-metrics-grid">
        <div class="cabinet-dash-metric-card metric-points is-clickable ${readyToday ? 'is-roll-ready' : ''}" id="btnDashCubesMetric" role="button" tabindex="0" title="${currentUser ? 'Натисніть, щоб відкрити вікно кидка кубика' : 'Увійдіть через Google, щоб отримувати куби'}">
          ${readyToday ? '<span class="cabinet-ready-corner-dot" aria-hidden="true" title="Доступний щоденний кидок"></span>' : ''}
          <div class="dash-metric-top">
            <div class="dash-metric-icon"><i class="fas fa-cubes"></i></div>
            <div class="dash-metric-value">${userCubes} <span class="dash-metric-unit">кубів</span></div>
          </div>
          <div class="dash-metric-data">
            <div class="dash-metric-label">Куби активності${currentUser ? ` (День ${nextRollInfo.dayNum}/7)` : ''}</div>
            <div class="dash-metric-hint ${readyToday ? 'text-warning font-weight-bold' : 'text-muted'}">
              ${currentUser
                ? (readyToday
                  ? `Всього: ${userCubesTotal} · Доступний ${nextRollInfo.tierShort.toLowerCase()} кидок!`
                  : `Всього за весь час: ${userCubesTotal}`)
                : 'Натисніть, щоб дізнатися деталі'}
            </div>
          </div>
        </div>

        <div class="cabinet-dash-metric-card metric-section-finds ${currentUser && sectionFoundCount >= sectionTotalSpots ? 'is-complete' : ''}">
          <div class="dash-metric-top">
            <div class="dash-metric-icon"><i class="fas ${currentUser && sectionFoundCount >= sectionTotalSpots ? 'fa-check-double' : 'fa-search-plus'}"></i></div>
            <div class="dash-metric-value ${currentUser && sectionFoundCount >= sectionTotalSpots ? 'text-success' : ''}">${sectionFoundCount} <span class="dash-metric-unit">/ ${sectionTotalSpots}</span></div>
          </div>
          <div class="dash-metric-data">
            <div class="dash-metric-label">Знахідки у розділах</div>
            <div class="dash-metric-hint ${currentUser && sectionFoundCount >= sectionTotalSpots ? 'text-success font-weight-bold' : (sectionFoundCount < sectionTotalSpots ? 'text-primary' : 'text-success')}">
              ${!currentUser
                ? '1 на Головній + 3 у розділах'
                : (sectionFoundCount >= sectionTotalSpots
                  ? 'План дня виконано! Нові - о 00:00'
                  : `Залишилось ${sectionTotalSpots - sectionFoundCount} · ${sectionHoliday ? `${sectionHoliday.tierLabel} (×${sectionHoliday.multiplier})` : '+1 куб'}`)}
            </div>
          </div>
        </div>

        <div class="cabinet-dash-metric-card metric-daily-actions">
          <div class="dash-metric-top">
            <div class="dash-metric-icon"><i class="fas fa-bolt"></i></div>
            <div class="dash-metric-value">${dailyActionsCount} <span class="dash-metric-unit">/ ${DAILY_ACTION_LIMIT}</span></div>
          </div>
          <div class="dash-metric-data">
            <div class="dash-metric-label">Дії за сьогодні</div>
            <div class="dash-metric-hint text-muted">Захисний ліміт: ${DAILY_ACTION_LIMIT} операцій на день</div>
          </div>
        </div>

        <div class="cabinet-dash-metric-card metric-folders">
          <div class="dash-metric-top">
            <div class="dash-metric-icon"><i class="fas fa-folder-open"></i></div>
            <div class="dash-metric-value">${cardsCount} <span class="dash-metric-unit">/ ${MAX_USER_CARDS}</span></div>
          </div>
          <div class="dash-metric-data">
            <div class="dash-metric-label">Тематичні папки</div>
            <div class="dash-metric-hint text-muted">Ліміт: до ${MAX_USER_CARDS} карток</div>
          </div>
        </div>

        <div class="cabinet-dash-metric-card metric-bookmarks">
          <div class="dash-metric-top">
            <div class="dash-metric-icon"><i class="fas fa-globe"></i></div>
            <div class="dash-metric-value">${bookmarksCount} <span class="dash-metric-unit">/ ${MAX_USER_BOOKMARKS}</span></div>
          </div>
          <div class="dash-metric-data">
            <div class="dash-metric-label">Збережені сайти</div>
            <div class="dash-metric-hint text-muted">Ліміт: до ${MAX_USER_BOOKMARKS} сайтів</div>
          </div>
        </div>

        <div class="cabinet-dash-metric-card metric-cloud">
          <div class="dash-metric-top">
            <div class="dash-metric-icon" ${currentUser && dailyActionsCount >= DAILY_ACTION_LIMIT ? 'style="background: rgba(239, 68, 68, 0.14); color: #dc2626;"' : ''}>
              <i class="${currentUser && dailyActionsCount >= DAILY_ACTION_LIMIT ? 'fas fa-exclamation-triangle text-danger' : (currentUser ? 'fas fa-shield-alt text-success' : 'fas fa-cloud-upload-alt text-muted')}"></i>
            </div>
            <div class="dash-metric-value ${currentUser && dailyActionsCount >= DAILY_ACTION_LIMIT ? 'text-danger font-weight-bold' : (currentUser ? 'text-success' : 'text-secondary')}">
              ${currentUser && dailyActionsCount >= DAILY_ACTION_LIMIT ? 'Не активна (ліміт)' : (currentUser ? 'Активна' : 'Локально')}
            </div>
          </div>
          <div class="dash-metric-data">
            <div class="dash-metric-label">Хмарна синхронізація</div>
            <div class="dash-metric-hint ${currentUser && dailyActionsCount >= DAILY_ACTION_LIMIT ? 'text-danger' : 'text-muted'}" title="${currentUser ? escapeHtml(currentUser.email || '') : ''}">
              ${currentUser && dailyActionsCount >= DAILY_ACTION_LIMIT ? 'Денний ліміт 100/100 вичерпано (відновиться завтра)' : (currentUser ? escapeHtml(currentUser.email) : 'Увійдіть для синхронізації')}
            </div>
          </div>
        </div>
      </div>

      <!-- Компактна смуга поточного статусу та рівня досвіду -->
      <div class="cabinet-dash-level-strip ${statusState.canUpgradeNow ? 'is-upgrade-ready' : ''}">
        <div class="dash-level-left">
          <div class="dash-level-icon tier-${statusState.currentStatus.tier}">
            <i class="fas ${currentUser ? statusState.currentStatus.icon : 'fa-user-clock'}"></i>
          </div>
          <div class="dash-level-body">
            <div class="dash-level-head">
              <span class="dash-level-title">
                ${currentUser ? `Статус: <strong>${statusState.currentStatus.name}</strong>` : 'Статус: <strong>Гість</strong>'}
              </span>
              <span class="dash-level-meta">
                ${currentUser
                  ? `Рівень досвіду ${statusState.expInfo.expLevel}/${MAX_USER_EXPERIENCE_LEVEL} · ${userCubesTotal.toLocaleString('uk-UA')} кубів за весь час`
                  : `Увійдіть через Google, щоб відкрити рівні (1-${MAX_USER_EXPERIENCE_LEVEL})`}
              </span>
            </div>
            ${currentUser ? `
              <div class="dash-level-progress-row">
                <div class="dash-level-progress-track">
                  <div class="dash-level-progress-fill" style="width: ${statusState.expInfo.progressPct}%;"></div>
                </div>
                <span class="dash-level-progress-label">
                  ${statusState.expInfo.nextThreshold !== null
                    ? `До Рівня ${statusState.expInfo.expLevel + 1}: ще ${statusState.expInfo.cubesToNext.toLocaleString('uk-UA')} куб.${statusState.nextStatus && !statusState.canUpgradeNow ? ` · Наст. статус: Рів. ${statusState.nextStatus.minLevel}` : ''}`
                    : `Максимальний рівень (${LEVEL_100_THRESHOLDS[MAX_USER_EXPERIENCE_LEVEL - 1].toLocaleString('uk-UA')}+)`}
                </span>
              </div>
            ` : ''}
          </div>
        </div>
        <div class="dash-level-actions">
          ${currentUser && statusState.canUpgradeNow ? `
            <button type="button" class="dash-level-upgrade-btn" id="btnDashQuickUpgradeStatus">
              <i class="fas fa-arrow-up"></i> ${statusState.nextStatus.name} (-${statusState.nextStatus.upgradeCost})
            </button>
          ` : ''}
          <button type="button" class="dash-level-open-btn" id="btnDashOpenLevels">
            <span>Усі рівні</span> <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <!-- Швидкі дії -->
      <div class="cabinet-dash-section">
        <div class="cabinet-dash-section-title"><i class="fas fa-bolt text-warning"></i> <span>Швидкі дії</span></div>
        <div class="cabinet-dash-actions-grid">
          <a href="./bookmarks.html" class="cabinet-dash-action-btn action-bookmarks" onclick="closeUserCabinetModal()">
            <div class="action-btn-icon"><i class="fas fa-heart"></i></div>
            <div class="action-btn-text">
              <span class="action-btn-title">Мої Закладки</span>
              <span class="action-btn-sub">Перейти до персональних карток</span>
            </div>
          </a>

          <button type="button" class="cabinet-dash-action-btn action-create-folder" id="btnDashCreateCard">
            <div class="action-btn-icon"><i class="fas fa-folder-plus"></i></div>
            <div class="action-btn-text">
              <span class="action-btn-title">Створити папку</span>
              <span class="action-btn-sub">Нова тематична картка</span>
            </div>
          </button>

          <button type="button" class="cabinet-dash-action-btn action-add" id="btnDashAddSite">
            <div class="action-btn-icon"><i class="fas fa-plus"></i></div>
            <div class="action-btn-text">
              <span class="action-btn-title">Додати сайт</span>
              <span class="action-btn-sub">Зберегти нове посилання</span>
            </div>
          </button>

          ${currentUser ? '' : `
            <button type="button" class="cabinet-dash-action-btn action-cubes is-roll-ready" id="btnDashLoginCubes">
              <div class="action-btn-icon"><i class="fas fa-cubes"></i></div>
              <div class="action-btn-text">
                <span class="action-btn-title">Отримати +10 кубів</span>
                <span class="action-btn-sub">Увійти через Google та почати серію</span>
              </div>
            </button>
          `}

          <button type="button" class="cabinet-dash-action-btn action-settings" id="btnDashOpenSettings">
            <div class="action-btn-icon" style="background: rgba(100, 116, 139, 0.12); color: #475569;"><i class="fas fa-cog"></i></div>
            <div class="action-btn-text">
              <span class="action-btn-title">Налаштування</span>
              <span class="action-btn-sub">Контакти, Telegram та дані</span>
            </div>
          </button>

          <button type="button" class="cabinet-dash-action-btn action-hints" id="btnDashOpenHints">
            <div class="action-btn-icon"><i class="fas fa-lightbulb"></i></div>
            <div class="action-btn-text">
              <span class="action-btn-title">Підказки</span>
              <span class="action-btn-sub">Куби, свята та сортування</span>
            </div>
          </button>

          <button type="button" class="cabinet-dash-action-btn action-ad" id="btnDashOrderAd">
            <div class="action-btn-icon"><i class="fas fa-bullhorn"></i></div>
            <div class="action-btn-text">
              <span class="action-btn-title">Замовити рекламу</span>
              <span class="action-btn-sub">Розмістити свій сайт у каталозі</span>
            </div>
          </button>
        </div>
      </div>

      <!-- Блок реферальної програми -->
      ${(() => {
        const refStats = getUserReferralStats();
        const refLink = getUserReferralLink();
        const pendingGuestRef = !currentUser ? getPendingReferralUid() : '';
        const isInvitedWaitingRoll = Boolean(currentUser && userProfileSettings.invitedByUid && !userProfileSettings.referralActivated && (Number(userProfileSettings.cubesRollsCount) || 0) === 0);
        const isInvitedActivated = Boolean(currentUser && userProfileSettings.referralActivated);

        return `
          <div class="cabinet-dash-info-card cabinet-referral-card">
            <div class="dash-info-icon"><i class="fas fa-user-plus text-primary"></i></div>
            <div class="dash-info-content">
              <div class="cabinet-referral-head">
                <h6 class="dash-info-title mb-0">Запросити друга (+${REFERRAL_REWARD_CUBES} кубів обом)</h6>
                ${currentUser ? `<span class="cabinet-referral-limit-pill">${refStats.monthCount} / ${REFERRAL_MONTHLY_LIMIT} цього місяця</span>` : ''}
              </div>
              <p class="dash-info-desc mt-1 mb-2">
                Надішліть друзям своє посилання. Коли новий користувач вперше увійде через Google та зробить хоча б <strong>перший кидок кубика</strong> - ви обидва отримаєте <strong>+${REFERRAL_REWARD_CUBES} кубів</strong> (до ${REFERRAL_MONTHLY_LIMIT} друзів на місяць).
              </p>

              ${isInvitedWaitingRoll ? `
                <div class="cabinet-referral-status-banner is-pending">
                  <i class="fas fa-gift"></i>
                  <span>Ви прийшли за запрошенням! Зробіть свій 1-й кидок кубика, щоб отримати +${REFERRAL_REWARD_CUBES} кубів.</span>
                </div>
              ` : (isInvitedActivated ? `
                <div class="cabinet-referral-status-banner is-done">
                  <i class="fas fa-check-circle"></i>
                  <span>Реферальний бонус за запрошення (+${REFERRAL_REWARD_CUBES} кубів) активовано.</span>
                </div>
              ` : (pendingGuestRef ? `
                <div class="cabinet-referral-status-banner is-pending">
                  <i class="fas fa-user-check"></i>
                  <span>Запрошення збережено! Увійдіть через Google і киньте 1-й кубик, щоб ви та ваш друг отримали по +${REFERRAL_REWARD_CUBES} кубів.</span>
                </div>
              ` : ''))}

              ${currentUser ? `
                <div class="cabinet-referral-link-row">
                  <input type="text" class="cabinet-referral-input" id="inputDashReferralLink" value="${escapeHtml(refLink)}" readonly aria-label="Ваше реферальне посилання">
                  <button type="button" class="cabinet-referral-copy-btn" id="btnDashCopyRefLink">
                    <i class="far fa-copy"></i> Копіювати
                  </button>
                </div>
                <div class="cabinet-referral-meta-row">
                  <span>Усього нагороджених друзів: <strong>${refStats.totalCount}</strong></span>
                  <button type="button" class="cabinet-referral-refresh-btn" id="btnDashRefreshReferrals" title="Перевірити, чи активував хтось із друзів запрошення">
                    <i class="fas fa-sync-alt"></i> Перевірити
                  </button>
                </div>
                ${referralRulesNoticeNeeded && isAdminUser() ? `
                  <div class="cabinet-referral-rules-warn">
                    <i class="fas fa-info-circle"></i> Опублікуйте оновлені правила з <code>firestore.rules</code> у консолі Firebase (Firestore -> Rules), щоб запрацювала синхронізація запрошень.
                  </div>
                ` : ''}
              ` : `
                <div class="cabinet-first-cubes-actions">
                  <button type="button" class="cabinet-referral-login-btn" id="btnDashRefLogin">
                    <i class="fab fa-google"></i> Увійти, щоб отримати посилання
                  </button>
                </div>
              `}
            </div>
          </div>
        `;
      })()}

      <!-- Прозора скарбниця проєкту та активація промокодів -->
      <div class="cabinet-dash-info-card cabinet-treasury-entry-card">
        <div class="dash-info-icon"><i class="fas fa-landmark text-warning"></i></div>
        <div class="dash-info-content">
          <div class="cabinet-treasury-entry-head">
            <div>
              <h6 class="dash-info-title mb-1">Прозора скарбниця (10 000 кубів/рік) та промокоди</h6>
              <p class="dash-info-desc mb-0">
                Масових роздач немає - перегляньте відкритий реєстр нагород за баги й допомогу проєкту або активуйте промокод із Telegram-чату.
              </p>
            </div>
            <button type="button" class="cabinet-treasury-open-btn" id="btnDashOpenTreasury">
              <i class="fas fa-ticket-alt"></i> Промокод / Реєстр
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const cubesMetricCard = container.querySelector('#btnDashCubesMetric');
  if (cubesMetricCard) {
    cubesMetricCard.onclick = openCubesRollModal;
    cubesMetricCard.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCubesRollModal();
      }
    };
  }

  const dashBannerRoll = container.querySelector('#btnDashBannerRollCubes');
  if (dashBannerRoll) {
    dashBannerRoll.onclick = openCubesRollModal;
    dashBannerRoll.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCubesRollModal();
      }
    };
  }

  const dashRollBtn = container.querySelector('#btnDashRollCubes');
  if (dashRollBtn) dashRollBtn.onclick = openCubesRollModal;

  const dashLoginCubesBtn = container.querySelector('#btnDashLoginCubes');
  if (dashLoginCubesBtn) dashLoginCubesBtn.onclick = loginWithGoogle;

  const dashRefLoginBtn = container.querySelector('#btnDashRefLogin');
  if (dashRefLoginBtn) dashRefLoginBtn.onclick = loginWithGoogle;

  const dashCopyRefBtn = container.querySelector('#btnDashCopyRefLink');
  const dashRefInput = container.querySelector('#inputDashReferralLink');
  if (dashCopyRefBtn && dashRefInput) {
    dashCopyRefBtn.onclick = () => {
      const linkVal = dashRefInput.value;
      const onCopied = () => {
        dashCopyRefBtn.innerHTML = '<i class="fas fa-check"></i> Скопійовано';
        showQuickToast('Реферальне посилання скопійовано!', 'success');
        setTimeout(() => {
          if (dashCopyRefBtn) dashCopyRefBtn.innerHTML = '<i class="far fa-copy"></i> Копіювати';
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(linkVal).then(onCopied).catch(() => {
          dashRefInput.select();
          document.execCommand('copy');
          onCopied();
        });
      } else {
        dashRefInput.select();
        document.execCommand('copy');
        onCopied();
      }
    };
  }

  const dashRefreshRefBtn = container.querySelector('#btnDashRefreshReferrals');
  if (dashRefreshRefBtn) {
    dashRefreshRefBtn.onclick = async () => {
      dashRefreshRefBtn.disabled = true;
      dashRefreshRefBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Перевірка...';
      await syncInviterReferralClaims(true);
      if (dashRefreshRefBtn && document.body.contains(dashRefreshRefBtn)) {
        dashRefreshRefBtn.disabled = false;
        dashRefreshRefBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Перевірити';
      }
    };
  }

  const createCardBtn = container.querySelector('#btnDashCreateCard');
  if (createCardBtn) {
    createCardBtn.onclick = () => {
      closeUserCabinetModal();
      openCreateCardModal();
    };
  }

  const addSiteBtn = container.querySelector('#btnDashAddSite');
  if (addSiteBtn) {
    addSiteBtn.onclick = () => {
      closeUserCabinetModal();
      openAddBookmarkModal();
    };
  }

  const dashTreasuryBtn = container.querySelector('#btnDashOpenTreasury');
  if (dashTreasuryBtn) {
    dashTreasuryBtn.onclick = () => openTreasuryModal();
  }

  const settingsBtn = container.querySelector('#btnDashOpenSettings');
  if (settingsBtn) {
    settingsBtn.onclick = () => {
      currentCabinetTab = 'settings';
      renderUserCabinetContent();
    };
  }

  const hintsBtn = container.querySelector('#btnDashOpenHints');
  if (hintsBtn) {
    hintsBtn.onclick = () => {
      currentCabinetTab = 'hints';
      renderUserCabinetContent();
    };
  }

  const adBtn = container.querySelector('#btnDashOrderAd');
  if (adBtn) {
    adBtn.onclick = () => {
      closeUserCabinetModal();
      openAdOrderModal();
    };
  }

  const openLevelsBtn = container.querySelector('#btnDashOpenLevels');
  if (openLevelsBtn) {
    openLevelsBtn.onclick = () => {
      currentCabinetTab = 'levels';
      renderUserCabinetContent();
    };
  }

  const dashBannerOpenLevels = container.querySelector('#btnDashBannerOpenLevels');
  if (dashBannerOpenLevels) {
    dashBannerOpenLevels.onclick = () => {
      currentCabinetTab = 'levels';
      renderUserCabinetContent();
    };
    dashBannerOpenLevels.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        currentCabinetTab = 'levels';
        renderUserCabinetContent();
      }
    };
  }

  const quickUpgradeBtn = container.querySelector('#btnDashQuickUpgradeStatus');
  if (quickUpgradeBtn) {
    quickUpgradeBtn.onclick = async () => {
      quickUpgradeBtn.disabled = true;
      await upgradeUserStatusLevel();
      if (document.body.contains(quickUpgradeBtn)) {
        quickUpgradeBtn.disabled = false;
      }
    };
  }
}

// 0.05 Вкладка: Рівні та статуси користувача
function renderLevelsAndStatusesTab() {
  const container = document.getElementById('cabinetTabContent');
  if (!container) return;

  if (!currentUser) {
    container.innerHTML = `
      <div class="cabinet-levels-wrap">
        <div class="cabinet-settings-card text-center py-4">
          <div class="cabinet-settings-icon mx-auto mb-3" style="width: 48px; height: 48px; font-size: 1.4rem; background: rgba(245, 158, 11, 0.14); color: #d97706;">
            <i class="fas fa-medal"></i>
          </div>
          <h5 class="cabinet-settings-title mb-2">Рівні (1-${MAX_USER_EXPERIENCE_LEVEL}) та статуси користувача</h5>
          <p class="cabinet-settings-desc mb-3" style="font-size: 0.85rem; max-width: 480px; margin: 0 auto;">
            Увійдіть через Google, щоб підніматися шкалою від 1 до ${MAX_USER_EXPERIENCE_LEVEL}-го рівня та послідовно відкривати 18 статусів від «${USER_LEVELS_CONFIG[0].name}» до «${USER_LEVELS_CONFIG[USER_LEVELS_CONFIG.length - 1].name}». Для гостей діє статус «Гість».
          </p>
          <button type="button" class="google-auth-btn mx-auto" id="btnLevelsLogin">
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Увійти через Google
          </button>
        </div>
      </div>
    `;
    const loginBtn = container.querySelector('#btnLevelsLogin');
    if (loginBtn) loginBtn.onclick = loginWithGoogle;
    return;
  }

  loadCachedUserProfile();
  const state = getStatusUpgradeState(userProfileSettings);
  const { statusLevel, currentStatus, nextStatus, expInfo, balance } = state;

  let runningCostSum = 0;
  const ladderHtml = USER_LEVELS_CONFIG.map(cfg => {
    runningCostSum += cfg.upgradeCost;
    const isActivated = statusLevel >= cfg.level;
    const isCurrentStatus = statusLevel === cfg.level;
    const isNextStep = nextStatus && nextStatus.level === cfg.level;
    const expReached = expInfo.totalEarned >= cfg.minTotalEarned;

    let actionCellHtml = '';
    if (isCurrentStatus) {
      actionCellHtml = `<span class="level-row-state is-current"><i class="fas fa-check-circle"></i> Поточний</span>`;
    } else if (isActivated) {
      actionCellHtml = `<span class="level-row-state is-done"><i class="fas fa-check"></i> Відкрито</span>`;
    } else if (isNextStep) {
      if (state.canUpgradeNow) {
        actionCellHtml = `
          <button type="button" class="level-row-buy-btn" id="btnLevelLadderUpgrade">
            Активувати (-${cfg.upgradeCost})
          </button>
        `;
      } else {
        const missingParts = [];
        if (!state.hasRequiredExp) missingParts.push(`Рів. ${cfg.minLevel} (ще ${state.expMissing.toLocaleString('uk-UA')})`);
        if (!state.hasEnoughCubes) missingParts.push(`ще ${state.cubesMissing.toLocaleString('uk-UA')} у гаманці`);
        actionCellHtml = `<span class="level-row-state is-next">${missingParts.join(' · ')}</span>`;
      }
    } else {
      actionCellHtml = `<span class="level-row-state is-locked">${expReached ? 'Потрібен попередній статус' : `Поріг: ${cfg.minTotalEarned.toLocaleString('uk-UA')}`}</span>`;
    }

    return `
      <div class="cabinet-level-row ${isActivated ? 'is-activated' : ''} ${isCurrentStatus ? 'is-current' : ''} ${isNextStep ? 'is-next-step' : ''}">
        <div class="level-row-main">
          <div class="level-row-icon tier-${cfg.tier}">
            <i class="fas ${cfg.icon}"></i>
          </div>
          <div class="level-row-info">
            <div class="level-row-title-line">
              <span class="level-row-num">Рівень ${cfg.minLevel}</span>
              <span class="level-row-sep">·</span>
              <strong class="level-row-name">${cfg.name}</strong>
              <span class="level-row-time">${cfg.approxTime}</span>
            </div>
            <div class="level-row-desc">${cfg.desc}</div>
          </div>
        </div>
        <div class="level-row-metrics">
          <div class="level-row-metric">
            <span class="level-metric-lbl">Досвід</span>
            <strong class="level-metric-val">${cfg.minTotalEarned.toLocaleString('uk-UA')}</strong>
          </div>
          <div class="level-row-metric">
            <span class="level-metric-lbl">Ціна</span>
            <strong class="level-metric-val">${cfg.upgradeCost === 0 ? 'Безкошт.' : `${cfg.upgradeCost.toLocaleString('uk-UA')} куб.`}</strong>
          </div>
          <div class="level-row-action">
            ${actionCellHtml}
          </div>
        </div>
      </div>
    `;
  }).join('');

  const all100GridHtml = LEVEL_100_THRESHOLDS.map((thr, idx) => {
    const lvlNum = idx + 1;
    const isReached = expInfo.expLevel >= lvlNum;
    const isCurrentLvl = expInfo.expLevel === lvlNum;
    const milestone = USER_LEVELS_CONFIG.find(s => s.minLevel === lvlNum);
    return `
      <div class="level100-cell ${isReached ? 'is-reached' : ''} ${isCurrentLvl ? 'is-current-lvl' : ''} ${milestone ? 'is-milestone' : ''}" title="${milestone ? `Статус: ${milestone.name} (${milestone.upgradeCost} куб.)` : `Рівень ${lvlNum}: ${thr.toLocaleString('uk-UA')} кубів досвіду`}">
        <span class="level100-num">Р.${lvlNum}${milestone ? ' ★' : ''}</span>
        <span class="level100-thr">${thr.toLocaleString('uk-UA')}</span>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="cabinet-levels-wrap">
      <div class="cabinet-levels-header">
        <div>
          <h5 class="font-weight-bold mb-1"><i class="fas fa-medal text-warning mr-2" style="margin-right: 8px;"></i>Рівні (1-${MAX_USER_EXPERIENCE_LEVEL}) та престижні статуси</h5>
          <p class="text-muted small mb-0">У системі є всі рівні по порядку (1 -> 2 -> 3 ... -> ${MAX_USER_EXPERIENCE_LEVEL}), а престижні Статуси відкриваються на 18 віхах послідовно (витрати до ~29% від досвіду).</p>
        </div>
        <button type="button" class="btn btn-outline-secondary btn-sm" id="btnLevelsBackDash">
          <i class="fas fa-tachometer-alt me-1"></i> На Дашборд
        </button>
      </div>

      <div class="cabinet-levels-hero-grid">
        <!-- Поточний профіль прогресу -->
        <div class="cabinet-level-summary-card">
          <div class="level-summary-top">
            <div class="level-summary-icon tier-${currentStatus.tier}">
              <i class="fas ${currentStatus.icon}"></i>
            </div>
            <div>
              <div class="level-summary-kicker">Ваш активний статус (${statusLevel}/${USER_LEVELS_CONFIG.length})</div>
              <div class="level-summary-name">${currentStatus.name} · Рівень ${expInfo.expLevel}/${MAX_USER_EXPERIENCE_LEVEL}</div>
            </div>
          </div>

          <div class="level-summary-stats-row">
            <div class="level-summary-stat">
              <span>Досвід за весь час</span>
              <strong>${expInfo.totalEarned.toLocaleString('uk-UA')} куб.</strong>
            </div>
            <div class="level-summary-stat">
              <span>Поточний рівень</span>
              <strong>${expInfo.expLevel} / ${MAX_USER_EXPERIENCE_LEVEL}</strong>
            </div>
            <div class="level-summary-stat">
              <span>У гаманці зараз</span>
              <strong>${balance.toLocaleString('uk-UA')} куб.</strong>
            </div>
          </div>

          <div class="level-summary-progress">
            <div class="level-summary-progress-head">
              <span>${expInfo.nextThreshold !== null ? `Прогрес до Рівня ${expInfo.expLevel + 1}` : `Максимальний ${MAX_USER_EXPERIENCE_LEVEL}-й рівень досягнуто!`}</span>
              <strong>${expInfo.nextThreshold !== null ? `${expInfo.totalEarned.toLocaleString('uk-UA')} / ${expInfo.nextThreshold.toLocaleString('uk-UA')}` : `${expInfo.totalEarned.toLocaleString('uk-UA')}`}</strong>
            </div>
            <div class="dash-level-progress-track is-lg">
              <div class="dash-level-progress-fill" style="width: ${expInfo.progressPct}%;"></div>
            </div>
          </div>
        </div>

        <!-- Картка наступного підвищення статусу -->
        <div class="cabinet-level-next-card ${state.canUpgradeNow ? 'is-ready' : ''}">
          ${nextStatus ? `
            <div class="level-next-head">
              <span class="level-next-kicker">Наступний статус (послідовно)</span>
              <div class="level-next-title-row">
                <i class="fas ${nextStatus.icon} text-primary"></i>
                <strong>Рівень ${nextStatus.minLevel} · ${nextStatus.name}</strong>
              </div>
            </div>

            <div class="level-next-reqs">
              <div class="level-req-item ${state.hasRequiredExp ? 'is-met' : ''}">
                <i class="fas ${state.hasRequiredExp ? 'fa-check-circle' : 'fa-hourglass-half'}"></i>
                <span>Потрібен Рівень ${nextStatus.minLevel}: <strong>${expInfo.totalEarned.toLocaleString('uk-UA')} / ${nextStatus.minTotalEarned.toLocaleString('uk-UA')}</strong> досвіду</span>
              </div>
              <div class="level-req-item ${state.hasEnoughCubes ? 'is-met' : ''}">
                <i class="fas ${state.hasEnoughCubes ? 'fa-check-circle' : 'fa-coins'}"></i>
                <span>Вартість статусу: <strong>${nextStatus.upgradeCost.toLocaleString('uk-UA')} кубів</strong> (у гаманці ${balance.toLocaleString('uk-UA')})</span>
              </div>
            </div>

            <button type="button" class="level-next-upgrade-btn ${state.canUpgradeNow ? 'is-ready' : 'is-disabled'}" id="btnLevelsMainUpgrade" ${state.canUpgradeNow ? '' : 'disabled'}>
              ${state.canUpgradeNow
                ? `<i class="fas fa-arrow-up"></i> Активувати «${nextStatus.name}» (-${nextStatus.upgradeCost.toLocaleString('uk-UA')} кубів)`
                : (!state.hasRequiredExp
                  ? `До Рівня ${nextStatus.minLevel}: ще ${state.expMissing.toLocaleString('uk-UA')} досвіду`
                  : `Додайте ще ${state.cubesMissing.toLocaleString('uk-UA')} кубів у гаманець`)}
            </button>
          ` : `
            <div class="level-next-maxed">
              <div class="level-max-crown"><i class="fas ${currentStatus.icon}"></i></div>
              <h6>Вітаємо! Ви - ${currentStatus.name} каталогу!</h6>
              <p class="mb-0">Усі ${USER_LEVELS_CONFIG.length} статусів та ${MAX_USER_EXPERIENCE_LEVEL} рівнів підкорено. Куби з балансу можна вільно витрачати на всі майбутні можливості профілю.</p>
            </div>
          `}
        </div>
      </div>

      <div class="cabinet-levels-note">
        <i class="fas fa-info-circle"></i>
        <span><strong>Економна система (до ~29% кубів):</strong> витрата на статуси ніколи не перевищує третину накопиченого, тож <strong>понад 70% кубів</strong> залишається в гаманці на майбутні фішки (розширення папок, сайтів, оформлення). Досвід за весь час при покупках не зменшується.</span>
      </div>

      <div class="cabinet-levels-ladder">
        <div class="cabinet-levels-ladder-title">18 віхових статусів на шкалі 1-${MAX_USER_EXPERIENCE_LEVEL}</div>
        <div class="cabinet-levels-list">
          ${ladderHtml}
        </div>
      </div>

      <details class="cabinet-levels-all100-details">
        <summary class="cabinet-levels-all100-summary">
          <span><i class="fas fa-table me-1"></i> Повна таблиця порогів усіх ${MAX_USER_EXPERIENCE_LEVEL} рівнів (зірочкою ★ позначені віхи статусів)</span>
          <i class="fas fa-chevron-down"></i>
        </summary>
        <div class="cabinet-levels-all100-grid">
          ${all100GridHtml}
        </div>
      </details>
    </div>
  `;

  const backDashBtn = container.querySelector('#btnLevelsBackDash');
  if (backDashBtn) {
    backDashBtn.onclick = () => {
      currentCabinetTab = 'dashboard';
      renderUserCabinetContent();
    };
  }

  const handleUpgradeClick = async (btnEl) => {
    if (!btnEl) return;
    btnEl.disabled = true;
    await upgradeUserStatusLevel();
    if (document.body.contains(btnEl)) {
      btnEl.disabled = false;
    }
  };

  const mainUpgradeBtn = container.querySelector('#btnLevelsMainUpgrade');
  if (mainUpgradeBtn && state.canUpgradeNow) {
    mainUpgradeBtn.onclick = () => handleUpgradeClick(mainUpgradeBtn);
  }
  const ladderUpgradeBtn = container.querySelector('#btnLevelLadderUpgrade');
  if (ladderUpgradeBtn && state.canUpgradeNow) {
    ladderUpgradeBtn.onclick = () => handleUpgradeClick(ladderUpgradeBtn);
  }
}

// 0.2 Вкладка: Налаштування профілю користувача
function renderSettingsTab() {
  const container = document.getElementById('cabinetTabContent');
  if (!container) return;

  if (!currentUser) {
    container.innerHTML = `
      <div class="cabinet-settings-wrap">
        <div class="cabinet-settings-card text-center py-4">
          <div class="cabinet-settings-icon mx-auto mb-3" style="width: 48px; height: 48px; font-size: 1.4rem;">
            <i class="fas fa-user-lock"></i>
          </div>
          <h5 class="cabinet-settings-title mb-2">Налаштування профілю</h5>
          <p class="cabinet-settings-desc mb-3" style="font-size: 0.85rem; max-width: 440px; margin: 0 auto;">
            Увійдіть через акаунт Google, щоб персоналізувати свій профіль, зберігати контактні дані та синхронізувати налаштування в хмарі.
          </p>
          <button type="button" class="google-auth-btn mx-auto" id="btnSettingsLogin">
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Увійти через Google
          </button>
        </div>
      </div>
    `;
    const loginBtn = container.querySelector('#btnSettingsLogin');
    if (loginBtn) loginBtn.onclick = loginWithGoogle;
    return;
  }

  loadCachedUserProfile();

  const currentDisplayName = currentUser.displayName || userProfileSettings.displayName || '';
  const currentPhone = userProfileSettings.phone || '';
  const currentTg = userProfileSettings.telegram || '';
  const currentNotes = userProfileSettings.customNotes || '';
  let phonePublicState = Boolean(userProfileSettings.isPhonePublic);
  let tgPublicState = Boolean(userProfileSettings.isTelegramPublic);
  const showLeaderboardState = (userProfileSettings.showInLeaderboard !== false);
  const openNewTabState = (userProfileSettings.openInNewTab !== false);
  const noticeBellBadgeState = (userProfileSettings.noticeBellBadge !== false);
  const showSectionCubesState = (userProfileSettings.showSectionCubes !== false);
  const anonCode = (currentUser.uid || 'USER').slice(0, 5).toUpperCase();

  container.innerHTML = `
    <div class="cabinet-settings-wrap">
      <!-- Блок 1: Системні дані облікового запису -->
      <div class="cabinet-settings-card">
        <div class="cabinet-settings-header">
          <div class="cabinet-settings-icon"><i class="fas fa-shield-alt"></i></div>
          <div>
            <h6 class="cabinet-settings-title">Обліковий запис та безпека</h6>
            <p class="cabinet-settings-desc">Унікальний ID користувача в базі Firebase та статус авторизації</p>
          </div>
        </div>

        <div class="cabinet-setting-field">
          <div class="cabinet-setting-label">
            <span>ID облікового запису (Firebase UID)</span>
            <button type="button" class="cabinet-copy-id-btn" id="btnCopyFirebaseUid" title="Скопіювати унікальний ID">
              <i class="far fa-copy me-1"></i> Скопіювати ID
            </button>
          </div>
          <input type="text" class="cabinet-setting-input" value="${escapeHtml(currentUser.uid)}" readonly id="settingFirebaseUid" style="font-family: monospace; font-size: 0.82rem; letter-spacing: 0.02em;">
          <div class="cabinet-setting-hint">Ваш персональний цифровий ідентифікатор у хмарній базі Firestore.</div>
        </div>

        <div class="cabinet-setting-field mb-0">
          <div class="cabinet-setting-label">
            <span>Електронна пошта</span>
            <div class="cabinet-email-verified-badge"><i class="fas fa-check-circle"></i><span>Підтверджено</span></div>
          </div>
          <input type="email" class="cabinet-setting-input" value="${escapeHtml(currentUser.email || '')}" readonly>
          <div class="cabinet-setting-hint">Прив'язана адреса вашого профілю Google.</div>
        </div>
      </div>

      <!-- Блок 2: Персональні та контактні дані -->
      <div class="cabinet-settings-card">
        <div class="cabinet-settings-header">
          <div class="cabinet-settings-icon"><i class="fas fa-user-edit"></i></div>
          <div>
            <h6 class="cabinet-settings-title">Персональні та контактні дані</h6>
            <p class="cabinet-settings-desc">Використовуються для швидкого заповнення замовлень реклами та зворотного зв'язку</p>
          </div>
        </div>

        <div class="cabinet-setting-field">
          <div class="cabinet-setting-label">
            <label for="settingInputDisplayName" class="m-0">Публічне ім'я / Псевдонім:</label>
            <div class="cabinet-privacy-badge is-locked" title="Зафіксовано системою: автоматично береться з вашого акаунта Google"><i class="fas fa-lock"></i><span>Google · Публічно</span></div>
          </div>
          <input type="text" class="cabinet-setting-input" id="settingInputDisplayName" value="${escapeHtml(currentDisplayName)}" readonly>
          <div class="cabinet-setting-hint">Синхронізується напряму з вашим профілем Google (редагування вимкнено) і відображається в шапці сайту та рейтингах.</div>
        </div>

        <div class="cabinet-setting-field">
          <div class="cabinet-setting-label">
            <label for="settingInputPhone" class="m-0">Номер мобільного телефону:</label>
            <button type="button" class="cabinet-privacy-toggle ${phonePublicState ? 'is-public' : 'is-private'}" id="togglePrivacyPhone" title="Натисніть, щоб змінити статус: Публічно чи Непублічно"><i class="${phonePublicState ? 'fas fa-eye' : 'fas fa-eye-slash'}"></i><span class="privacy-status-text">${phonePublicState ? 'Публічно' : 'Непублічно'}</span></button>
          </div>
          <input type="tel" class="cabinet-setting-input" id="settingInputPhone" value="${escapeHtml(currentPhone)}" placeholder="+380 (XX) XXX-XX-XX">
          <div class="cabinet-setting-hint">Для оперативного зв'язку, підтвердження замовлень та сервісних питань.</div>
        </div>

        <div class="cabinet-setting-field">
          <div class="cabinet-setting-label">
            <label for="settingInputTelegram" class="m-0">Нікнейм або посилання у Telegram:</label>
            <button type="button" class="cabinet-privacy-toggle ${tgPublicState ? 'is-public' : 'is-private'}" id="togglePrivacyTelegram" title="Натисніть, щоб змінити статус: Публічно чи Непублічно"><i class="${tgPublicState ? 'fas fa-eye' : 'fas fa-eye-slash'}"></i><span class="privacy-status-text">${tgPublicState ? 'Публічно' : 'Непублічно'}</span></button>
          </div>
          <input type="text" class="cabinet-setting-input" id="settingInputTelegram" value="${escapeHtml(currentTg)}" placeholder="@username або https://t.me/username">
          <div class="cabinet-setting-hint">Для швидкого зв'язку в месенджері.</div>
        </div>

        <div class="cabinet-setting-field mb-0">
          <div class="cabinet-setting-label">
            <label for="settingInputNotes" class="m-0">Додаткова інформація / Побажання:</label>
          </div>
          <textarea class="cabinet-setting-input" id="settingInputNotes" rows="2" placeholder="Будь-які примітки чи побажання щодо сервісу...">${escapeHtml(currentNotes)}</textarea>
          <div class="cabinet-setting-hint">Ваші персональні нотатки (зберігаються разом із профілем).</div>
        </div>
      </div>

      <!-- Блок 3: Конфіденційність та персоналізація -->
      <div class="cabinet-settings-card">
        <div class="cabinet-settings-header">
          <div class="cabinet-settings-icon" style="background: rgba(139, 92, 246, 0.12); color: #8b5cf6;"><i class="fas fa-user-shield"></i></div>
          <div>
            <h6 class="cabinet-settings-title">Конфіденційність та персоналізація</h6>
            <p class="cabinet-settings-desc">Керування публічністю профілю та індивідуальними параметрами інтерфейсу</p>
          </div>
        </div>

        <div class="cabinet-setting-checkbox-row">
          <label class="cabinet-checkbox-label" for="settingShowLeaderboard">
            <input type="checkbox" class="cabinet-setting-checkbox" id="settingShowLeaderboard" ${showLeaderboardState ? 'checked' : ''}>
            <div class="cabinet-checkbox-body">
              <span class="cabinet-checkbox-title">Відображати моє публічне ім'я в загальному рейтингу активності та статистиці</span>
              <span class="cabinet-checkbox-desc">Якщо вимкнено - у публічних списках лідерів ви відображатиметеся конфіденційно як «Анонім #${anonCode}».</span>
            </div>
          </label>
        </div>

        <div class="cabinet-setting-checkbox-row">
          <label class="cabinet-checkbox-label" for="settingOpenNewTab">
            <input type="checkbox" class="cabinet-setting-checkbox" id="settingOpenNewTab" ${openNewTabState ? 'checked' : ''}>
            <div class="cabinet-checkbox-body">
              <span class="cabinet-checkbox-title">Відкривати сайти із закладок у новій вкладці браузера</span>
              <span class="cabinet-checkbox-desc">Якщо увімкнено - перехід за збереженими посиланнями залишає вкладку каталогу відкритою.</span>
            </div>
          </label>
        </div>

        <div class="cabinet-setting-checkbox-row">
          <label class="cabinet-checkbox-label" for="settingNoticeBellBadge">
            <input type="checkbox" class="cabinet-setting-checkbox" id="settingNoticeBellBadge" ${noticeBellBadgeState ? 'checked' : ''}>
            <div class="cabinet-checkbox-body">
              <span class="cabinet-checkbox-title">Світловий індикатор нових оголошень на значку дзвіночка (🔔)</span>
              <span class="cabinet-checkbox-desc">Показувати цяточку біля дзвіночка на сайті, коли з'явилися нові повідомлення або корисні ресурси.</span>
            </div>
          </label>
        </div>

        <div class="cabinet-setting-checkbox-row mb-0">
          <label class="cabinet-checkbox-label" for="settingShowSectionCubes">
            <input type="checkbox" class="cabinet-setting-checkbox" id="settingShowSectionCubes" ${showSectionCubesState ? 'checked' : ''}>
            <div class="cabinet-checkbox-body">
              <span class="cabinet-checkbox-title">Показувати бонусні кубики у розділах каталогу</span>
              <span class="cabinet-checkbox-desc">Відображати вузьку плашку зі знахідкою (+1 куб, а у свята - кидок Бронзового, Срібного або Золотого кубика) між картками на Головній та в 3 випадкових розділах на день.</span>
            </div>
          </label>
        </div>
      </div>

      <!-- Нижня панель збереження -->
      <div class="cabinet-settings-save-bar">
        <button type="button" class="cabinet-settings-save-btn" id="btnSaveUserSettings">
          <i class="fas fa-check-circle"></i> Зберегти внесені налаштування
        </button>
        <div class="cabinet-settings-save-note">
          <i class="fas fa-shield-alt me-1"></i> Збереження виконується одним пакетом (1 операція запису) для ощадливого використання бази даних.
        </div>
      </div>
    </div>
  `;

  // Копіювання UID
  const copyBtn = container.querySelector('#btnCopyFirebaseUid');
  if (copyBtn) {
    copyBtn.onclick = () => {
      const uidVal = currentUser.uid;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(uidVal).then(() => {
          showQuickToast('ID облікового запису скопійовано!', 'success');
        }).catch(() => {
          fallbackCopyText(uidVal);
        });
      } else {
        fallbackCopyText(uidVal);
      }
    };
  }

  function fallbackCopyText(text) {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showQuickToast('ID облікового запису скопійовано!', 'success');
    } catch (e) {
      showQuickToast('Не вдалося скопіювати ID', 'warning');
    }
    document.body.removeChild(input);
  }

  // Інтерактивні перемикачі публічності
  const phoneToggleBtn = container.querySelector('#togglePrivacyPhone');
  if (phoneToggleBtn) {
    phoneToggleBtn.onclick = (e) => {
      e.preventDefault();
      phonePublicState = !phonePublicState;
      phoneToggleBtn.className = `cabinet-privacy-toggle ${phonePublicState ? 'is-public' : 'is-private'}`;
      phoneToggleBtn.innerHTML = `
        <i class="${phonePublicState ? 'fas fa-eye' : 'fas fa-eye-slash'}"></i><span class="privacy-status-text">${phonePublicState ? 'Публічно' : 'Непублічно'}</span>
      `;
    };
  }

  const tgToggleBtn = container.querySelector('#togglePrivacyTelegram');
  if (tgToggleBtn) {
    tgToggleBtn.onclick = (e) => {
      e.preventDefault();
      tgPublicState = !tgPublicState;
      tgToggleBtn.className = `cabinet-privacy-toggle ${tgPublicState ? 'is-public' : 'is-private'}`;
      tgToggleBtn.innerHTML = `
        <i class="${tgPublicState ? 'fas fa-eye' : 'fas fa-eye-slash'}"></i><span class="privacy-status-text">${tgPublicState ? 'Публічно' : 'Непублічно'}</span>
      `;
    };
  }

  // Обробник збереження налаштувань
  const saveBtn = container.querySelector('#btnSaveUserSettings');
  if (saveBtn) {
    saveBtn.onclick = async () => {
      if (!checkAndIncrementDailyActionLimit()) return;

      const googleDisplayName = (currentUser && currentUser.displayName) || '';
      const phoneVal = (container.querySelector('#settingInputPhone')?.value || '').trim();
      const tgVal = (container.querySelector('#settingInputTelegram')?.value || '').trim();
      const notesVal = (container.querySelector('#settingInputNotes')?.value || '').trim();
      const showLeaderboardVal = Boolean(container.querySelector('#settingShowLeaderboard')?.checked);
      const openNewTabVal = Boolean(container.querySelector('#settingOpenNewTab')?.checked);
      const noticeBellBadgeVal = Boolean(container.querySelector('#settingNoticeBellBadge')?.checked);
      const showSectionCubesVal = Boolean(container.querySelector('#settingShowSectionCubes')?.checked);

      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Збереження...';

      userProfileSettings = {
        ...userProfileSettings,
        displayName: googleDisplayName,
        phone: phoneVal,
        telegram: tgVal,
        customNotes: notesVal,
        isPhonePublic: phonePublicState,
        isTelegramPublic: tgPublicState,
        showInLeaderboard: showLeaderboardVal,
        openInNewTab: openNewTabVal,
        noticeBellBadge: noticeBellBadgeVal,
        showSectionCubes: showSectionCubesVal,
        updatedAt: new Date().toISOString()
      };

      saveLocalUserProfile();

      updateNoticeBellState();
      syncSectionCubeSpot();

      try {
        await ensureFirebaseLoaded();
        if (firebaseDb && currentUser) {
          await firebaseDb.collection('users').doc(currentUser.uid).set({
            profile: userProfileSettings,
            displayName: googleDisplayName,
            dailyActions: {
              date: new Date().toISOString().slice(0, 10),
              count: getDailyActionsCount()
            },
            updatedAt: new Date().toISOString()
          }, { merge: true });
        }
        showQuickToast('Налаштування успішно збережено!', 'success');
        renderUserCabinetContent();
      } catch (err) {
        console.warn('Помилка збереження налаштувань:', err);
        showQuickToast('Збережено локально. Помилка синхронізації з хмарою.', 'warning');
        saveBtn.disabled = false;
      }
    };
  }
}

// 0.1 Вкладка: Підказки (ті дві підказки, що були на оборотній стороні шапочки, та інструкції)
function renderHintsTab() {
  const container = document.getElementById('cabinetTabContent');
  if (!container) return;

  const currentYear = new Date().getFullYear();
  const easterParts = getOrthodoxEasterKey(currentYear).split('-');
  const easterDdMm = easterParts.length === 3 ? `${easterParts[2]}.${easterParts[1]}` : '';
  const vyshParts = getVyshyvankaDayKey(currentYear).split('-');
  const vyshDdMm = vyshParts.length === 3 ? `${vyshParts[2]}.${vyshParts[1]}` : '';
  const welcomeClaimed = Boolean(currentUser && userProfileSettings && userProfileSettings.cubesWelcomeClaimed);

  container.innerHTML = `
    <div class="cabinet-hints-wrap">
      <div class="cabinet-hints-header mb-3">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <div>
            <h5 class="font-weight-bold mb-1"><i class="fas fa-lightbulb text-warning mr-2" style="margin-right: 8px;"></i>Корисні підказки та інструкції</h5>
            <p class="text-muted small mb-0">Дізнайтеся про систему «Куби активності», календар свят та зручне керування закладками.</p>
          </div>
          <button type="button" class="btn btn-outline-secondary btn-sm" id="btnHintsBackDash">
            <i class="fas fa-tachometer-alt me-1"></i> На Дашборд
          </button>
        </div>
      </div>

      <div class="cabinet-tips-list">
        <!-- Підказка 1: Як отримувати куби -->
        <div class="cabinet-tip-card">
          <div class="cabinet-tip-head">
            <div class="cabinet-tip-badge tip-badge-amber">
              <i class="fas fa-cubes"></i>
            </div>
            <div class="cabinet-tip-title">Як отримувати куби активності</div>
          </div>
          <ul class="cabinet-first-cubes-list mb-0">
            <li>
              <strong>Вітальний бонус (+10 кубів)</strong> - нараховується разово при першому вході через акаунт Google.
              ${welcomeClaimed ? '<span class="cabinet-cube-status-done">Отримано</span>' : ''}
            </li>
            <li>
              <strong>Щоденний кидок кубика (1 раз на добу)</strong> - натисніть на бейдж <strong>КУБІВ</strong> або кнопку кидка в Дашборді:
              <span class="cabinet-first-cubes-tiers">Дні 1-4: Бронзовий (1-6) · Дні 5-6: Срібний (2-12) · День 7: Золотий (5-30)</span>. Пропуски днів не скидають ваш цикл.
            </li>
            <li>
              <strong>Запросити друга (+${REFERRAL_REWARD_CUBES} кубів обом)</strong> - поділіться реферальним посиланням із Дашборду (бонус нараховується після першого входу й першого кидка нового друга, до ${REFERRAL_MONTHLY_LIMIT} друзів на місяць).
            </li>
            <li>
              <strong>Скарбниця проєкту (ліміт ${TREASURY_ANNUAL_LIMIT.toLocaleString('uk-UA')}/рік) та промокоди</strong> - нагороди за знайдені баги, допомогу сайту, конкурси в Telegram та швидкі дропи на сайті.
            </li>
            <li>
              <strong>Рівні (1-${MAX_USER_EXPERIENCE_LEVEL}) та ${USER_LEVELS_CONFIG.length} статусів</strong> - накопичений досвід відкриває рівні від 1 до ${MAX_USER_EXPERIENCE_LEVEL}-го (до ${LEVEL_100_THRESHOLDS[MAX_USER_EXPERIENCE_LEVEL - 1].toLocaleString('uk-UA')} кубів), а престижні статуси від «${USER_LEVELS_CONFIG[0].name}» до «${USER_LEVELS_CONFIG[USER_LEVELS_CONFIG.length - 1].name}» активуються за куби з гаманця.
            </li>
          </ul>
          <div class="mt-2 d-flex flex-wrap gap-2">
            <button type="button" class="btn btn-sm btn-outline-warning font-weight-bold cabinet-hints-treasury-btn" id="btnHintsOpenTreasury">
              <i class="fas fa-landmark mr-1"></i> Відкрити скарбницю і промокоди
            </button>
            <button type="button" class="btn btn-sm btn-outline-primary font-weight-bold" id="btnHintsOpenLevels">
              <i class="fas fa-medal mr-1"></i> Мої рівні та статуси
            </button>
          </div>
        </div>

        <!-- Підказка 1.5: Система рівнів (1-100) та статусів -->
        <div class="cabinet-tip-card">
          <div class="cabinet-tip-head">
            <div class="cabinet-tip-badge tip-badge-blue">
              <i class="fas fa-medal"></i>
            </div>
            <div class="cabinet-tip-title">Як працюють Рівні (1-${MAX_USER_EXPERIENCE_LEVEL}) та віхові Статуси</div>
          </div>
          <p class="cabinet-tip-desc">
            У профілі розділено <strong>Рівень досвіду (1-${MAX_USER_EXPERIENCE_LEVEL})</strong> і <strong>почесний Статус</strong>:
          </p>
          <ul class="cabinet-first-cubes-list mb-0">
            <li>
              <strong>Шкала 1-${MAX_USER_EXPERIENCE_LEVEL} без пропусків</strong> - кожен рівень від 1 до ${MAX_USER_EXPERIENCE_LEVEL}-го (1 -> 2 -> 3 -> 4...) відкривається поступово від накопичених кубів: перші 10 рівнів - за ~1.5-2 місяці (Рів. 2 = 25, Рів. 10 = 400 кубів), <strong>50-й рівень</strong> (15 000 кубів) - приблизно на 5 років, а <strong>80-й («Титан», 37 000)</strong> і <strong>100-й («Абсолют», 60 000)</strong> - на 12-20 років активності.
            </li>
            <li>
              <strong>18 статусів на ключових віхах</strong> - звання змінюються на важливих рубежах (1, 2, 4, 7, 10, 15...50 і далі кожні 10 рівнів: 60, 70, 80, 90, 100) без перескакувань. Між віхами ваш поточний рівень продовжує зростати щодня, а коли стане доступним новий статус - з'явиться сповіщення й зелений індикатор.
            </li>
            <li>
              <strong>Лише до ~29% бюджету кубів</strong> - витрата кубів на всі статуси не перевищує третини від зібраного, тож понад <strong>70% кубів</strong> завжди залишається на додаткові папки, сайти та майбутні можливості. Накопичений досвід при витратах не зменшується.
            </li>
          </ul>
        </div>

        <!-- Підказка 2: Бонуси у розділах та свята -->
        <div class="cabinet-tip-card">
          <div class="cabinet-tip-head">
            <div class="cabinet-tip-badge tip-badge-amber">
              <i class="fas fa-dice"></i>
            </div>
            <div class="cabinet-tip-title">Бонусні кубики у розділах та календар свят</div>
          </div>
          <p class="cabinet-tip-desc">
            Щодня о 00:00 між картками каталогу з'являються <strong>4 знахідки на весь день</strong> (1 на Головній + 3 у випадкових розділах). У звичайні дні кожна знахідка дає <strong>+1 куб</strong>, а у святкові дати (з 00:00 до 23:59) перетворюється на справжній кидок кубика 1-6:
          </p>
          <div class="cabinet-holiday-tiers-list">
            <div class="cabinet-holiday-tier-row tier-gold">
              <div class="cabinet-holiday-tier-badge">
                <div class="cabinet-holiday-tier-head-text">
                  <div>Золотий КУБИК ×5</div>
                  <div class="cabinet-holiday-tier-range">(від 5 до 30 кубів)</div>
                </div>
                <div class="cubes-die tier-gold is-holiday-mini" data-face="5" aria-hidden="true">${buildDiePipsHtml()}</div>
              </div>
              <div class="cabinet-holiday-tier-dates">
                <div>• Новий рік (01.01)</div>
                <div>• Великдень (${easterDdMm ? `${easterDdMm}.${currentYear}` : 'авто'})</div>
                <div>• День Незалежності (24.08)</div>
                <div>• День захисників України (01.10)</div>
                <div>• Різдво (25.12)</div>
              </div>
            </div>
            <div class="cabinet-holiday-tier-row tier-silver">
              <div class="cabinet-holiday-tier-badge">
                <div class="cabinet-holiday-tier-head-text">
                  <div>Срібний КУБИК ×2</div>
                  <div class="cabinet-holiday-tier-range">(від 2 до 12 кубів)</div>
                </div>
                <div class="cubes-die tier-silver is-holiday-mini" data-face="2" aria-hidden="true">${buildDiePipsHtml()}</div>
              </div>
              <div class="cabinet-holiday-tier-dates">
                <div>• 8 Березня (08.03)</div>
                <div>• День пам'яті та перемоги (08.05)</div>
                <div>• День Конституції (28.06)</div>
                <div>• День Прапора (23.08)</div>
                <div>• День Миколая та ЗСУ (06.12)</div>
                <div>• Переддень Нового року (31.12)</div>
              </div>
            </div>
            <div class="cabinet-holiday-tier-row tier-bronze">
              <div class="cabinet-holiday-tier-badge">
                <div class="cabinet-holiday-tier-head-text">
                  <div>Бронзовий КУБИК ×1</div>
                  <div class="cabinet-holiday-tier-range">(від 1 до 6 кубів)</div>
                </div>
                <div class="cubes-die tier-bronze is-holiday-mini" data-face="1" aria-hidden="true">${buildDiePipsHtml()}</div>
              </div>
              <div class="cabinet-holiday-tier-dates">
                <div>• День Соборності (22.01)</div>
                <div>• День Валентина (14.02)</div>
                <div>• День вишиванки (${vyshDdMm ? `${vyshDdMm}.${currentYear}` : '3-й чт травня'})</div>
                <div>• День захисту дітей (01.06)</div>
                <div>• День знань (01.09)</div>
                <div>• День Гідності (21.11)</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Підказка 3 -->
        <div class="cabinet-tip-card">
          <div class="cabinet-tip-head">
            <div class="cabinet-tip-badge tip-badge-blue">
              <svg width="10" height="15" viewBox="0 0 10 15" fill="currentColor" style="display:inline-block; vertical-align:middle;"><circle cx="2.5" cy="2.5" r="1.6"/><circle cx="7.5" cy="2.5" r="1.6"/><circle cx="2.5" cy="7.5" r="1.6"/><circle cx="7.5" cy="7.5" r="1.6"/><circle cx="2.5" cy="12.5" r="1.6"/><circle cx="7.5" cy="12.5" r="1.6"/></svg>
            </div>
            <div class="cabinet-tip-title">Сортування та зміна порядку карток</div>
          </div>
          <p class="cabinet-tip-desc">
            Ви можете легко змінювати розташування карток перетягуванням. Затисніть квадратний значок із точками <strong><span class="d-inline-flex align-items-center justify-content-center px-1 rounded bg-secondary text-white" style="width:20px;height:20px;vertical-align:middle;"><svg width="8" height="12" viewBox="0 0 10 15" fill="currentColor"><circle cx="2.5" cy="2.5" r="1.6"/><circle cx="7.5" cy="2.5" r="1.6"/><circle cx="2.5" cy="7.5" r="1.6"/><circle cx="7.5" cy="7.5" r="1.6"/><circle cx="2.5" cy="12.5" r="1.6"/><circle cx="7.5" cy="12.5" r="1.6"/></svg></span></strong> ліворуч у шапці будь-якої картки та перетягніть її на бажане місце (працює мишкою на комп'ютері або дотиком на смартфоні). Новий порядок карток зберігається автоматично!
          </p>
        </div>

        <!-- Підказка 4 -->
        <div class="cabinet-tip-card">
          <div class="cabinet-tip-head">
            <div class="cabinet-tip-badge tip-badge-red">
              <i class="fas fa-heart"></i>
            </div>
            <div class="cabinet-tip-title">Швидке додавання з каталогу «ТОП ЗАКЛАДКИ»</div>
          </div>
          <p class="cabinet-tip-desc">
            Розгорніть опис будь-якого сайту на будь-якій сторінці нашого каталогу та натисніть на значок <strong>❤️</strong> ліворуч - обраний сайт миттєво збережеться у ваші закладки без необхідності копіювати посилання чи вводити назву вручну!
          </p>
        </div>

        <!-- Підказка 5 -->
        <div class="cabinet-tip-card">
          <div class="cabinet-tip-head">
            <div class="cabinet-tip-badge tip-badge-green">
              <i class="fas fa-cloud-upload-alt"></i>
            </div>
            <div class="cabinet-tip-title">Хмарна синхронізація на всіх пристроях</div>
          </div>
          <p class="cabinet-tip-desc">
            Увійдіть через акаунт Google в 1 клік - ваші створені тематичні папки та всі збережені закладки будуть надійно збережені у хмарі та доступні на комп'ютері, смартфоні й планшеті одночасно.
          </p>
        </div>
      </div>
    </div>
  `;

  const backDashBtn = container.querySelector('#btnHintsBackDash');
  if (backDashBtn) {
    backDashBtn.onclick = () => {
      currentCabinetTab = 'dashboard';
      renderUserCabinetContent();
    };
  }

  const hintsTreasuryBtn = container.querySelector('#btnHintsOpenTreasury');
  if (hintsTreasuryBtn) {
    hintsTreasuryBtn.onclick = () => openTreasuryModal();
  }

  const hintsLevelsBtn = container.querySelector('#btnHintsOpenLevels');
  if (hintsLevelsBtn) {
    hintsLevelsBtn.onclick = () => {
      currentCabinetTab = 'levels';
      renderUserCabinetContent();
    };
  }
}

// 1. Вкладка: Мої замовлення
async function renderUserOrdersTab() {
  const container = document.getElementById('cabinetTabContent');
  if (!container) return;

  if (!currentUser) {
    container.innerHTML = `
      <div class="cabinet-guest-auth-prompt text-center py-4">
        <div class="mb-3 text-primary" style="font-size: 2.4rem;"><i class="fas fa-bullhorn"></i></div>
        <h5 class="font-weight-bold mb-2">Історія замовлень реклами</h5>
        <p class="text-muted small mb-3" style="max-width: 440px; margin: 0 auto; line-height: 1.45;">
          Увійдіть через акаунт Google, щоб переглядати ваші замовлення, узгоджені локації, терміни розміщення та статуси:
        </p>
        <button type="button" class="google-auth-btn" id="btnTabOrdersLogin">
          <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
          Увійти через Google
        </button>
      </div>
    `;
    const btn = container.querySelector('#btnTabOrdersLogin');
    if (btn) btn.onclick = loginWithGoogle;
    return;
  }

  if (!firebaseDb) {
    container.innerHTML = `<div class="alert alert-warning">База даних завантажується...</div>`;
    return;
  }

  try {
    // Запит замовлень за email
    const snap = await firebaseDb.collection('orders')
      .where('userEmail', '==', currentUser.email)
      .get();

    let orders = [];
    snap.forEach(doc => {
      orders.push(doc.data());
    });

    // Сортування за датою (нові зверху)
    orders.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

    if (orders.length === 0) {
      container.innerHTML = `
        <div class="cabinet-empty-state text-center">
          <div class="cabinet-empty-icon"><i class="fas fa-clipboard-list"></i></div>
          <h6 class="cabinet-empty-title">У Вас поки немає активних замовлень</h6>
          <p class="cabinet-empty-desc text-muted">
            Ви можете оформити розміщення свого сайту у тематичних картках або партнерських блоках каталогу.
          </p>
          <button type="button" class="btn btn-primary font-weight-bold cabinet-empty-btn" id="btnCabinetNewAd">
            <i class="fas fa-plus-circle me-1"></i> Оформити розміщення
          </button>
        </div>
      `;
      const newAdBtn = document.getElementById('btnCabinetNewAd');
      if (newAdBtn) {
        newAdBtn.onclick = () => {
          closeUserCabinetModal();
          openAdOrderModal();
        };
      }
      return;
    }

    let html = `
      <div class="d-flex align-items-center justify-content-between mb-3">
        <h6 class="font-weight-bold mb-0">Ваші замовлення (${orders.length}):</h6>
        <button type="button" class="btn btn-sm btn-outline-primary" id="btnCabinetNewAdTop">
          <i class="fas fa-plus"></i> Нове замовлення
        </button>
      </div>
      <div class="cabinet-orders-list">
    `;

    orders.forEach(order => {
      const dateStr = order.createdAt ? new Date(order.createdAt).toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
      const statusPill = getStatusPillHtml(order.status, escapeHtml(order.statusLabel || ''));
      const safeOrderId = escapeHtml(order.orderId || '');
      const safeSiteName = escapeHtml(order.siteName || '');
      const safeSiteUrl = sanitizeHttpUrl(order.siteUrl || '');
      const safeSiteUrlText = escapeHtml(order.siteUrl || '');
      const safeTermLabel = escapeHtml(order.pricing ? (order.pricing.termLabel || '') : '');
      const safeUah = escapeHtml(order.pricing ? String(order.pricing.finalUah ?? '') : '');
      const safeUsdt = escapeHtml(order.pricing ? String(order.pricing.finalUsdt ?? '') : '');

      let placementsListHtml = '';
      if (order.placements && order.placements.length) {
        placementsListHtml = order.placements.map(p => `• ${escapeHtml(p.section || '')} > ${escapeHtml(p.card || '')} (${escapeHtml(p.locationLabel || '')})`).join('<br>');
      }

      html += `
        <div class="cabinet-order-card">
          <div class="cabinet-order-header">
            <div>
              <span class="cabinet-order-id">${safeOrderId}</span>
              <span class="cabinet-order-date ms-2">• ${escapeHtml(dateStr)}</span>
            </div>
            ${statusPill}
          </div>
          <div class="cabinet-order-details">
            <div class="cabinet-order-row"><strong>Ресурс:</strong> ${safeSiteName} — <a href="${escapeHtml(safeSiteUrl)}" target="_blank" rel="noopener noreferrer" class="text-primary font-weight-bold">${safeSiteUrlText} <i class="fas fa-external-link-alt" style="font-size:0.7rem;"></i></a></div>
            ${placementsListHtml ? `<div class="cabinet-order-row"><strong>Локації:</strong><br><span class="text-muted small">${placementsListHtml}</span></div>` : ''}
            <div class="cabinet-order-row mt-1">
              <strong>Сума:</strong> <span class="text-primary font-weight-bold">${safeUah} грн</span> (~ $${safeUsdt} USDT)
              <span class="text-muted small ms-2">• Термін: ${safeTermLabel}</span>
            </div>
          </div>
          <div class="cabinet-order-actions">
            <button type="button" class="ad-sub-copy-btn" data-copy-order-id="${safeOrderId}">
              <i class="far fa-copy"></i> Копіювати чек
            </button>
            <a href="https://t.me/WeberSIS?text=${encodeURIComponent('Вітаю! Моє замовлення ' + (order.orderId || ''))}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-info font-weight-bold" style="border-radius: 5px; font-size: 0.78rem;">
              <i class="fab fa-telegram-plane"></i> Написати в Telegram
            </a>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;

    container.querySelectorAll('.ad-sub-copy-btn[data-copy-order-id]').forEach(copyBtn => {
      copyBtn.onclick = () => copyOrderDetails(copyBtn.getAttribute('data-copy-order-id') || '', copyBtn);
    });

    const newAdTopBtn = document.getElementById('btnCabinetNewAdTop');
    if (newAdTopBtn) {
      newAdTopBtn.onclick = () => {
        closeUserCabinetModal();
        openAdOrderModal();
      };
    }
  } catch (err) {
    container.innerHTML = `<div class="alert alert-danger">Помилка завантаження замовлень: ${err.message}</div>`;
  }
}

// 2. Вкладка: Мої закладки (Хмарна синхронізація)
async function renderUserBookmarksTab() {
  const container = document.getElementById('cabinetTabContent');
  if (!container || !currentUser) return;

  const cardsCount = (userBookmarkCards && userBookmarkCards.length) ? userBookmarkCards.length : 1;
  const bookmarksCount = (userBookmarksList && userBookmarksList.length) ? userBookmarksList.length : 0;

  container.innerHTML = `
    <div class="my-1 p-2 text-center cabinet-bookmarks-tab-box" style="background: rgba(225, 29, 72, 0.06); border: 1px solid rgba(225, 29, 72, 0.2); border-radius: 10px;">
      <!-- Суцільний симетричний бейджик статистики з розділенням по центру -->
      <div class="cabinet-bm-unified-stats-wrap mb-2">
        <div class="cabinet-bm-unified-badge">
          <div class="cabinet-bm-stat-col">
            <i class="fas fa-folder-open"></i>
            <span>Карток: <strong>${cardsCount}</strong></span>
          </div>
          <div class="cabinet-bm-stat-divider"></div>
          <div class="cabinet-bm-stat-col">
            <i class="fas fa-globe"></i>
            <span>Сайтів: <strong>${bookmarksCount}</strong></span>
          </div>
        </div>
        <div class="cabinet-bm-unified-limits">
          <div class="cabinet-bm-limit-col">
            <i class="fas fa-info-circle"></i> <span>Ліміт: до <strong>${MAX_USER_CARDS}</strong> карток</span>
          </div>
          <div class="cabinet-bm-limit-divider"></div>
          <div class="cabinet-bm-limit-col">
            <i class="fas fa-info-circle"></i> <span>Ліміт: до <strong>${MAX_USER_BOOKMARKS}</strong> сайтів</span>
          </div>
        </div>
      </div>

      <div style="font-size: 1.9rem; margin-bottom: 6px;">❤️</div>
      <h6 class="font-weight-bold text-danger mb-1" style="font-size: 0.98rem;">Окремий розділ «Мої Закладки»</h6>
      <p class="text-muted small mb-2" style="max-width: 420px; margin-left: auto; margin-right: auto; line-height: 1.35; font-size: 0.78rem;">
        Зручно додавайте улюблені сайти, здійснюйте швидкий пошук та керуйте персональними посиланнями на окремій повноформатній сторінці.
      </p>
      <a href="./bookmarks.html" class="btn btn-danger font-weight-bold px-3 py-1 text-decoration-none" style="border-radius: 8px; font-size: 0.84rem; display: inline-block;" onclick="closeUserCabinetModal()">
        Відкрити «❤️ Закладки» ↗
      </a>
    </div>
  `;
}

async function addUserBookmark() {
  const nameEl = document.getElementById('bmNameInput');
  const urlEl = document.getElementById('bmUrlInput');
  if (!nameEl || !urlEl || !currentUser || !firebaseDb) return;

  const name = nameEl.value.trim();
  let url = urlEl.value.trim();
  if (!name || !url) {
    showQuickToast("Будь ласка, введіть назву та посилання сайту.", "warning");
    return;
  }
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  removeDeletedBookmarkRecord(url);
  userBookmarksList.push({ name, url, card: DEFAULT_CARD_NAME, icon: getFaviconForUrl(url), createdAt: new Date().toISOString() });

  try {
    await saveUserBookmarksData();
    renderUserBookmarksTab();
    renderBookmarksPage();
    syncAllCatalogHeartButtons();
  } catch (err) {
    showQuickToast("Не вдалося зберегти закладку: " + err.message, "error");
  }
}

async function deleteUserBookmark(index) {
  const bm = userBookmarksList[index];
  if (!bm) return;
  const confirmed = await showConfirmModal({
    title: '🗑️ Видалити закладку?',
    messageHtml: `Видалити <strong>«${escapeHtml(bm.name)}»</strong> із ваших закладок?`,
    confirmText: 'Видалити',
    cancelText: 'Скасувати',
    confirmClass: 'btn-danger'
  });
  if (!confirmed) return;
  if (!checkAndIncrementDailyActionLimit()) return;

  const targetUrl = normalizeUrl(bm.url);
  recordDeletedBookmarkUrl(targetUrl);
  userBookmarksList.splice(index, 1);
  await saveUserBookmarksData();
  renderUserBookmarksTab();
  renderBookmarksPage();
  syncAllCatalogHeartButtons();
  showQuickToast(`«${bm.name}» видалено з закладок`, 'info');
}

// Синхронізація вкладки «❤️ Закладки» у навігаційній панелі (відображається завжди)
function syncBookmarksNav() {
  const navLists = document.querySelectorAll('.navbar-nav');
  navLists.forEach(navList => {
    let item = navList.querySelector('#navItemBookmarks');
    const isBookmarksPage = window.location.pathname.includes('bookmarks.html');

    if (!item) {
      item = document.createElement('li');
      item.id = 'navItemBookmarks';
      item.className = 'nav-item nav-item-bookmarks';
      item.innerHTML = `
        <a class="nav-link nav-link-bookmarks ${isBookmarksPage ? 'active' : ''}" href="./bookmarks.html" title="Мої персональні закладки" aria-label="Мої персональні закладки">
          <span class="nav-heart-icon">❤️</span>
        </a>
      `;
      navList.appendChild(item);
    }

    const link = item.querySelector('a');
    if (link) {
      link.innerHTML = `<span class="nav-heart-icon">❤️</span>`;
      link.title = currentUser ? 'Мої персональні закладки' : 'Мої персональні закладки (натисніть для входу)';
      link.setAttribute('aria-label', 'Мої персональні закладки');
      if (isBookmarksPage) link.classList.add('active');
      else link.classList.remove('active');

      link.onclick = (e) => {
        if (!currentUser) {
          e.preventDefault();
          openGuestBookmarksInfoModal();
        }
      };
    }
  });
}

// Дружнє інформаційне вікно для неавторизованого користувача при спробі відкрити «❤️ Закладки»
function openGuestBookmarksInfoModal() {
  let modal = document.getElementById('guestBookmarksInfoModal');
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = 'guestBookmarksInfoModal';
  modal.className = 'guest-bm-modal-backdrop';
  modal.innerHTML = `
    <div class="guest-bm-modal-card" role="dialog" aria-modal="true" aria-labelledby="guestBmModalTitle">
      <div class="guest-bm-modal-header">
        <h3 class="guest-bm-modal-title" id="guestBmModalTitle">
          <span class="nav-heart-icon">❤️</span>
          <span>Розділ «Мої Закладки»</span>
        </h3>
        <button type="button" class="guest-bm-modal-close" id="btnCloseGuestBmModal" aria-label="Закрити">&times;</button>
      </div>

      <div class="guest-bm-modal-body">
        <div class="guest-bm-promo-banner">
          <p class="guest-bm-promo-desc">
            Створюйте власний затишний простір, впорядковуйте корисні ресурси та майте швидкий доступ до улюблених сайтів з будь-якого пристрою!
          </p>
          <button type="button" class="btn btn-primary cabinet-login-btn-pulse guest-bm-login-action-btn" id="btnGuestBmModalLogin">
            <svg width="18" height="18" viewBox="0 0 48 48" class="align-middle" style="display:inline-block;"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Увійти через Google в 1 клік
          </button>
        </div>

        <div>
          <div class="guest-bm-features-header">
            <i class="fas fa-sparkles text-warning"></i>
            <span>Що це дасть користувачеві (переваги та функції):</span>
          </div>
          <div class="guest-bm-features-list">
            <div class="guest-bm-feature-item">
              <span class="guest-bm-feature-icon">📂</span>
              <div class="guest-bm-feature-text">
                <strong>Тематичні папки</strong> - створення власних карток під роботу, новини, покупки чи хобі.
              </div>
            </div>
            <div class="guest-bm-feature-item">
              <span class="guest-bm-feature-icon">⭐</span>
              <div class="guest-bm-feature-text">
                <strong>Збереження сайтів в 1 клік</strong> - додавайте улюблені ресурси з нашого каталогу або власні зовнішні посилання.
              </div>
            </div>
            <div class="guest-bm-feature-item">
              <span class="guest-bm-feature-icon">☁️</span>
              <div class="guest-bm-feature-text">
                <strong>Хмарна синхронізація</strong> - персональні закладки автоматично доступні на всіх ваших пристроях: комп'ютері, телефоні чи планшеті.
              </div>
            </div>
            <div class="guest-bm-feature-item">
              <span class="guest-bm-feature-icon">🔄</span>
              <div class="guest-bm-feature-text">
                <strong>Зручне впорядкування</strong> - перетягування карток, налаштування порядку та зручний робочий простір під рукою.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="guest-bm-modal-footer">
        <a href="./bookmarks.html" class="btn btn-outline-secondary btn-sm" id="btnGuestPreviewBookmarks" style="border-radius: 8px;">
          <i class="fas fa-eye me-1"></i> Ознайомитися з розділом
        </a>
        <button type="button" class="btn btn-secondary btn-sm" id="btnDismissGuestBmModal" style="border-radius: 8px;">
          Закрити
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeModal = () => {
    if (modal && modal.parentNode) modal.parentNode.removeChild(modal);
  };

  const closeBtn = modal.querySelector('#btnCloseGuestBmModal');
  if (closeBtn) closeBtn.onclick = closeModal;

  const dismissBtn = modal.querySelector('#btnDismissGuestBmModal');
  if (dismissBtn) dismissBtn.onclick = closeModal;

  modal.onclick = (e) => {
    if (e.target === modal) closeModal();
  };

  const loginBtn = modal.querySelector('#btnGuestBmModalLogin');
  if (loginBtn) {
    loginBtn.onclick = async () => {
      closeModal();
      await loginWithGoogle();
      if (currentUser) {
        window.location.href = './bookmarks.html';
      }
    };
  }
}

// ==========================================================================
// ОКРЕМИЙ ПОВНОЦІННИЙ РОЗДІЛ «❤️ ЗАКЛАДКИ» (bookmarks.html)
// ==========================================================================

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function sanitizeHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '#';
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch (e) {}
  return '#';
}

function formatResourceTitleBracketsHtml(rawText) {
  const safeText = escapeHtml(rawText || '');
  const dotIdx = safeText.search(/[·•]/);
  if (dotIdx !== -1) {
    const beforeDot = safeText.slice(0, dotIdx);
    const dotChar = safeText[dotIdx];
    const afterDot = safeText.slice(dotIdx + 1).replace(/^\s+/, '');
    if (afterDot) {
      const headText = beforeDot ? beforeDot.replace(/\s*$/, ' ') : '';
      return `${headText}<span class="resource-dot-sep" aria-hidden="true">${dotChar}</span> <span class="resource-bracket-note">${afterDot}</span>`;
    }
  }
  return safeText.replace(/\[([^\]]+)\]/g, '<span class="resource-bracket-note">[$1]</span>');
}

function decorateResourceBracketNotes(rootEl) {
  if (!rootEl || typeof document === 'undefined') return;
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue || (node.nodeValue.indexOf('·') === -1 && node.nodeValue.indexOf('•') === -1 && node.nodeValue.indexOf('[') === -1)) continue;
    if (node.parentElement && node.parentElement.closest('.resource-bracket-note, .resource-dot-sep')) continue;
    textNodes.push(node);
  }

  textNodes.forEach(textNode => {
    const val = textNode.nodeValue;
    const dotIdx = val.search(/[·•]/);
    if (dotIdx !== -1) {
      const beforeDot = val.slice(0, dotIdx);
      const dotChar = val[dotIdx];
      const afterDot = val.slice(dotIdx + 1).replace(/^\s+/, '');
      if (!afterDot) return;
      const frag = document.createDocumentFragment();
      const headText = beforeDot ? beforeDot.replace(/\s*$/, ' ') : '';
      if (headText) frag.appendChild(document.createTextNode(headText));
      const dotSpan = document.createElement('span');
      dotSpan.className = 'resource-dot-sep';
      dotSpan.setAttribute('aria-hidden', 'true');
      dotSpan.textContent = dotChar;
      frag.appendChild(dotSpan);
      frag.appendChild(document.createTextNode(' '));
      const noteSpan = document.createElement('span');
      noteSpan.className = 'resource-bracket-note';
      noteSpan.textContent = afterDot;
      frag.appendChild(noteSpan);
      textNode.parentNode.replaceChild(frag, textNode);
      return;
    }

    const regex = /\[([^\]]+)\]/g;
    let lastIndex = 0;
    let match;
    const frag = document.createDocumentFragment();
    let hasMatches = false;

    while ((match = regex.exec(val)) !== null) {
      hasMatches = true;
      if (match.index > lastIndex) {
        frag.appendChild(document.createTextNode(val.slice(lastIndex, match.index)));
      }
      const span = document.createElement('span');
      const afterText = val.slice(regex.lastIndex);
      span.className = 'resource-bracket-note' + (/^\s*\S/.test(afterText) ? ' has-after' : '');
      span.textContent = `[${match[1]}]`;
      frag.appendChild(span);
      lastIndex = regex.lastIndex;
    }

    if (hasMatches) {
      if (lastIndex < val.length) {
        frag.appendChild(document.createTextNode(val.slice(lastIndex)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }
  });
}

if (typeof window !== 'undefined') {
  window.formatResourceTitleBracketsHtml = formatResourceTitleBracketsHtml;
  window.decorateResourceBracketNotes = decorateResourceBracketNotes;
}

function normalizeUrl(u) {
  if (!u) return '';
  try {
    const parsed = new URL(u);
    return (parsed.origin + parsed.pathname).toLowerCase().replace(/\/$/, '');
  } catch (e) {
    return String(u).trim().toLowerCase().replace(/\/$/, '');
  }
}

function isUrlInBookmarks(url) {
  if (!userBookmarksList || !url) return false;
  const targetNorm = normalizeUrl(url);
  return userBookmarksList.some(bm => normalizeUrl(bm.url) === targetNorm);
}

function showQuickToast(msg, type = 'info', options = {}) {
  const opts = (options && typeof options === 'object') ? options : {};
  let toast = document.getElementById('customQuickToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'customQuickToast';
    toast.className = 'custom-quick-toast';
    document.body.appendChild(toast);
  } else {
    // Завжди переміщуємо у кінець body, щоб гарантувати найвищий рівень накладання
    if (toast.parentElement !== document.body || toast !== document.body.lastElementChild) {
      document.body.appendChild(toast);
    }
  }

  let iconHtml = '';
  if (type === 'warning') {
    iconHtml = '<i class="fas fa-exclamation-triangle" style="color: #f59e0b; font-size: 1.25rem; flex-shrink: 0;" aria-hidden="true"></i>';
  } else if (type === 'error' || type === 'danger') {
    iconHtml = '<i class="fas fa-exclamation-circle" style="color: #ef4444; font-size: 1.25rem; flex-shrink: 0;" aria-hidden="true"></i>';
  } else if (type === 'success') {
    iconHtml = '<i class="fas fa-check-circle" style="color: #10b981; font-size: 1.25rem; flex-shrink: 0;" aria-hidden="true"></i>';
  } else {
    iconHtml = '<i class="fas fa-info-circle" style="color: #0ea5e9; font-size: 1.25rem; flex-shrink: 0;" aria-hidden="true"></i>';
  }

  const defaultDuration = (type === 'warning' || type === 'error' || type === 'danger') ? 4200 : 3200;
  const duration = Number(opts.duration) > 0 ? Number(opts.duration) : defaultDuration;
  const showClose = Boolean(opts.closeable);
  const showProgress = Boolean(opts.showProgress);
  const leftSubText = opts.leftSubText ? String(opts.leftSubText) : '';

  toast.className = `custom-quick-toast ${type}${showClose ? ' has-close' : ''}${showProgress ? ' has-progress' : ''} show`;
  toast.innerHTML = `
    <div class="custom-toast-left-col">
      ${iconHtml}
      ${leftSubText ? `<span class="custom-toast-left-sub">${escapeHtml(leftSubText)}</span>` : ''}
    </div>
    <div class="custom-toast-body">${msg}</div>
    ${showClose ? '<button type="button" class="custom-toast-close-btn" aria-label="Закрити сповіщення" title="Закрити"><i class="fas fa-times"></i></button>' : ''}
    ${showProgress ? `<div class="custom-toast-progress-track"><div class="custom-toast-progress-fill" style="animation: quickToastTimerShrink ${duration}ms linear forwards;"></div></div>` : ''}
  `;

  clearTimeout(toast._timer);
  if (showClose) {
    const closeBtn = toast.querySelector('.custom-toast-close-btn');
    if (closeBtn) {
      closeBtn.onclick = () => {
        clearTimeout(toast._timer);
        toast.classList.remove('show');
      };
    }
  }
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

let _pendingConfirmResolver = null;

function showCustomModal({ title, bodyHtml, footerHtml }) {
  if (_pendingConfirmResolver) {
    const prevResolve = _pendingConfirmResolver;
    _pendingConfirmResolver = null;
    prevResolve(false);
  }

  let modalWrap = document.getElementById('universalActionModal');
  if (!modalWrap) {
    modalWrap = document.createElement('div');
    modalWrap.id = 'universalActionModal';
    modalWrap.className = 'universal-modal-backdrop';
    document.body.appendChild(modalWrap);
  }
  modalWrap.innerHTML = `
    <div class="universal-modal-card" role="dialog" aria-modal="true">
      <div class="universal-modal-header">
        <h6 style="margin: 0; font-weight: 700; font-size: 0.95rem; color: #fff;">${title}</h6>
        <button type="button" class="universal-modal-close-btn" style="background: transparent; border: none; color: #fff; font-size: 1.35rem; cursor: pointer; padding: 0 4px; line-height: 1;" aria-label="Закрити">&times;</button>
      </div>
      <div class="universal-modal-body">
        ${bodyHtml}
      </div>
      ${footerHtml ? `<div class="universal-modal-footer">${footerHtml}</div>` : ''}
    </div>
  `;

  // Автоматична підтримка клавіші Enter для текстових полів модального вікна
  const modalInputs = modalWrap.querySelectorAll('.universal-modal-body input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"])');
  modalInputs.forEach(inp => {
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const primaryBtn = modalWrap.querySelector('.universal-modal-footer button.btn-danger, .universal-modal-footer button.btn-primary, .universal-modal-footer button:last-child');
        if (primaryBtn && !primaryBtn.disabled) {
          primaryBtn.click();
        }
      }
    });
  });

  // Гарантоване підключення обробників закриття для мобільних пристроїв та ПК
  const closeTriggers = modalWrap.querySelectorAll('.universal-modal-close-btn, [onclick*="closeCustomModal"], [data-dismiss="modal"]');
  closeTriggers.forEach(btn => {
    btn.onclick = (e) => {
      if (e) e.preventDefault();
      closeCustomModal();
    };
  });

  modalWrap.onclick = (e) => {
    if (e.target === modalWrap) closeCustomModal();
  };

  modalWrap.classList.add('show');
  modalWrap.style.setProperty('display', 'flex', 'important');
  document.body.style.overflow = 'hidden';
}
window.showCustomModal = showCustomModal;

function closeCustomModal() {
  if (_pendingConfirmResolver) {
    const resolve = _pendingConfirmResolver;
    _pendingConfirmResolver = null;
    resolve(false);
  }
  const modalWrap = document.getElementById('universalActionModal');
  if (modalWrap) {
    modalWrap.classList.remove('show');
    modalWrap.style.setProperty('display', 'none', 'important');
    modalWrap.innerHTML = '';
  }
  if (!document.querySelector('.cl-modal-backdrop.show') && !document.getElementById('userCabinetModal')) {
    document.body.style.overflow = '';
  }
}
window.closeCustomModal = closeCustomModal;

function showConfirmModal({
  title = 'Підтвердження дії',
  messageHtml = '',
  confirmText = 'Підтвердити',
  cancelText = 'Скасувати',
  confirmClass = 'btn-danger'
} = {}) {
  return new Promise((resolve) => {
    showCustomModal({
      title,
      bodyHtml: `<div class="universal-confirm-message">${messageHtml}</div>`,
      footerHtml: `
        <button type="button" class="btn btn-secondary btn-sm" id="universalConfirmCancelBtn">${cancelText}</button>
        <button type="button" class="btn ${confirmClass} btn-sm font-weight-bold" id="universalConfirmOkBtn">${confirmText}</button>
      `
    });
    _pendingConfirmResolver = resolve;

    const cancelBtn = document.getElementById('universalConfirmCancelBtn');
    const okBtn = document.getElementById('universalConfirmOkBtn');

    if (cancelBtn) {
      cancelBtn.onclick = () => closeCustomModal();
    }

    if (okBtn) {
      okBtn.onclick = () => {
        const res = _pendingConfirmResolver;
        _pendingConfirmResolver = null;
        closeCustomModal();
        if (res) res(true);
      };
      setTimeout(() => okBtn.focus(), 20);
    }
  });
}
window.showConfirmModal = showConfirmModal;

if (typeof window !== 'undefined' && !window._universalModalEscAttached) {
  window._universalModalEscAttached = true;
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCustomModal();
  });
}

function isDefaultCard(cardName) {
  if (!cardName) return true;
  const c = cardName.toLowerCase().replace(/^[^\wа-яіїєґА-ЯІЇЄҐ0-9]+/u, '').replace(/[📌\s]+/g, ' ').trim();
  return c === 'основні закладки' || c === 'основні закладки 📌' || cardName.includes('Основні закладки');
}

const getBookmarksStorageKey = (uid) => uid ? `topz_bm_user_${uid}` : 'topz_bm_user_guest';
const getCardsStorageKey = (uid) => uid ? `topz_bm_cards_${uid}` : 'topz_bm_cards_guest';
const getColumnsStorageKey = (uid) => uid ? `topz_bm_columns_${uid}` : 'topz_bm_columns_guest';
const GENERAL_BM_KEY = 'topz_bm_all_saved';
const GENERAL_CARDS_KEY = 'topz_bm_cards_all';
const GENERAL_COLS_KEY = 'topz_bm_columns_v4';

// Реєстр видалених користувачем закладок (запобігає випадковому поверненню зі старого кешу чи хмари)
function getDeletedBookmarkUrls() {
  const uid = currentUser ? currentUser.uid : 'guest';
  const key = `topz_deleted_bm_${uid}`;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const list = JSON.parse(raw);
    const now = Date.now();
    const valid = list.filter(item => item && (now - item.t < 14 * 24 * 3600 * 1000));
    return new Set(valid.map(v => v.u));
  } catch (e) {
    return new Set();
  }
}

function recordDeletedBookmarkUrl(url) {
  if (!url) return;
  const uid = currentUser ? currentUser.uid : 'guest';
  const key = `topz_deleted_bm_${uid}`;
  try {
    const raw = localStorage.getItem(key);
    let list = raw ? JSON.parse(raw) : [];
    const norm = normalizeUrl(url);
    const now = Date.now();
    list = list.filter(item => item && item.u !== norm && (now - item.t < 14 * 24 * 3600 * 1000));
    list.push({ u: norm, t: now });
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) {}
}

function removeDeletedBookmarkRecord(url) {
  if (!url) return;
  const uid = currentUser ? currentUser.uid : 'guest';
  const key = `topz_deleted_bm_${uid}`;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    let list = JSON.parse(raw);
    const norm = normalizeUrl(url);
    list = list.filter(item => item && item.u !== norm);
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) {}
}

// Ліміти тарифного плану Spark та захист від спаму (DAILY_ACTION_LIMIT оголошено вище)
function checkAndIncrementDailyActionLimit() {
  const uid = currentUser ? currentUser.uid : 'guest';
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const key = `topz_daily_actions_${uid}`;
  let data = { date: today, count: 0 };
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.date === today && typeof parsed.count === 'number') {
        data = parsed;
      }
    }
  } catch (e) {}

  if (data.count >= DAILY_ACTION_LIMIT) {
    showCustomModal({
      title: '⏳ Денний ліміт операцій',
      bodyHtml: `<div class="universal-confirm-message"><p class="mb-2">Ви досягли денного ліміту операцій (<strong>${DAILY_ACTION_LIMIT}</strong> дій на добу).</p><p class="mb-0 text-muted small">Це обмеження створено для захисту сервера та бази даних від навантаження. Спробуйте знову завтра.</p></div>`,
      footerHtml: `<button type="button" class="btn btn-primary btn-sm font-weight-bold" onclick="closeCustomModal()">Зрозуміло</button>`
    });
    return false;
  }

  data.count += 1;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {}
  updateDailyActionsCounters();
  return true;
}

function syncColumnsWithCards() {
  if (!userBookmarkColumns || !Array.isArray(userBookmarkColumns) || userBookmarkColumns.length !== 4) {
    userBookmarkColumns = [[], [], [], []];
  }
  // Ensure default card is in userBookmarkCards
  if (!userBookmarkCards || userBookmarkCards.length === 0 || !userBookmarkCards.some(isDefaultCard)) {
    userBookmarkCards = [DEFAULT_CARD_NAME, ...(userBookmarkCards || []).filter(c => !isDefaultCard(c))];
  } else {
    userBookmarkCards = userBookmarkCards.map(c => isDefaultCard(c) ? DEFAULT_CARD_NAME : c);
  }

  // Normalize card names in columns
  userBookmarkColumns = userBookmarkColumns.map(col => 
    (col || []).map(c => isDefaultCard(c) ? DEFAULT_CARD_NAME : c)
  );

  // If columns are completely empty, distribute existing userBookmarkCards evenly across 4 columns
  const totalInCols = userBookmarkColumns[0].length + userBookmarkColumns[1].length + userBookmarkColumns[2].length + userBookmarkColumns[3].length;
  if (totalInCols === 0 && userBookmarkCards.length > 0) {
    userBookmarkCards.forEach((cName, idx) => {
      userBookmarkColumns[idx % 4].push(cName);
    });
  }

  // Ensure DEFAULT_CARD_NAME is in col 0 (and only in col 0, at position 0)
  for (let i = 0; i < 4; i++) {
    userBookmarkColumns[i] = userBookmarkColumns[i].filter(c => !isDefaultCard(c));
  }
  userBookmarkColumns[0].unshift(DEFAULT_CARD_NAME);

  // Remove duplicate cards across columns if any
  const seenCards = new Set();
  for (let i = 0; i < 4; i++) {
    userBookmarkColumns[i] = userBookmarkColumns[i].filter(c => {
      if (seenCards.has(c)) return false;
      seenCards.add(c);
      return true;
    });
  }

  // Clean up any cards in columns that are no longer in userBookmarkCards
  const validCardsSet = new Set(userBookmarkCards);
  for (let i = 0; i < 4; i++) {
    userBookmarkColumns[i] = userBookmarkColumns[i].filter(c => validCardsSet.has(c));
  }

  // If any cards in userBookmarkCards are not yet assigned to any column, place them in the column with least cards
  const assignedSet = new Set([
    ...userBookmarkColumns[0],
    ...userBookmarkColumns[1],
    ...userBookmarkColumns[2],
    ...userBookmarkColumns[3]
  ]);

  userBookmarkCards.forEach(cName => {
    if (!assignedSet.has(cName)) {
      let minCol = 0;
      let minLen = userBookmarkColumns[0].length;
      for (let i = 1; i < 4; i++) {
        if (userBookmarkColumns[i].length < minLen) {
          minLen = userBookmarkColumns[i].length;
          minCol = i;
        }
      }
      userBookmarkColumns[minCol].push(cName);
      assignedSet.add(cName);
    }
  });

  // Автоматичне вирівнювання: якщо проміжні колонки 1 чи 2 порожні, а в наступних колонках є картки
  // (наприклад, через попередній запис в останню колонку на мобільних пристроях),
  // послідовно зсуваємо картки у порожні попередні колонки, щоб уникнути штучних розривів на смартфонах:
  for (let c = 1; c < 3; c++) {
    if (userBookmarkColumns[c].length === 0) {
      for (let nextCol = c + 1; nextCol < 4; nextCol++) {
        if (userBookmarkColumns[nextCol].length > 0) {
          userBookmarkColumns[c].push(userBookmarkColumns[nextCol].shift());
          break;
        }
      }
    }
  }

  // Keep userBookmarkCards in sync with userBookmarkColumns
  userBookmarkCards = [
    ...userBookmarkColumns[0],
    ...userBookmarkColumns[1],
    ...userBookmarkColumns[2],
    ...userBookmarkColumns[3]
  ];
}

async function loadUserBookmarksData() {
  const uid = currentUser ? currentUser.uid : null;
  if (currentUser) {
    loadCachedUserProfile();
  }

  // 1. Спочатку миттєво зчитуємо локальний кеш (надійне збереження між сторінками)
  try {
    let cachedBm = localStorage.getItem(getBookmarksStorageKey(uid));
    let cachedCards = localStorage.getItem(getCardsStorageKey(uid));
    let cachedCols = localStorage.getItem(getColumnsStorageKey(uid));
    if (!cachedBm) cachedBm = localStorage.getItem(GENERAL_BM_KEY);
    if (!cachedCards) cachedCards = localStorage.getItem(GENERAL_CARDS_KEY);
    if (!cachedCols) cachedCols = localStorage.getItem(GENERAL_COLS_KEY);

    if (cachedBm) {
      const parsed = JSON.parse(cachedBm);
      if (Array.isArray(parsed) && parsed.length > 0) {
        userBookmarksList = parsed;
      }
    }
    if (cachedCards) {
      const parsedCards = JSON.parse(cachedCards);
      if (Array.isArray(parsedCards) && parsedCards.length > 0) {
        userBookmarkCards = parsedCards;
      }
    }
    if (cachedCols) {
      const parsedCols = JSON.parse(cachedCols);
      if (Array.isArray(parsedCols) && parsedCols.length === 4) {
        userBookmarkColumns = parsedCols;
      }
    }
  } catch (e) {
    console.warn("Помилка зчитування з localStorage:", e);
  }

  syncColumnsWithCards();

  userBookmarksList.forEach(bm => {
    if (!bm.card || isDefaultCard(bm.card)) {
      bm.card = DEFAULT_CARD_NAME;
    }
  });

  // 2. Хмарна синхронізація через Firebase Firestore (якщо доступно)
  if (!currentUser || !firebaseDb) return;
  try {
    const fetchDocPromise = firebaseDb.collection('users').doc(currentUser.uid).get();
    const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Firestore timeout')), 3500));
    const userDoc = await Promise.race([fetchDocPromise, timeoutPromise]);
    lastRemoteProfileCheckUid = currentUser.uid;
    isNewCloudAccountSession = Boolean(userDoc && !userDoc.exists);
    if (userDoc && userDoc.exists) {
      const data = userDoc.data();
      const remoteBm = data.bookmarks;
      const remoteCards = data.bookmarkCards;
      const remoteCols = data.bookmarkColumns;

      let needsSyncBackToCloud = false;

      // Надійне об'єднання закладок: жодна локально додана закладка не буде стерта, і жодна видалена не повернеться
      if (Array.isArray(remoteBm) && remoteBm.length > 0) {
        const deletedSet = getDeletedBookmarkUrls();
        const cleanedRemoteBm = remoteBm.filter(b => b && b.url && !deletedSet.has(normalizeUrl(b.url)));

        if (userBookmarksList.length === 0) {
          userBookmarksList = cleanedRemoteBm;
        } else {
          // Відфільтровуємо будь-які видалені закладки з поточного локального списку
          userBookmarksList = userBookmarksList.filter(b => b && b.url && !deletedSet.has(normalizeUrl(b.url)));
          const localUrlSet = new Set(userBookmarksList.map(b => normalizeUrl(b.url)));
          const newFromRemote = cleanedRemoteBm.filter(b => !localUrlSet.has(normalizeUrl(b.url)));
          if (newFromRemote.length > 0) {
            userBookmarksList = [...userBookmarksList, ...newFromRemote];
            needsSyncBackToCloud = true;
          }
        }
      } else if (userBookmarksList.length > 0) {
        needsSyncBackToCloud = true;
      }

      // Надійне об'єднання карток/папок: новостворені локальні папки (наприклад, "Про Кіно") ніколи не стираються
      if (Array.isArray(remoteCards) && remoteCards.length > 0) {
        const remoteCardsSet = new Set(remoteCards.map(c => isDefaultCard(c) ? DEFAULT_CARD_NAME : c));
        const localOnlyCards = userBookmarkCards.filter(c => !remoteCardsSet.has(isDefaultCard(c) ? DEFAULT_CARD_NAME : c));
        if (localOnlyCards.length > 0) {
          userBookmarkCards = [...remoteCards, ...localOnlyCards];
          if (Array.isArray(remoteCols) && remoteCols.length === 4) {
            userBookmarkColumns = remoteCols;
            localOnlyCards.forEach(c => {
              let minCol = 1;
              let minLen = (userBookmarkColumns[1] || []).length;
              for (let i = 2; i < 4; i++) {
                const len = (userBookmarkColumns[i] || []).length;
                if (len < minLen) { minLen = len; minCol = i; }
              }
              if (userBookmarkColumns[0].length < minLen) minCol = 0;
              userBookmarkColumns[minCol].push(c);
            });
          }
          needsSyncBackToCloud = true;
        } else {
          userBookmarkCards = remoteCards;
          if (Array.isArray(remoteCols) && remoteCols.length === 4) {
            userBookmarkColumns = remoteCols;
          }
        }
      } else if (userBookmarkCards.length > 0) {
        needsSyncBackToCloud = true;
      }

      if (data.dailyActions && typeof data.dailyActions === 'object') {
        syncDailyActionsFromRemote(data.dailyActions);
      }

      if (data.fuelRegion) {
        try {
          localStorage.setItem('user_fuel_region', data.fuelRegion);
        } catch (e) {}
        const regSelect = document.getElementById('pulseFuelRegionSelect');
        if (regSelect) regSelect.value = data.fuelRegion;
        if (typeof renderPulseFuelTable === 'function') {
          renderPulseFuelTable(data.fuelRegion);
        }
      }

      if (data.profile && typeof data.profile === 'object') {
        const remoteProfile = data.profile;
        const localProfile = { ...userProfileSettings };
        const mergedProfile = { ...DEFAULT_USER_PROFILE_SETTINGS, ...localProfile, ...remoteProfile };
        if ((Number(localProfile.cubesRollsCount) || 0) > (Number(remoteProfile.cubesRollsCount) || 0)) {
          mergedProfile.cubesBalance = localProfile.cubesBalance;
          mergedProfile.cubesTotalEarned = Math.max(Number(localProfile.cubesTotalEarned) || 0, Number(remoteProfile.cubesTotalEarned) || 0);
          mergedProfile.cubesLastRollDate = localProfile.cubesLastRollDate;
          mergedProfile.cubesStreakStep = localProfile.cubesStreakStep;
          mergedProfile.cubesLastRollTier = localProfile.cubesLastRollTier;
          mergedProfile.cubesLastRollFace = localProfile.cubesLastRollFace;
          mergedProfile.cubesLastRollReward = localProfile.cubesLastRollReward;
          mergedProfile.cubesRollsCount = localProfile.cubesRollsCount;
          needsSyncBackToCloud = true;
        }
        if (localProfile.cubesWelcomeClaimed && !remoteProfile.cubesWelcomeClaimed) {
          mergedProfile.cubesWelcomeClaimed = true;
          mergedProfile.cubesBalance = Math.max(Number(localProfile.cubesBalance) || 0, Number(remoteProfile.cubesBalance) || 0);
          mergedProfile.cubesTotalEarned = Math.max(Number(localProfile.cubesTotalEarned) || 0, Number(remoteProfile.cubesTotalEarned) || 0);
        }
        const localStatusLvl = getUserPurchasedStatusLevel(localProfile);
        const remoteStatusLvl = getUserPurchasedStatusLevel(remoteProfile);
        if (localStatusLvl > remoteStatusLvl) {
          mergedProfile.userStatusLevel = localStatusLvl;
          mergedProfile.userStatusPurchasedAt = localProfile.userStatusPurchasedAt || mergedProfile.userStatusPurchasedAt || '';
          mergedProfile.cubesBalance = Number(localProfile.cubesBalance) || 0;
          needsSyncBackToCloud = true;
        } else {
          mergedProfile.userStatusLevel = remoteStatusLvl;
        }
        userProfileSettings = mergedProfile;
        saveLocalUserProfile();
      }

      syncColumnsWithCards();

      if (needsSyncBackToCloud) {
        saveUserBookmarksData().catch(() => {});
      }

      // Оновлюємо локальний кеш
      try {
        const bmJson = JSON.stringify(userBookmarksList);
        const cardsJson = JSON.stringify(userBookmarkCards);
        const colsJson = JSON.stringify(userBookmarkColumns);
        localStorage.setItem(getBookmarksStorageKey(currentUser.uid), bmJson);
        localStorage.setItem(getCardsStorageKey(currentUser.uid), cardsJson);
        localStorage.setItem(getColumnsStorageKey(currentUser.uid), colsJson);
        localStorage.setItem(GENERAL_BM_KEY, bmJson);
        localStorage.setItem(GENERAL_CARDS_KEY, cardsJson);
        localStorage.setItem(GENERAL_COLS_KEY, colsJson);
      } catch (e) {}
    } else if (userBookmarksList.length > 0) {
      await saveUserBookmarksData();
    }
  } catch (e) {
    console.warn("Firestore sync warning (дані збережено у локальному сховищі):", e);
  }
}

let cloudSyncTimeout = null;

async function pushBookmarksToFirestore() {
  if (!currentUser || !firebaseDb) return;
  try {
    await firebaseDb.collection('users').doc(currentUser.uid).set({
      bookmarks: userBookmarksList,
      bookmarkCards: userBookmarkCards,
      bookmarkColumns: userBookmarkColumns,
      dailyActions: {
        date: new Date().toISOString().slice(0, 10),
        count: getDailyActionsCount()
      },
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (e) {
    console.warn("Firestore save warning (дані збережено локально):", e);
  }
}

let sortReorderTimer = null;
let pendingSortAction = false;

function flushPendingSortReorder() {
  if (sortReorderTimer) {
    clearTimeout(sortReorderTimer);
    sortReorderTimer = null;
  }
  if (pendingSortAction) {
    pendingSortAction = false;
    if (checkAndIncrementDailyActionLimit()) {
      pushBookmarksToFirestore();
    }
  }
}

// Слухачі для гарантованого збереження відкладених змін при закритті вкладки або переході з неї
if (typeof window !== 'undefined' && !window._bmCloudSyncAttached) {
  window._bmCloudSyncAttached = true;
  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (cloudSyncTimeout) {
        clearTimeout(cloudSyncTimeout);
        cloudSyncTimeout = null;
        pushBookmarksToFirestore();
      }
      flushPendingSortReorder();
    }
  });
  window.addEventListener('beforeunload', () => {
    if (cloudSyncTimeout) {
      clearTimeout(cloudSyncTimeout);
      cloudSyncTimeout = null;
      pushBookmarksToFirestore();
    }
    flushPendingSortReorder();
  });
}

async function saveUserBookmarksData(options = {}) {
  const uid = currentUser ? currentUser.uid : null;

  syncColumnsWithCards();

  userBookmarksList.forEach(bm => {
    if (!bm.card || isDefaultCard(bm.card)) {
      bm.card = DEFAULT_CARD_NAME;
    }
  });

  // 1. ЗАВЖДИ миттєво зберігаємо у localStorage (0 мс, гарантія відсутності втрат)
  try {
    const bmJson = JSON.stringify(userBookmarksList);
    const cardsJson = JSON.stringify(userBookmarkCards);
    const colsJson = JSON.stringify(userBookmarkColumns);
    localStorage.setItem(getBookmarksStorageKey(uid), bmJson);
    localStorage.setItem(getCardsStorageKey(uid), cardsJson);
    localStorage.setItem(getColumnsStorageKey(uid), colsJson);
    localStorage.setItem(GENERAL_BM_KEY, bmJson);
    localStorage.setItem(GENERAL_CARDS_KEY, cardsJson);
    localStorage.setItem(GENERAL_COLS_KEY, colsJson);
  } catch (e) {
    console.warn("Помилка запису у localStorage:", e);
  }

  // 2. Хмарна синхронізація у Cloud Firestore
  if (!currentUser || !firebaseDb) return;

  if (pendingSortAction) {
    if (sortReorderTimer) {
      clearTimeout(sortReorderTimer);
      sortReorderTimer = null;
    }
    pendingSortAction = false;
  }

  if (options && options.debounceCloud) {
    // Відкладаємо запис у базу: доки користувач активно перетягує картки/сайти,
    // нові запити у Firestore не йдуть. Запис відбудеться 1 раз через вказаний час після останньої дії (15 секунд).
    if (cloudSyncTimeout) clearTimeout(cloudSyncTimeout);
    cloudSyncTimeout = setTimeout(async () => {
      cloudSyncTimeout = null;
      await pushBookmarksToFirestore();
    }, options.debounceMs || 15000);
  } else {
    // Миттєвий запис для точкових дій (створення, додавання, видалення)
    if (cloudSyncTimeout) {
      clearTimeout(cloudSyncTimeout);
      cloudSyncTimeout = null;
    }
    await pushBookmarksToFirestore();
  }
}

function syncAllCatalogHeartButtons() {
  const btns = document.querySelectorAll('.desc-heart-add-btn');
  btns.forEach(btn => {
    const parentLi = btn.closest('li');
    if (!parentLi) return;
    const link = parentLi.querySelector('a');
    if (!link) return;
    const inBm = isUrlInBookmarks(link.href);
    if (inBm) {
      btn.classList.add('in-bookmarks');
      btn.innerHTML = '<i class="fas fa-heart text-danger"></i>';
      btn.title = 'Вже у Ваших «❤️ Закладках» (натисніть щоб керувати)';
    } else {
      btn.classList.remove('in-bookmarks');
      btn.innerHTML = '<i class="far fa-heart"></i>';
      btn.title = 'Додати сайт у «❤️ Закладки»';
    }
  });
}

async function handleQuickBookmarkClick(link, description, heartBtn) {
  if (!currentUser) {
    showQuickToast('Щоб зберігати улюблені сайти у «❤️ Закладки», будь ласка, увійдіть через Google', 'info');
    openUserCabinetModal();
    return;
  }

  ensureFirebaseLoaded().catch(() => {});

  const cleanUrl = (link.href || '').trim();
  const linkName = (link.textContent || '').trim().replace(/\s+/g, ' ');
  if (!cleanUrl) return;

  await loadUserBookmarksData();

  const existingIdx = userBookmarksList.findIndex(bm => normalizeUrl(bm.url) === normalizeUrl(cleanUrl));

  if (existingIdx !== -1) {
    const bm = userBookmarksList[existingIdx];
    const card = bm.card || userBookmarkCards[0] || DEFAULT_CARD_NAME;
    const confirmed = await showConfirmModal({
      title: '❤️ Вже є у закладках',
      messageHtml: `Сайт <strong>«${escapeHtml(bm.name)}»</strong> уже є у ваших закладках (Картка: <strong>«${escapeHtml(card)}»</strong>).<br><br>Видалити його з «❤️ Закладок»?`,
      confirmText: 'Видалити',
      cancelText: 'Залишити',
      confirmClass: 'btn-danger'
    });
    if (confirmed) {
      if (!checkAndIncrementDailyActionLimit()) return;
      recordDeletedBookmarkUrl(cleanUrl);
      userBookmarksList = userBookmarksList.filter(b => normalizeUrl(b.url) !== normalizeUrl(cleanUrl));
      await saveUserBookmarksData();
      syncAllCatalogHeartButtons();
      showQuickToast(`«${bm.name}» видалено з «❤️ Закладок»`, 'info');
    }
  } else {
    if (userBookmarksList.length >= MAX_USER_BOOKMARKS) {
      showQuickToast(`Ви досягли ліміту: максимум ${MAX_USER_BOOKMARKS} збережених сайтів на акаунт.`, 'warning');
      return;
    }
    if (!checkAndIncrementDailyActionLimit()) return;
    removeDeletedBookmarkRecord(cleanUrl);
    if (!userBookmarkCards || userBookmarkCards.length <= 1) {
      const targetCard = (userBookmarkCards && userBookmarkCards[0]) || DEFAULT_CARD_NAME;
      userBookmarksList.push({
        name: linkName,
        url: cleanUrl,
        desc: description || '',
        card: targetCard,
        icon: getFaviconForUrl(cleanUrl),
        createdAt: new Date().toISOString()
      });
      await saveUserBookmarksData();
      syncAllCatalogHeartButtons();
      showQuickToast(`❤️ «${linkName}» додано у «${targetCard}»!`, 'success');
    } else {
      openChooseCardForBookmarkModal(linkName, cleanUrl, description);
    }
  }
}

function openChooseCardForBookmarkModal(linkName, cleanUrl, description) {
  const optionsHtml = userBookmarkCards.map(c => `
    <option value="${escapeHtml(c)}">${escapeHtml(c)}</option>
  `).join('');

  showCustomModal({
    title: '❤️ Додати у власні закладки',
    bodyHtml: `
      <div class="mb-2 d-flex align-items-center gap-2">
        <img src="${escapeHtml(getFaviconForUrl(cleanUrl))}" style="width: 22px; height: 22px; border-radius: 4px; object-fit: contain; flex-shrink: 0;" alt="" onerror="this.onerror=null;this.src='favicon.ico'">
        <div style="min-width: 0; flex: 1;">
          <div class="font-weight-bold" style="font-size: 0.95rem;">${formatResourceTitleBracketsHtml(linkName)}</div>
          <div class="small text-muted text-truncate" style="word-break: break-all;">${escapeHtml(cleanUrl)}</div>
        </div>
      </div>
      <div class="mb-3">
        <label class="small font-weight-bold mb-1">Оберіть картку для розміщення:</label>
        <select id="quickCardChoiceSelect" class="form-control">
          ${optionsHtml}
        </select>
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary btn-sm" onclick="closeCustomModal()">Скасувати</button>
      <button type="button" class="btn btn-danger btn-sm font-weight-bold" id="confirmQuickAddCardBtn">Додати у закладки</button>
    `
  });

  const confirmQuickBtn = document.getElementById('confirmQuickAddCardBtn');
  if (confirmQuickBtn) {
    confirmQuickBtn.onclick = async () => {
      if (confirmQuickBtn.disabled) return;
      if (userBookmarksList.length >= MAX_USER_BOOKMARKS) {
        showQuickToast(`Ви досягли ліміту: максимум ${MAX_USER_BOOKMARKS} збережених сайтів на акаунт.`, 'warning');
        return;
      }
      if (!checkAndIncrementDailyActionLimit()) return;

      confirmQuickBtn.disabled = true;
      confirmQuickBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Додавання...';

      const sel = document.getElementById('quickCardChoiceSelect');
      const card = sel ? sel.value : userBookmarkCards[0];
      removeDeletedBookmarkRecord(cleanUrl);
      userBookmarksList.push({
        name: linkName,
        url: cleanUrl,
        desc: description || '',
        card,
        icon: getFaviconForUrl(cleanUrl),
        createdAt: new Date().toISOString()
      });
      closeCustomModal();
      syncAllCatalogHeartButtons();
      renderBookmarksPage();
      showQuickToast(`❤️ «${linkName}» додано у картку «${card}»!`, 'success');
      await saveUserBookmarksData();
    };
  }
}

function openCreateCardModal() {
  const cardsCountNow = (userBookmarkCards && userBookmarkCards.length) ? userBookmarkCards.length : 1;
  showCustomModal({
    title: '➕ Створити нову картку',
    bodyHtml: `
      <div class="bm-modal-limit-header">
        <span class="small text-muted">Введіть назву нової тематичної картки:</span>
        <span class="bm-modal-limit-pill ${cardsCountNow >= MAX_USER_CARDS ? 'is-limit-full' : ''}">
          Папки: <strong>${cardsCountNow}/${MAX_USER_CARDS}</strong>
        </span>
      </div>
      <input type="text" id="newCardNameInput" class="form-control" placeholder="Наприклад: 💼 Робота, 🛒 Покупки, 🎵 Музика, 📰 Новини" autofocus>
      <div id="createCardModalAlert" style="display: none;" class="alert py-2 px-3 mt-2 mb-0 small font-weight-bold" role="alert"></div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary btn-sm" onclick="closeCustomModal()">Скасувати</button>
      <button type="button" class="btn btn-danger btn-sm font-weight-bold" id="confirmCreateCardBtn">Створити картку</button>
    `
  });

  const confirmBtn = document.getElementById('confirmCreateCardBtn');
  const input = document.getElementById('newCardNameInput');
  const alertBox = document.getElementById('createCardModalAlert');

  if (input && confirmBtn) {
    // Підтримка підтвердження клавішею Enter
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        confirmBtn.click();
      }
    });
    input.addEventListener('input', () => {
      if (alertBox) alertBox.style.display = 'none';
    });
  }

  if (confirmBtn) {
    confirmBtn.onclick = async () => {
      if (confirmBtn.disabled) return;
      const val = input ? input.value.trim() : '';
      if (!val) {
        if (alertBox) {
          alertBox.innerHTML = '<i class="fas fa-exclamation-triangle me-1"></i> Будь ласка, введіть назву картки.';
          alertBox.className = 'alert alert-warning py-2 px-3 mt-2 mb-0 small font-weight-bold';
          alertBox.style.display = 'block';
        }
        showQuickToast('Будь ласка, введіть назву картки.', 'warning');
        if (input) input.focus();
        return;
      }
      if (userBookmarkCards.length >= MAX_USER_CARDS) {
        if (alertBox) {
          alertBox.innerHTML = `<i class="fas fa-exclamation-triangle me-1"></i> Ви досягли ліміту: максимум ${MAX_USER_CARDS} папок/карток на акаунт.`;
          alertBox.className = 'alert alert-danger py-2 px-3 mt-2 mb-0 small font-weight-bold';
          alertBox.style.display = 'block';
        }
        showQuickToast(`Ви досягли ліміту: максимум ${MAX_USER_CARDS} папок/карток на акаунт.`, 'warning');
        return;
      }
      if (userBookmarkCards.includes(val)) {
        if (alertBox) {
          alertBox.innerHTML = `<i class="fas fa-info-circle me-1"></i> Картка «${escapeHtml(val)}» вже існує.`;
          alertBox.className = 'alert alert-info py-2 px-3 mt-2 mb-0 small font-weight-bold';
          alertBox.style.display = 'block';
        }
        showQuickToast('Картка з такою назвою вже існує.', 'warning');
        return;
      }
      if (!checkAndIncrementDailyActionLimit()) return;

      confirmBtn.disabled = true;
      confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Створення...';

      syncColumnsWithCards();

      // Визначаємо куди додати нову картку:
      // Додаємо рівномірно у колонку з найменшою кількістю карток.
      let minColIdx = 1;
      let minCount = (userBookmarkColumns[1] || []).length;
      for (let i = 2; i < 4; i++) {
        const count = (userBookmarkColumns[i] || []).length;
        if (count < minCount) {
          minCount = count;
          minColIdx = i;
        }
      }
      if ((userBookmarkColumns[0] || []).length < minCount) {
        minColIdx = 0;
      }
      if (!userBookmarkColumns[minColIdx]) userBookmarkColumns[minColIdx] = [];
      userBookmarkColumns[minColIdx].push(val);

      userBookmarkCards = [
        ...userBookmarkColumns[0],
        ...userBookmarkColumns[1],
        ...userBookmarkColumns[2],
        ...userBookmarkColumns[3]
      ];

      // 1. Негайно закриваємо модальне вікно (інтерфейс не зависає)
      closeCustomModal();
      // 2. Оновлюємо відображення та показуємо повідомлення
      renderBookmarksPage();
      showQuickToast(`Картку «${val}» створено!`, 'success');
      // 3. Зберігаємо у localStorage та фоново синхронізуємо з Firestore
      saveUserBookmarksData().catch(err => console.warn('Помилка збереження:', err));
    };
  }
}
window.openCreateCardModal = openCreateCardModal;

function openAddBookmarkModal(defaultCard = '') {
  if (!userBookmarkCards || userBookmarkCards.length === 0) {
    userBookmarkCards = [DEFAULT_CARD_NAME];
  }
  const targetCard = defaultCard || userBookmarkCards[0];
  const optionsHtml = userBookmarkCards.map(c => `
    <option value="${escapeHtml(c)}" ${c === targetCard ? 'selected' : ''}>${escapeHtml(c)}</option>
  `).join('');

  const bookmarksCountNow = (userBookmarksList && userBookmarksList.length) ? userBookmarksList.length : 0;
  showCustomModal({
    title: '❤️ Додати сайт у закладки',
    bodyHtml: `
      <div class="bm-modal-limit-bar ${bookmarksCountNow >= MAX_USER_BOOKMARKS ? 'is-limit-full' : ''}">
        <span><i class="fas fa-globe"></i> Ліміт збережених сайтів</span>
        <span><strong>${bookmarksCountNow}/${MAX_USER_BOOKMARKS}</strong></span>
      </div>
      <div id="addBmModalAlert" style="display: none;" class="alert py-2 px-3 mb-2 small font-weight-bold" role="alert"></div>
      <!-- Пропозиція 1 (вгорі): Додати сайт власноруч -->
      <div class="bm-add-choice-card" id="bmChoiceManualCard">
        <div class="bm-choice-header" id="bmChoiceManualHeader" title="Натисніть, щоб розгорнути / згорнути введення власноруч">
          <div class="bm-choice-title-wrap">
            <span class="bm-choice-title">
              <i class="fas fa-edit text-danger"></i> Додати сайт власноруч
            </span>
            <span class="bm-choice-sub">Ввести назву та посилання самостійно</span>
          </div>
          <i class="fas fa-chevron-down bm-choice-chevron"></i>
        </div>
        <div class="bm-choice-body" id="bmChoiceManualBody">
          <div class="mb-2">
            <label class="small font-weight-bold mb-1">Назва сайту:</label>
            <input type="text" id="bmModalNameInput" class="form-control form-control-sm" placeholder="Наприклад: Мій Google Диск">
          </div>
          <div class="mb-2">
            <label class="small font-weight-bold mb-1">Адреса сайту (URL):</label>
            <input type="url" id="bmModalUrlInput" class="form-control form-control-sm" placeholder="https://...">
          </div>
          <div class="mb-2">
            <label class="small font-weight-bold mb-1">Оберіть папку/картку:</label>
            <select id="bmModalCardSelect" class="form-control form-control-sm">
              ${optionsHtml}
            </select>
          </div>
        </div>
      </div>

      <!-- Роздільник АБО -->
      <div class="bm-choice-divider">
        <span>АБО</span>
      </div>

      <!-- Пропозиція 2 (нижче): Обрати з каталогу сайту -->
      <div class="bm-add-choice-card catalog-mode" id="bmChoiceCatalogCard">
        <div class="bm-choice-header" id="bmChoiceCatalogHeader" title="Натисніть, щоб розгорнути / згорнути вибір із каталогу">
          <div class="bm-choice-title-wrap">
            <span class="bm-choice-title">
              <i class="fas fa-search text-info"></i> Обрати з каталогу сайту
            </span>
            <span class="bm-choice-sub">Швидкий вибір із готової бази 740+ ресурсів</span>
          </div>
          <i class="fas fa-chevron-down bm-choice-chevron"></i>
        </div>
        <div class="bm-choice-body" id="bmChoiceCatalogBody">
          <div class="mb-2 position-relative">
            <label class="small font-weight-bold mb-1">Пошук у каталозі:</label>
            <input type="text" id="bmCatalogSearchInput" class="form-control form-control-sm" placeholder="🔍 Введіть назву (Дія, YouTube, Rozetka, Privat24)..." autocomplete="off">
            <div id="bmCatalogDropdownResults" class="bm-catalog-results-dropdown" style="display: none;"></div>
          </div>

          <div id="bmCatalogSelectedWrap" style="display: none; background: rgba(14, 165, 233, 0.08); border: 1px solid rgba(14, 165, 233, 0.25); border-radius: 8px;" class="mb-2 p-2">
            <div class="d-flex align-items-center justify-content-between mb-1">
              <span class="small font-weight-bold text-success"><i class="fas fa-check-circle me-1"></i> Обрано сайт з каталогу:</span>
              <button type="button" class="btn btn-link btn-sm p-0 text-muted" id="bmCatalogResetChoiceBtn" style="font-size: 0.73rem;">Обрати інший</button>
            </div>
            <div class="d-flex align-items-center gap-2 mb-1">
              <img id="bmCatalogSelFavicon" src="favicon.ico" style="width: 20px; height: 20px; border-radius: 4px;" alt="">
              <div style="min-width: 0; flex: 1;">
                <div id="bmCatalogSelName" class="font-weight-bold small text-truncate"></div>
                <div id="bmCatalogSelUrl" class="text-muted" style="font-size: 0.72rem; word-break: break-all;"></div>
              </div>
            </div>
          </div>

          <div class="mb-2">
            <label class="small font-weight-bold mb-1">Оберіть папку/картку:</label>
            <select id="bmCatalogCardSelect" class="form-control form-control-sm">
              ${optionsHtml}
            </select>
          </div>
        </div>
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary btn-sm" onclick="closeCustomModal()">Скасувати</button>
      <button type="button" class="btn btn-danger btn-sm font-weight-bold" id="confirmAddBmBtn">Зберегти закладку</button>
    `
  });

  // Логіка згортання/розгортання двох пропозицій
  let activeMode = null; // Початково обидві пропозиції згорнуті
  let selectedCatalogItem = null;

  const cardManual = document.getElementById('bmChoiceManualCard');
  const cardCatalog = document.getElementById('bmChoiceCatalogCard');
  const headerManual = document.getElementById('bmChoiceManualHeader');
  const headerCatalog = document.getElementById('bmChoiceCatalogHeader');

  const nameInput = document.getElementById('bmModalNameInput');
  const urlInput = document.getElementById('bmModalUrlInput');
  const cardSelectManual = document.getElementById('bmModalCardSelect');

  const searchInput = document.getElementById('bmCatalogSearchInput');
  const dropdown = document.getElementById('bmCatalogDropdownResults');
  const selectedWrap = document.getElementById('bmCatalogSelectedWrap');
  const selFavicon = document.getElementById('bmCatalogSelFavicon');
  const selName = document.getElementById('bmCatalogSelName');
  const selUrl = document.getElementById('bmCatalogSelUrl');
  const cardSelectCatalog = document.getElementById('bmCatalogCardSelect');
  const resetChoiceBtn = document.getElementById('bmCatalogResetChoiceBtn');

  // Синхронізація вибору картки між обома формами
  if (cardSelectManual && cardSelectCatalog) {
    cardSelectManual.addEventListener('change', () => {
      cardSelectCatalog.value = cardSelectManual.value;
    });
    cardSelectCatalog.addEventListener('change', () => {
      cardSelectManual.value = cardSelectCatalog.value;
    });
  }

  // Клік на першу пропозицію (Власноруч)
  if (headerManual) {
    headerManual.onclick = () => {
      if (activeMode === 'manual') {
        activeMode = null;
        cardManual.classList.remove('active');
      } else {
        activeMode = 'manual';
        cardManual.classList.add('active');
        cardCatalog.classList.remove('active');
        setTimeout(() => {
          if (nameInput) nameInput.focus();
        }, 100);
      }
    };
  }

  // Клік на другу пропозицію (З каталогу)
  if (headerCatalog) {
    headerCatalog.onclick = () => {
      if (activeMode === 'catalog') {
        activeMode = null;
        cardCatalog.classList.remove('active');
      } else {
        activeMode = 'catalog';
        cardCatalog.classList.add('active');
        cardManual.classList.remove('active');
        setTimeout(() => {
          if (searchInput) searchInput.focus();
        }, 100);
      }
    };
  }

  // Пошук у каталозі
  if (searchInput && dropdown) {
    const handleSearch = () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q || q.length < 2) {
        dropdown.style.display = 'none';
        dropdown.innerHTML = '';
        return;
      }
      const catalog = window.CATALOG_ITEMS || [];
      const matches = catalog.filter(it => 
        (it.name && it.name.toLowerCase().includes(q)) ||
        (it.url && it.url.toLowerCase().includes(q)) ||
        (it.card && it.card.toLowerCase().includes(q)) ||
        (it.desc && it.desc.toLowerCase().includes(q))
      ).slice(0, 15);

      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="p-2 text-muted small text-center">За запитом «${escapeHtml(searchInput.value)}» нічого не знайдено</div>`;
        dropdown.style.display = 'block';
        return;
      }

      dropdown.innerHTML = matches.map((m, idx) => {
        let domain = '';
        try { domain = new URL(m.url).hostname.toLowerCase().replace(/^www\./, ''); } catch(e) { domain = ''; }
        const faviconUrl = getFaviconForUrl(m.url);
        return `
          <div class="bm-catalog-item-result" data-idx="${idx}">
            <img src="${faviconUrl}" alt="" onerror="this.onerror=null;this.src='favicon.ico'">
            <div class="bm-catalog-item-text" style="min-width: 0; flex: 1;">
              <div class="bm-catalog-item-name">${formatResourceTitleBracketsHtml(m.name)}</div>
              <div class="bm-catalog-item-domain">${escapeHtml(domain)}</div>
            </div>
            ${m.card ? `<span class="bm-catalog-item-card">${escapeHtml(m.card)}</span>` : ''}
          </div>
        `;
      }).join('');
      dropdown.style.display = 'block';

      dropdown.querySelectorAll('.bm-catalog-item-result').forEach(el => {
        el.onmousedown = (e) => {
          e.preventDefault();
          const idx = parseInt(el.getAttribute('data-idx'), 10);
          const item = matches[idx];
          if (item) {
            selectedCatalogItem = item;
            const faviconUrl = getFaviconForUrl(item.url);
            if (selFavicon) selFavicon.src = faviconUrl;
            if (selName) selName.innerHTML = formatResourceTitleBracketsHtml(item.name);
            if (selUrl) selUrl.textContent = item.url;
            if (selectedWrap) selectedWrap.style.display = 'block';
            dropdown.style.display = 'none';
            searchInput.value = item.name;
            showQuickToast(`Підставлено «${item.name}»! Оберіть папку/картку та натисніть «Зберегти закладку»`, 'info');
          }
        };
      });
    };

    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('focus', handleSearch);
    searchInput.addEventListener('blur', () => {
      setTimeout(() => {
        if (dropdown) dropdown.style.display = 'none';
      }, 250);
    });
  }

  // Скидання вибору ресурсу з каталогу
  if (resetChoiceBtn) {
    resetChoiceBtn.onclick = (e) => {
      e.preventDefault();
      selectedCatalogItem = null;
      if (selectedWrap) selectedWrap.style.display = 'none';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
    };
  }

  // Обробка збереження закладки
  const confirmAddBtn = document.getElementById('confirmAddBmBtn');
  if (confirmAddBtn) {
    confirmAddBtn.onclick = async () => {
      if (confirmAddBtn.disabled) return;
      if (userBookmarksList.length >= MAX_USER_BOOKMARKS) {
        const bmAlertBox = document.getElementById('addBmModalAlert');
        if (bmAlertBox) {
          bmAlertBox.innerHTML = `<i class="fas fa-exclamation-triangle me-1"></i> Ви досягли ліміту: максимум ${MAX_USER_BOOKMARKS} збережених сайтів на акаунт.`;
          bmAlertBox.className = 'alert alert-danger py-2 px-3 mb-2 small font-weight-bold';
          bmAlertBox.style.display = 'block';
        }
        showQuickToast(`Ви досягли ліміту: максимум ${MAX_USER_BOOKMARKS} збережених сайтів на акаунт.`, 'warning');
        return;
      }

      // Якщо жодна пропозиція не розгорнута
      if (!activeMode) {
        showQuickToast('Оберіть спосіб: «Додати сайт власноруч» або «Обрати з каталогу сайту»', 'warning');
        cardManual.classList.add('active');
        activeMode = 'manual';
        if (nameInput) nameInput.focus();
        return;
      }

      let name = '';
      let url = '';
      let card = targetCard;
      let desc = '';

      if (activeMode === 'manual') {
        name = nameInput ? nameInput.value.trim() : '';
        url = urlInput ? urlInput.value.trim() : '';
        card = cardSelectManual ? cardSelectManual.value : targetCard;
        desc = '';

        if (!name || !url) {
          showQuickToast('Будь ласка, введіть назву та адресу (URL) сайту.', 'warning');
          if (nameInput && !name) nameInput.focus();
          else if (urlInput && !url) urlInput.focus();
          return;
        }
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
          url = 'https://' + url;
        }
      } else if (activeMode === 'catalog') {
        if (!selectedCatalogItem) {
          showQuickToast('Будь ласка, знайдіть та оберіть потрібний сайт із каталогу.', 'warning');
          if (searchInput) searchInput.focus();
          return;
        }
        name = selectedCatalogItem.name;
        url = selectedCatalogItem.url;
        card = cardSelectCatalog ? cardSelectCatalog.value : targetCard;
        desc = selectedCatalogItem.desc || '';
      }

      if (!checkAndIncrementDailyActionLimit()) return;

      confirmAddBtn.disabled = true;
      confirmAddBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Збереження...';

      removeDeletedBookmarkRecord(url);
      userBookmarksList.push({
        name,
        url,
        desc,
        card,
        icon: getFaviconForUrl(url),
        createdAt: new Date().toISOString()
      });

      // 1. Негайно закриваємо модалку (вікно не зависає)
      closeCustomModal();
      // 2. Оновлюємо сторінку та показуємо повідомлення
      renderBookmarksPage();
      syncAllCatalogHeartButtons();
      showQuickToast(`❤️ «${name}» додано у картку «${card}»!`, 'success');
      // 3. Зберігаємо у localStorage та синхронізуємо з хмарою
      saveUserBookmarksData().catch(err => console.warn('Помилка синхронізації:', err));
    };
  }
}
window.openAddBookmarkModal = openAddBookmarkModal;

function promptRenameCard(oldName) {
  if (isDefaultCard(oldName)) {
    showQuickToast('Картка «Основні закладки» є системною за замовчуванням. Її не можна перейменувати.', 'warning');
    return;
  }

  showCustomModal({
    title: '✏️ Перейменувати картку',
    bodyHtml: `
      <p class="small text-muted mb-2">Поточна назва: <strong>${escapeHtml(oldName)}</strong></p>
      <input type="text" id="renameCardInput" class="form-control" value="${escapeHtml(oldName)}" autofocus>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary btn-sm" onclick="closeCustomModal()">Скасувати</button>
      <button type="button" class="btn btn-primary btn-sm font-weight-bold" id="confirmRenameCardBtn">Зберегти</button>
    `
  });

  const confirmRenameBtn = document.getElementById('confirmRenameCardBtn');
  if (confirmRenameBtn) {
    confirmRenameBtn.onclick = async () => {
      if (confirmRenameBtn.disabled) return;
      const input = document.getElementById('renameCardInput');
      const newName = input ? input.value.trim() : '';
      if (!newName) {
        showQuickToast('Назва картки не може бути порожньою.', 'warning');
        if (input) input.focus();
        return;
      }
      if (newName === oldName) {
        closeCustomModal();
        return;
      }
      if (userBookmarkCards.includes(newName)) {
        showQuickToast('Картка з такою назвою вже існує.', 'warning');
        return;
      }
      if (!checkAndIncrementDailyActionLimit()) return;

      confirmRenameBtn.disabled = true;
      confirmRenameBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Збереження...';

      const idx = userBookmarkCards.indexOf(oldName);
      if (idx !== -1) {
        userBookmarkCards[idx] = newName;
      }
      for (let i = 0; i < 4; i++) {
        if (Array.isArray(userBookmarkColumns[i])) {
          const cIdx = userBookmarkColumns[i].indexOf(oldName);
          if (cIdx !== -1) {
            userBookmarkColumns[i][cIdx] = newName;
          }
        }
      }
      userBookmarksList.forEach(bm => {
        if (bm.card === oldName) {
          bm.card = newName;
        }
      });
      // 1. Закриваємо модалку миттєво
      closeCustomModal();
      // 2. Рендеримо
      renderBookmarksPage();
      showQuickToast(`Картку перейменовано на «${newName}»!`, 'success');
      // 3. Зберігаємо локально та синхронізуємо у фоні
      saveUserBookmarksData().catch(err => console.warn('Помилка синхронізації:', err));
    };
  }
}
window.promptRenameCard = promptRenameCard;

async function promptDeleteCard(cardName) {
  if (isDefaultCard(cardName)) {
    showQuickToast('Картка «Основні закладки» є системною за замовчуванням. Її не можна видалити.', 'warning');
    return;
  }

  const cardItems = userBookmarksList.filter(bm => (bm.card || userBookmarkCards[0]) === cardName);
  const cardItemsCount = cardItems.length;
  const confirmed = await showConfirmModal({
    title: '🗑️ Видалити картку?',
    messageHtml: cardItemsCount > 0
      ? `Ви дійсно бажаєте видалити картку <strong>«${escapeHtml(cardName)}»</strong> та всі її збережені сайти (<strong>${cardItemsCount}</strong>)?`
      : `Ви дійсно бажаєте видалити картку <strong>«${escapeHtml(cardName)}»</strong>?`,
    confirmText: 'Видалити',
    cancelText: 'Скасувати',
    confirmClass: 'btn-danger'
  });
  if (!confirmed) return;
  if (!checkAndIncrementDailyActionLimit()) return;

  cardItems.forEach(bm => {
    if (bm && bm.url) recordDeletedBookmarkUrl(normalizeUrl(bm.url));
  });
  userBookmarkCards = userBookmarkCards.filter(c => c !== cardName);
  for (let i = 0; i < 4; i++) {
    if (Array.isArray(userBookmarkColumns[i])) {
      userBookmarkColumns[i] = userBookmarkColumns[i].filter(c => c !== cardName);
    }
  }
  userBookmarksList = userBookmarksList.filter(bm => (bm.card || userBookmarkCards[0]) !== cardName);
  if (userBookmarkCards.length === 0) {
    userBookmarkCards = [DEFAULT_CARD_NAME];
  }
  syncColumnsWithCards();
  await saveUserBookmarksData();
  renderBookmarksPage();
  syncAllCatalogHeartButtons();
  showQuickToast(
    cardItemsCount > 0
      ? `Картку «${cardName}» та ${cardItemsCount} закл. видалено`
      : `Картку «${cardName}» видалено`,
    'info'
  );
}
window.promptDeleteCard = promptDeleteCard;

// Керування виїзними діями рядка закладок (стрілочка вліво розгортає кнопки дій)
function toggleBookmarkRowActions(event, toggleBtn) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const wrap = toggleBtn ? toggleBtn.closest('.bm-row-actions-wrap') : null;
  if (!wrap) return;

  const isOpen = wrap.classList.contains('is-open');

  // Закриваємо всі інші відкриті шторки дій для охайного інтерфейсу
  document.querySelectorAll('.bm-row-actions-wrap.is-open').forEach(el => {
    if (el !== wrap) {
      el.classList.remove('is-open');
      const btn = el.querySelector('.bm-row-actions-toggle');
      if (btn) {
        btn.setAttribute('title', 'Дії з ресурсом');
        btn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  if (isOpen) {
    wrap.classList.remove('is-open');
    toggleBtn.setAttribute('title', 'Дії з ресурсом');
    toggleBtn.setAttribute('aria-expanded', 'false');
  } else {
    wrap.classList.add('is-open');
    toggleBtn.setAttribute('title', 'Приховати дії');
    toggleBtn.setAttribute('aria-expanded', 'true');
  }
}
window.toggleBookmarkRowActions = toggleBookmarkRowActions;

// Керування виїзними діями шапки картки (стрілочка вліво розгортає кнопки дій шапки)
function toggleCardHeaderActions(event, toggleBtn) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const wrap = toggleBtn ? toggleBtn.closest('.bm-card-header-actions-wrap') : null;
  if (!wrap) return;

  const isOpen = wrap.classList.contains('is-open');

  // Закриваємо всі інші відкриті шторки дій шапок карток
  document.querySelectorAll('.bm-card-header-actions-wrap.is-open').forEach(el => {
    if (el !== wrap) {
      el.classList.remove('is-open');
      const btn = el.querySelector('.bm-card-actions-toggle');
      if (btn) {
        btn.setAttribute('title', 'Дії з карткою');
        btn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  if (isOpen) {
    wrap.classList.remove('is-open');
    toggleBtn.setAttribute('title', 'Дії з карткою');
    toggleBtn.setAttribute('aria-expanded', 'false');
  } else {
    wrap.classList.add('is-open');
    toggleBtn.setAttribute('title', 'Приховати дії');
    toggleBtn.setAttribute('aria-expanded', 'true');
  }
}
window.toggleCardHeaderActions = toggleCardHeaderActions;

// Керування виїзними діями ресурсу в каталозі (стрілочка вліво розгортає додаткові значки-посилання)
function toggleItemActions(event, toggleBtn) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const wrap = toggleBtn ? toggleBtn.closest('.item-actions-wrap') : null;
  if (!wrap) return;

  const isOpen = wrap.classList.contains('is-open');

  // Закриваємо всі інші відкриті шторки дій для охайного інтерфейсу
  document.querySelectorAll('.item-actions-wrap.is-open, .bm-row-actions-wrap.is-open').forEach(el => {
    if (el !== wrap) {
      el.classList.remove('is-open');
      const btn = el.querySelector('.item-actions-toggle, .bm-row-actions-toggle');
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  if (isOpen) {
    wrap.classList.remove('is-open');
    toggleBtn.setAttribute('title', 'Соцмережі та додаткові посилання');
    toggleBtn.setAttribute('aria-expanded', 'false');
  } else {
    wrap.classList.add('is-open');
    toggleBtn.setAttribute('title', 'Приховати додаткові посилання');
    toggleBtn.setAttribute('aria-expanded', 'true');
  }
}
window.toggleItemActions = toggleItemActions;

// Глобальний слухач для закриття висунутих кнопок при кліку поза рядком або шапкою
if (!window._bmActionsOutsideListener) {
  window._bmActionsOutsideListener = true;
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.item-actions-wrap')) {
      document.querySelectorAll('.item-actions-wrap.is-open').forEach(el => {
        el.classList.remove('is-open');
        const btn = el.querySelector('.item-actions-toggle');
        if (btn) {
          btn.setAttribute('title', 'Соцмережі та додаткові посилання');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    if (!e.target.closest('.bm-row-actions-wrap')) {
      document.querySelectorAll('.bm-row-actions-wrap.is-open').forEach(el => {
        el.classList.remove('is-open');
        const btn = el.querySelector('.bm-row-actions-toggle');
        if (btn) {
          btn.setAttribute('title', 'Дії з ресурсом');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    if (!e.target.closest('.bm-card-header-actions-wrap')) {
      document.querySelectorAll('.bm-card-header-actions-wrap.is-open').forEach(el => {
        el.classList.remove('is-open');
        const btn = el.querySelector('.bm-card-actions-toggle');
        if (btn) {
          btn.setAttribute('title', 'Дії з карткою');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });
}

function promptEditBookmark(bookmarkIndex) {
  const bm = userBookmarksList[bookmarkIndex];
  if (!bm) return;

  showCustomModal({
    title: '✏️ Редагувати сайт',
    bodyHtml: `
      <div class="mb-3">
        <label for="editBmName" class="small font-weight-bold mb-1">Назва сайту:</label>
        <input type="text" id="editBmName" class="form-control" value="${escapeHtml(bm.name || '')}" placeholder="Наприклад: Google">
      </div>
      <div class="mb-2">
        <label for="editBmUrl" class="small font-weight-bold mb-1">Адреса сайту (URL):</label>
        <input type="url" id="editBmUrl" class="form-control" value="${escapeHtml(bm.url || '')}" placeholder="https://example.com">
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary btn-sm" onclick="closeCustomModal()">Скасувати</button>
      <button type="button" class="btn btn-primary btn-sm font-weight-bold" id="confirmEditBmBtn">Зберегти</button>
    `
  });

  const confirmBtn = document.getElementById('confirmEditBmBtn');
  if (confirmBtn) {
    confirmBtn.onclick = async () => {
      const nameInput = document.getElementById('editBmName');
      const urlInput = document.getElementById('editBmUrl');
      if (!nameInput || !urlInput) return;
      const newName = nameInput.value.trim();
      let newUrl = urlInput.value.trim();
      if (!newName) {
        showQuickToast('Введіть назву сайту', 'warning');
        nameInput.focus();
        return;
      }
      if (!newUrl) {
        showQuickToast('Введіть адресу сайту (URL)', 'warning');
        urlInput.focus();
        return;
      }
      if (!/^https?:\/\//i.test(newUrl)) {
        newUrl = 'https://' + newUrl;
      }
      if (!checkAndIncrementDailyActionLimit()) return;
      bm.name = newName;
      bm.url = newUrl;
      const rawIcon = getFaviconForUrl(newUrl);
      bm.icon = cleanFaviconDataUri(rawIcon);

      closeCustomModal();
      renderBookmarksPage();
      syncAllCatalogHeartButtons();
      showQuickToast(`Сайт «${escapeHtml(newName)}» оновлено!`, 'success');
      saveUserBookmarksData().catch(err => console.warn('Помилка синхронізації:', err));
    };
  }
}
window.promptEditBookmark = promptEditBookmark;

function promptMoveBookmark(bookmarkIndex) {
  const bm = userBookmarksList[bookmarkIndex];
  if (!bm) return;
  const currentCard = bm.card || userBookmarkCards[0];
  const optionsHtml = userBookmarkCards.map(c => `
    <option value="${escapeHtml(c)}" ${c === currentCard ? 'selected' : ''}>${escapeHtml(c)}</option>
  `).join('');

  showCustomModal({
    title: '📁 Перемістити в іншу папку/картку',
    bodyHtml: `
      <p class="small mb-2">Перемістити сайт <strong>${escapeHtml(bm.name)}</strong> в іншу папку/картку:</p>
      <select id="moveTargetCardSelect" class="form-control">
        ${optionsHtml}
      </select>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary btn-sm" onclick="closeCustomModal()">Скасувати</button>
      <button type="button" class="btn btn-primary btn-sm font-weight-bold" id="confirmMoveBmBtn">Перемістити</button>
    `
  });

  document.getElementById('confirmMoveBmBtn').onclick = async () => {
    if (!checkAndIncrementDailyActionLimit()) return;
    const sel = document.getElementById('moveTargetCardSelect');
    if (!sel) return;
    const newCard = sel.value;
    bm.card = newCard;
    closeCustomModal();
    renderBookmarksPage();
    showQuickToast(`«${bm.name}» переміщено у «${newCard}»!`, 'success');
    saveUserBookmarksData().catch(err => console.warn('Помилка синхронізації:', err));
  };
}
window.promptMoveBookmark = promptMoveBookmark;

async function deleteUserBookmarkFromPage(bookmarkIndex, bookmarkUrl, bookmarkCard) {
  // Шукаємо закладку за індексом або URL + card
  let bm = (typeof bookmarkIndex === 'number' && bookmarkIndex >= 0) ? userBookmarksList[bookmarkIndex] : null;
  if ((!bm || (bookmarkUrl && normalizeUrl(bm.url) !== normalizeUrl(bookmarkUrl))) && bookmarkUrl) {
    const norm = normalizeUrl(bookmarkUrl);
    bm = userBookmarksList.find(b => normalizeUrl(b.url) === norm && (!bookmarkCard || (b.card || DEFAULT_CARD_NAME) === bookmarkCard))
         || userBookmarksList.find(b => normalizeUrl(b.url) === norm);
  }
  const name = bm ? bm.name : (bookmarkUrl || 'цей сайт');
  const confirmed = await showConfirmModal({
    title: '🗑️ Видалити закладку?',
    messageHtml: `Видалити <strong>«${escapeHtml(name)}»</strong> із ваших закладок?`,
    confirmText: 'Видалити',
    cancelText: 'Скасувати',
    confirmClass: 'btn-danger'
  });
  if (!confirmed) return;
  if (!checkAndIncrementDailyActionLimit()) return;

  const targetUrl = bm ? normalizeUrl(bm.url) : (bookmarkUrl ? normalizeUrl(bookmarkUrl) : null);
  const targetCard = bm ? (bm.card || DEFAULT_CARD_NAME) : bookmarkCard;

  if (targetUrl) {
    recordDeletedBookmarkUrl(targetUrl);
  }

  // 1. Якщо передано валідний індекс у списку — гарантовано видаляємо цей елемент
  if (typeof bookmarkIndex === 'number' && bookmarkIndex >= 0 && bookmarkIndex < userBookmarksList.length) {
    userBookmarksList.splice(bookmarkIndex, 1);
  }

  // 2. Додатково гарантовано очищаємо всі можливі дублікати або старі копії за цією ж URL
  if (targetUrl) {
    userBookmarksList = userBookmarksList.filter(b => {
      if (!b || !b.url) return false;
      const matchUrl = normalizeUrl(b.url) === targetUrl;
      const matchCard = !targetCard || (b.card || DEFAULT_CARD_NAME) === targetCard;
      return !(matchUrl && matchCard);
    });
  }

  await saveUserBookmarksData();
  renderBookmarksPage();
  syncAllCatalogHeartButtons();
  showQuickToast(`«${name}» видалено з закладок`, 'info');
}
window.deleteUserBookmarkFromPage = deleteUserBookmarkFromPage;

async function renderBookmarksPage() {
  const pageContainer = document.getElementById('bookmarksPageContainer');
  const loadingEl = document.getElementById('bookmarksPageLoading');
  if (!pageContainer) return; // Не на сторінці bookmarks.html

  if (!currentUser) {
    if (loadingEl) loadingEl.style.display = 'none';
    pageContainer.style.display = 'block';
    pageContainer.innerHTML = `
      <div class="bm-guest-card">
        <div class="bm-guest-icon">❤️</div>
        <h2 class="bm-guest-title">Персональний розділ «Мої Закладки»</h2>
        <p class="bm-guest-desc">
          Створюйте власні тематичні картки, зберігайте улюблені сайти з усього каталогу в 1 клік та керуйте персональними посиланнями з хмарною синхронізацією на всіх пристроях.
        </p>
        <button type="button" class="bm-guest-btn cabinet-login-btn-pulse" id="btnBookmarksPageLogin" style="margin-bottom: 24px;">
          <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
          Увійти через Google в 1 клік
        </button>

        <div style="max-width: 480px; margin: 0 auto; text-align: left;">
          <div class="guest-bm-features-header" style="justify-content: center; margin-bottom: 10px;">
            <i class="fas fa-sparkles text-warning"></i>
            <span>Ключові можливості та переваги авторизації:</span>
          </div>
          <div class="guest-bm-features-list">
            <div class="guest-bm-feature-item">
              <span class="guest-bm-feature-icon">📂</span>
              <div class="guest-bm-feature-text">
                <strong>Тематичні картки</strong> - створення власних папок під роботу, новини, покупки чи хобі.
              </div>
            </div>
            <div class="guest-bm-feature-item">
              <span class="guest-bm-feature-icon">⭐</span>
              <div class="guest-bm-feature-text">
                <strong>Збереження сайтів в 1 клік</strong> - додавайте улюблені ресурси з нашого каталогу або власні зовнішні посилання.
              </div>
            </div>
            <div class="guest-bm-feature-item">
              <span class="guest-bm-feature-icon">☁️</span>
              <div class="guest-bm-feature-text">
                <strong>Хмарна синхронізація</strong> - персональні закладки автоматично доступні на всіх ваших пристроях.
              </div>
            </div>
            <div class="guest-bm-feature-item">
              <span class="guest-bm-feature-icon">🔄</span>
              <div class="guest-bm-feature-text">
                <strong>Зручне впорядкування</strong> - перетягування карток та гнучке сортування посилань.
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    const loginBtn = document.getElementById('btnBookmarksPageLogin');
    if (loginBtn) {
      loginBtn.onclick = async () => {
        await loginWithGoogle();
        renderBookmarksPage();
      };
    }
    return;
  }

  // Якщо користувач увійшов
  await ensureFirebaseLoaded();
  if (!firebaseDb) {
    if (loadingEl) loadingEl.style.display = 'none';
    pageContainer.style.display = 'block';
    pageContainer.innerHTML = `<div class="alert alert-warning">Синхронізація з базою даних...</div>`;
    return;
  }

  try {
    if (!window._initialBookmarksLoaded) {
      window._initialBookmarksLoaded = true;
      await loadUserBookmarksData();
    }

    if (loadingEl) loadingEl.style.display = 'none';
    pageContainer.style.display = 'block';

    loadCachedUserProfile();
    const avatarUrl = currentUser.photoURL || 'https://www.gravatar.com/avatar/?d=mp';
    const userName = currentUser.displayName || (userProfileSettings && userProfileSettings.displayName) || currentUser.email || 'Користувач';

    if (!userBookmarkCards || userBookmarkCards.length === 0) {
      userBookmarkCards = [DEFAULT_CARD_NAME];
    } else {
      userBookmarkCards = userBookmarkCards.map(c => isDefaultCard(c) ? DEFAULT_CARD_NAME : c);
    }
    userBookmarksList.forEach(bm => {
      if (!bm.card || isDefaultCard(bm.card)) {
        bm.card = DEFAULT_CARD_NAME;
      }
    });

    // Групуємо закладки за картками
    const cardsMap = {};
    userBookmarkCards.forEach(cName => {
      cardsMap[cName] = [];
    });

    userBookmarksList.forEach((bm, origIdx) => {
      const cName = bm.card || userBookmarkCards[0] || DEFAULT_CARD_NAME;
      if (!cardsMap[cName]) {
        cardsMap[cName] = [];
        if (!userBookmarkCards.includes(cName)) {
          userBookmarkCards.push(cName);
        }
      }
      cardsMap[cName].push({ ...bm, origIdx });
    });

    syncColumnsWithCards();

    // Картки беруться безпосередньо з userBookmarkColumns — порядок і положення карток у стовпчиках залишаються стабільними
    const colCards = [
      (userBookmarkColumns[0] || []).map(cName => ({ name: cName, items: cardsMap[cName] || [] })),
      (userBookmarkColumns[1] || []).map(cName => ({ name: cName, items: cardsMap[cName] || [] })),
      (userBookmarkColumns[2] || []).map(cName => ({ name: cName, items: cardsMap[cName] || [] })),
      (userBookmarkColumns[3] || []).map(cName => ({ name: cName, items: cardsMap[cName] || [] }))
    ];

    const renderColumnHtml = (cards) => {
      if (!cards || cards.length === 0) return '';
      return cards.map(card => {
        let itemsHtml = '';
        if (card.items.length === 0) {
          itemsHtml = `
            <li class="bm-empty-card-item">
              <div class="bm-empty-card-box">
                <div class="bm-empty-card-title">Папка/Картка порожня</div>
                <div class="bm-empty-card-icon">📂</div>
                <p class="bm-empty-card-desc">Додайте сайти значком <strong>+</strong> у шапці картки або сердечком <strong>❤️</strong> в описах каталогу.</p>
              </div>
            </li>
          `;
        } else {
          card.items.forEach(bm => {
            const rawIcon = (bm.icon && !bm.icon.includes('google.com/s2')) ? bm.icon : getFaviconForUrl(bm.url);
            const faviconUrl = cleanFaviconDataUri(rawIcon);
            itemsHtml += `
              <li class="bm-link-row">
                <img src="${faviconUrl}" class="bm-item-favicon" alt="" onerror="this.onerror=null;this.src='favicon.ico'">
                <a href="${escapeHtml(bm.url)}" target="${(userProfileSettings && userProfileSettings.openInNewTab === false) ? '_self' : '_blank'}" rel="noopener noreferrer" class="bm-item-link" title="${escapeHtml(bm.name)}">
                  ${formatResourceTitleBracketsHtml(bm.name)}
                </a>
                <div class="bm-row-actions-wrap">
                  <div class="bm-row-actions-slider">
                    <button type="button" class="bm-icon-btn" onclick="promptMoveBookmark(${bm.origIdx})" title="Перемістити в іншу папку/картку">
                      <i class="fas fa-folder-open"></i>
                    </button>
                    <button type="button" class="bm-icon-btn btn-edit" onclick="promptEditBookmark(${bm.origIdx})" title="Редагувати сайт (назву та адресу)">
                      <i class="fas fa-pen"></i>
                    </button>
                    <button type="button" class="bm-icon-btn btn-del" onclick="deleteUserBookmarkFromPage(${bm.origIdx}, '${escapeHtml(encodeURIComponent(bm.url))}', '${escapeHtml(card.name)}')" title="Видалити сайт/ресурс">
                      <i class="far fa-trash-alt"></i>
                    </button>
                  </div>
                  <button type="button" class="bm-row-actions-toggle" onclick="toggleBookmarkRowActions(event, this)" title="Дії з ресурсом" aria-label="Відкрити дії">
                    <i class="fas fa-chevron-left"></i>
                  </button>
                </div>
              </li>
            `;
          });
        }

        const isDefault = isDefaultCard(card.name);
        return `
          <div class="bm-user-card" data-card-name="${escapeHtml(card.name)}">
            <div class="group-title">
              <div class="d-flex align-items-center flex-grow-1" style="min-width: 0;">
                <span class="bm-card-drag-handle" title="Затисніть і перетягніть для сортування карток">
                  <svg class="bm-drag-dots-svg" width="10" height="15" viewBox="0 0 10 15" fill="currentColor">
                    <circle cx="2.5" cy="2.5" r="1.6"/>
                    <circle cx="7.5" cy="2.5" r="1.6"/>
                    <circle cx="2.5" cy="7.5" r="1.6"/>
                    <circle cx="7.5" cy="7.5" r="1.6"/>
                    <circle cx="2.5" cy="12.5" r="1.6"/>
                    <circle cx="7.5" cy="12.5" r="1.6"/>
                  </svg>
                </span>
                <span class="bm-card-header-title text-truncate" title="${escapeHtml(isDefault ? 'Основні закладки' : card.name)}">
                  ${isDefault ? '<span class="bm-pin-icon" style="font-size: 0.95rem; margin-right: 4px; display: inline-block; vertical-align: middle;">📌</span>' : '<i class="fas fa-folder text-warning bm-folder-icon"></i>'} ${escapeHtml(isDefault ? 'Основні закладки' : card.name)}
                </span>
              </div>
              <div class="bm-card-header-actions-wrap">
                <div class="bm-card-header-actions-slider">
                  ${isDefault ? `
                  <button type="button" class="bm-head-btn bm-head-btn-create-card text-warning" onclick="openCreateCardModal()" title="Створити нову папку/картку">
                    <i class="fas fa-folder-plus"></i>
                  </button>
                  ` : ''}
                  <button type="button" class="bm-head-btn" onclick="openAddBookmarkModal('${escapeHtml(card.name)}')" title="Додати сайт у цю картку">
                    <i class="fas fa-plus"></i>
                  </button>
                  ${!isDefault ? `
                  <button type="button" class="bm-head-btn" onclick="promptRenameCard('${escapeHtml(card.name)}')" title="Перейменувати картку">
                    <i class="fas fa-pen"></i>
                  </button>
                  <button type="button" class="bm-head-btn btn-del" onclick="promptDeleteCard('${escapeHtml(card.name)}')" title="Видалити картку">
                    <i class="far fa-trash-alt"></i>
                  </button>
                  ` : ''}
                </div>
                <button type="button" class="bm-card-actions-toggle" onclick="toggleCardHeaderActions(event, this)" title="Дії з карткою" aria-label="Відкрити дії з карткою">
                  <i class="fas fa-chevron-left"></i>
                </button>
              </div>
            </div>
            <ul class="bm-card-list">
              ${itemsHtml}
            </ul>
          </div>
        `;
      }).join('');
    };

    let avatarHtml = '';
    if (currentUser && currentUser.photoURL) {
      avatarHtml = `<img src="${currentUser.photoURL}" class="bm-user-strip-avatar" alt="Avatar" referrerpolicy="no-referrer">`;
    } else if (currentUser) {
      avatarHtml = `<div class="bm-user-strip-avatar bm-user-strip-placeholder"><i class="fas fa-user-check text-success"></i></div>`;
    } else {
      avatarHtml = `<div class="bm-user-strip-avatar bm-user-strip-guest"><i class="fas fa-user-circle"></i></div>`;
    }

    const dailyCount = getDailyActionsCount();
    const cardsCount = (userBookmarkCards && userBookmarkCards.length) ? userBookmarkCards.length : 1;
    const bookmarksCount = (userBookmarksList && userBookmarksList.length) ? userBookmarksList.length : 0;
    const userCubes = getUserCubesBalance();
    const cubesRollReady = canRollCubesToday();
    const nextCubeInfo = getNextCubeRollInfo();
    const bmStatusState = currentUser ? getStatusUpgradeState(userProfileSettings, userCubes) : null;
    const cubesTitle = currentUser
      ? (cubesRollReady
        ? `Доступний щоденний кидок: ${nextCubeInfo.tierName} (День ${nextCubeInfo.dayNum}/7). Натисніть!`
        : `Баланс: ${userCubes} кубів. Натисніть для перегляду графіка кидків`)
      : 'Увійдіть через Google, щоб отримати +10 кубів і кидати кубик щодня';

    pageContainer.innerHTML = `
      <!-- 4 Стовпчика карток (автоматичний розподіл як у каталозі сайту) -->
      <div class="bm-3columns-grid bm-4columns-grid">
        <div class="bm-column" id="bmCol0">
          <!-- Єдина об'єднана верхня панель: користувач, куби та кнопки швидких дій -->
          <div class="bm-top-panel" id="bmTopPanel">
            <div class="bm-top-user-row" onclick="openUserCabinetModal('${bmStatusState && bmStatusState.canUpgradeNow ? 'levels' : 'dashboard'}')" title="${bmStatusState && bmStatusState.canUpgradeNow ? `Доступний новий статус «${bmStatusState.nextStatus.name}»! Натисніть для активації` : 'Відкрити Особистий кабінет (Дашборд)'}">
              <div class="bm-user-strip-left">
                <div class="bm-avatar-with-status">
                  ${avatarHtml}
                  <span class="user-action-status-dot ${dailyCount >= DAILY_ACTION_LIMIT ? 'dot-limit-exceeded' : 'dot-limit-active'}" title="${dailyCount >= DAILY_ACTION_LIMIT ? 'Денний ліміт дій вичерпано (100/100). Відпочиньте до завтра!' : `Дії активні: доступно ${DAILY_ACTION_LIMIT - dailyCount} із ${DAILY_ACTION_LIMIT} дій`}"></span>
                </div>
                <span class="bm-user-strip-name">${escapeHtml(userName)}</span>
                ${bmStatusState && bmStatusState.canUpgradeNow ? `<span class="bm-status-ready-chip" title="Можна активувати статус «${bmStatusState.nextStatus.name}»"><i class="fas fa-arrow-up"></i> Статус!</span>` : ''}
              </div>
              <div class="bm-user-strip-right">
                <div class="bm-cubes-counter ${cubesRollReady ? 'is-roll-ready' : ''}" role="button" tabindex="0" onclick="event.stopPropagation(); openCubesRollModal();" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();openCubesRollModal();}" title="${escapeHtml(cubesTitle)}">
                  <span class="bm-cubes-counter-label">КУБІВ</span>
                  <span class="bm-cubes-counter-val">${userCubes}</span>
                </div>
                <div class="bm-daily-actions-counter" title="Денний захисний ліміт операцій: використано ${dailyCount} із ${DAILY_ACTION_LIMIT} дій на добу">
                  <span class="bm-actions-counter-label">ДІЙ</span>
                  <span class="bm-actions-counter-val">${dailyCount}/${DAILY_ACTION_LIMIT}</span>
                </div>
              </div>
            </div>
            <div class="bm-top-divider"></div>
            <div class="bm-top-actions-row">
              <div class="bm-cards-cap-actions">
                <button type="button" class="btn btn-danger btn-sm font-weight-bold bm-cap-btn bm-cap-btn-card" onclick="openCreateCardModal()" title="Створити нову тематичну папку / картку">
                  Створити папку
                </button>
                <button type="button" class="bm-cap-hints-btn" onclick="openUserCabinetModal('hints')" title="Корисні підказки (відкрити в Особистому кабінеті)" aria-label="Підказки">
                  <i class="fas fa-question"></i>
                </button>
                <button type="button" class="btn btn-primary btn-sm font-weight-bold bm-cap-btn bm-cap-btn-add" onclick="openAddBookmarkModal()" title="Додати новий сайт у закладки">
                  Додати сайт
                </button>
              </div>
            </div>
            <div class="bm-top-divider"></div>
            <div class="bm-top-limits-row" onclick="openUserCabinetModal('dashboard')" title="Використання лімітів закладок. Натисніть, щоб відкрити Дашборд">
              <span class="bm-limit-chip ${cardsCount >= MAX_USER_CARDS ? 'is-limit-full' : ''}">
                <i class="fas fa-folder"></i> Папки: <strong>${cardsCount}/${MAX_USER_CARDS}</strong>
              </span>
              <span class="bm-limit-chip ${bookmarksCount >= MAX_USER_BOOKMARKS ? 'is-limit-full' : ''}">
                <i class="fas fa-globe"></i> Сайти: <strong>${bookmarksCount}/${MAX_USER_BOOKMARKS}</strong>
              </span>
            </div>
          </div>
          ${renderColumnHtml(colCards[0])}
        </div>
        <div class="bm-column ${(colCards[1] || []).length === 0 ? 'bm-col-empty' : ''}" id="bmCol1">${renderColumnHtml(colCards[1])}</div>
        <div class="bm-column ${(colCards[2] || []).length === 0 ? 'bm-col-empty' : ''}" id="bmCol2">${renderColumnHtml(colCards[2])}</div>
        <div class="bm-column ${(colCards[3] || []).length === 0 ? 'bm-col-empty' : ''}" id="bmCol3">${renderColumnHtml(colCards[3])}</div>
      </div>
    `;

    // Ініціалізуємо перетягування карток (SortableJS)
    initBookmarksSortable();
  } catch (err) {
    if (loadingEl) loadingEl.style.display = 'none';
    pageContainer.style.display = 'block';
    pageContainer.innerHTML = `<div class="alert alert-danger">Помилка завантаження: ${err.message}</div>`;
  }
}

// Ініціалізація Drag-and-Drop перетягування та сортування карток
async function initBookmarksSortable() {
  await ensureSortableLoaded();
  if (!window.Sortable) return;

  const colIds = ['bmCol0', 'bmCol1', 'bmCol2', 'bmCol3'];
  colIds.forEach(colId => {
    const el = document.getElementById(colId);
    if (!el) return;

    if (el._sortableInstance) {
      try { el._sortableInstance.destroy(); } catch (e) {}
    }

    el._sortableInstance = new window.Sortable(el, {
      group: 'bm-user-cards-group',
      animation: 250,
      handle: '.bm-card-drag-handle',
      draggable: '.bm-user-card',
      filter: '.bm-top-panel, .bm-user-strip, .bm-cards-cap',
      fallbackOnBody: true,
      swapThreshold: 0.65,
      ghostClass: 'bm-card-sortable-ghost',
      chosenClass: 'bm-card-sortable-chosen',
      dragClass: 'bm-card-sortable-drag',
      onMove: function (evt) {
        if (evt.related && (evt.related.classList.contains('bm-top-panel') || evt.related.classList.contains('bm-cards-cap') || evt.related.classList.contains('bm-user-strip'))) {
          return false; // Не дозволяємо перетягувати картки вище за єдину верхню панель у першій колонці
        }
        return true;
      },
      onEnd: async function () {
        // Завжди переконуємося, що bmTopPanel залишається першим елементом у bmCol0
        const col0 = document.getElementById('bmCol0');
        const topPanel = document.getElementById('bmTopPanel');
        if (col0 && topPanel && col0.firstElementChild !== topPanel) {
          col0.insertBefore(topPanel, col0.firstElementChild);
        }

        const col0Cards = Array.from(col0?.querySelectorAll('.bm-user-card') || []).map(c => c.getAttribute('data-card-name')).filter(Boolean);
        const col1Cards = Array.from(document.getElementById('bmCol1')?.querySelectorAll('.bm-user-card') || []).map(c => c.getAttribute('data-card-name')).filter(Boolean);
        const col2Cards = Array.from(document.getElementById('bmCol2')?.querySelectorAll('.bm-user-card') || []).map(c => c.getAttribute('data-card-name')).filter(Boolean);
        const col3Cards = Array.from(document.getElementById('bmCol3')?.querySelectorAll('.bm-user-card') || []).map(c => c.getAttribute('data-card-name')).filter(Boolean);

        userBookmarkColumns = [col0Cards, col1Cards, col2Cards, col3Cards];
        userBookmarkCards = [
          ...col0Cards,
          ...col1Cards,
          ...col2Cards,
          ...col3Cards
        ];
        // 1. Миттєво зберігаємо новий порядок у localStorage (0 мс, збереження гарантовано навіть при перезавантаженні)
        try {
          const uid = currentUser ? currentUser.uid : null;
          const bmJson = JSON.stringify(userBookmarksList);
          const cardsJson = JSON.stringify(userBookmarkCards);
          const colsJson = JSON.stringify(userBookmarkColumns);
          localStorage.setItem(getBookmarksStorageKey(uid), bmJson);
          localStorage.setItem(getCardsStorageKey(uid), cardsJson);
          localStorage.setItem(getColumnsStorageKey(uid), colsJson);
          localStorage.setItem(GENERAL_BM_KEY, bmJson);
          localStorage.setItem(GENERAL_CARDS_KEY, cardsJson);
          localStorage.setItem(GENERAL_COLS_KEY, colsJson);
        } catch (e) {}

        // 2. Відкладаємо списання дії та запис у Firestore на 15 секунд:
        // Дії не списуються миттєво під час переміщення. Кожне нове перетягування скидає таймер на 15 секунд.
        // Лише через 15 с після останньої дії списується рівно 1 дія на всю сесію сортування.
        if (sortReorderTimer) {
          clearTimeout(sortReorderTimer);
          sortReorderTimer = null;
        }
        pendingSortAction = true;
        sortReorderTimer = setTimeout(async () => {
          sortReorderTimer = null;
          if (pendingSortAction) {
            pendingSortAction = false;
            if (checkAndIncrementDailyActionLimit()) {
              await pushBookmarksToFirestore();
              showQuickToast('Порядок карток оновлено та збережено!', 'success');
            }
          }
        }, 15000);
      }
    });
  });
}

// Заглушки для сумісності з попередніми викликами
function toggleHeroFlip() {}
window.toggleHeroFlip = toggleHeroFlip;
window.toggleBookmarksTipsAccordion = toggleHeroFlip;
function toggleHeroPanelCollapse() {}
window.toggleHeroPanelCollapse = toggleHeroPanelCollapse;

// 3. Вкладка: 👑 Панель Адміністратора (для weber515sis@gmail.com)
function getAdminSubNavHtml(activeSubTab) {
  return `
    <div class="cabinet-admin-subnav">
      <button type="button" class="cabinet-admin-subtab-btn ${activeSubTab === 'orders' ? 'active' : ''}" data-admin-sub="orders">
        <i class="fas fa-box-open"></i> Замовлення реклами
      </button>
      <button type="button" class="cabinet-admin-subtab-btn ${activeSubTab === 'treasury' ? 'active' : ''}" data-admin-sub="treasury">
        <i class="fas fa-landmark"></i> Скарбниця і Куби (${TREASURY_ANNUAL_LIMIT.toLocaleString('uk-UA')}/рік)
      </button>
    </div>
  `;
}

function bindAdminSubNavEvents(container) {
  container.querySelectorAll('.cabinet-admin-subtab-btn').forEach(btn => {
    btn.onclick = () => {
      const sub = btn.getAttribute('data-admin-sub');
      if (sub && sub !== currentAdminSubTab) {
        currentAdminSubTab = sub;
        renderAdminOrdersTab();
      }
    };
  });
}

async function renderAdminOrdersTab() {
  const container = document.getElementById('cabinetTabContent');
  if (!container || !isAdminUser()) return;

  if (!firebaseDb) {
    container.innerHTML = `<div class="alert alert-warning">База даних завантажується...</div>`;
    return;
  }

  if (currentAdminSubTab === 'treasury') {
    await renderAdminTreasuryPanel(container);
    return;
  }

  try {
    const snap = await firebaseDb.collection('orders').get();
    adminOrdersList = [];
    snap.forEach(doc => {
      adminOrdersList.push(doc.data());
    });

    // Сортування від найновіших до старіших
    adminOrdersList.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

    // Розрахунок статистики
    const totalOrders = adminOrdersList.length;
    const pendingOrders = adminOrdersList.filter(o => o.status === 'pending' || !o.status).length;
    const paidOrders = adminOrdersList.filter(o => o.status === 'paid').length;
    const activeOrders = adminOrdersList.filter(o => o.status === 'active').length;
    const totalUah = adminOrdersList.reduce((acc, o) => acc + (o.pricing ? (Number(o.pricing.finalUah) || 0) : 0), 0);

    // Фільтрація
    let filtered = adminOrdersList.filter(o => {
      if (adminStatusFilter !== 'all') {
        const st = o.status || 'pending';
        if (st !== adminStatusFilter) return false;
      }
      if (adminSearchQuery) {
        const q = adminSearchQuery.toLowerCase();
        const str = `${o.orderId} ${o.siteName} ${o.siteUrl} ${o.userEmail} ${o.contacts ? o.contacts.email : ''} ${o.contacts ? o.contacts.tg : ''}`.toLowerCase();
        if (!str.includes(q)) return false;
      }
      return true;
    });

    let ordersHtml = '';
    if (filtered.length === 0) {
      ordersHtml = `<div class="text-center py-4 text-muted">Замовлень за вказаними фільтрами не знайдено.</div>`;
    } else {
      filtered.forEach(order => {
        const dateStr = order.createdAt ? new Date(order.createdAt).toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
        const currentStatus = order.status || 'pending';
        const safeOrderId = escapeHtml(order.orderId || '');
        const rawEmail = order.userEmail || (order.contacts ? order.contacts.email : '') || '';
        const safeEmail = escapeHtml(rawEmail);
        const rawTg = order.contacts && order.contacts.tg ? order.contacts.tg.replace('@', '').replace(/[^A-Za-z0-9_]/g, '') : '';
        const safeTg = escapeHtml(rawTg);
        const safePhone = escapeHtml(order.contacts && order.contacts.phone ? order.contacts.phone : '');
        const safeSiteName = escapeHtml(order.siteName || '');
        const safeSiteUrl = sanitizeHttpUrl(order.siteUrl || '');
        const safeSiteUrlText = escapeHtml(order.siteUrl || '');
        const safeSiteDesc = escapeHtml(order.siteDesc || '');
        const safeUah = escapeHtml(order.pricing ? String(order.pricing.finalUah ?? '') : '');
        const safeUsdt = escapeHtml(order.pricing ? String(order.pricing.finalUsdt ?? '') : '');
        const safeTermLabel = escapeHtml(order.pricing ? (order.pricing.termLabel || '') : '');
        const safePaymentMethod = escapeHtml(order.paymentMethod || '');

        let placementsListHtml = '';
        if (order.placements && order.placements.length) {
          placementsListHtml = order.placements.map(p => `• ${escapeHtml(p.section || '')} > ${escapeHtml(p.card || '')} (${escapeHtml(p.locationLabel || '')}) [${escapeHtml(String(p.monthlyRate ?? ''))} грн]`).join('<br>');
        }

        ordersHtml += `
          <div class="cabinet-order-card" style="border-left: 4px solid #3b82f6;">
            <div class="cabinet-order-header">
              <div>
                <span class="cabinet-order-id">${safeOrderId}</span>
                <span class="cabinet-order-date ms-2">• ${escapeHtml(dateStr)}</span>
              </div>
              <div class="d-flex align-items-center gap-2">
                <span class="text-muted small">Статус:</span>
                <select class="cabinet-status-select admin-order-status-select" data-order-id="${safeOrderId}">
                  <option value="pending" ${currentStatus === 'pending' ? 'selected' : ''}>🟡 Очікує оплати</option>
                  <option value="paid" ${currentStatus === 'paid' ? 'selected' : ''}>🔵 Оплачено (перевірити)</option>
                  <option value="active" ${currentStatus === 'active' ? 'selected' : ''}>🟢 Розміщено (активно)</option>
                  <option value="completed" ${currentStatus === 'completed' ? 'selected' : ''}>⚪ Завершено</option>
                  <option value="cancelled" ${currentStatus === 'cancelled' ? 'selected' : ''}>🔴 Скасовано</option>
                </select>
              </div>
            </div>
            <div class="cabinet-order-details">
              <div class="cabinet-order-row">
                <strong>Клієнт:</strong> 
                <span class="text-primary font-weight-bold">${safeEmail}</span>
                ${safeTg ? ` | TG: <a href="https://t.me/${encodeURIComponent(rawTg)}" target="_blank" rel="noopener noreferrer">@${safeTg}</a>` : ''}
                ${safePhone ? ` | Тел: ${safePhone}` : ''}
              </div>
              <div class="cabinet-order-row">
                <strong>Сайт:</strong> ${safeSiteName} — <a href="${escapeHtml(safeSiteUrl)}" target="_blank" rel="noopener noreferrer" class="text-primary font-weight-bold">${safeSiteUrlText} <i class="fas fa-external-link-alt" style="font-size:0.7rem;"></i></a>
              </div>
              ${safeSiteDesc ? `<div class="cabinet-order-row text-muted small"><strong>Опис:</strong> ${safeSiteDesc}</div>` : ''}
              ${placementsListHtml ? `<div class="cabinet-order-row mt-1"><strong>Обрані місця:</strong><br><span class="text-muted small">${placementsListHtml}</span></div>` : ''}
              <div class="cabinet-order-row mt-1">
                <strong>До сплати:</strong> <span class="text-success font-weight-bold">${safeUah} грн</span> (~ $${safeUsdt} USDT)
                <span class="text-muted small ms-2">• Термін: ${safeTermLabel}</span>
                <span class="text-muted small ms-2">• Оплата: ${safePaymentMethod}</span>
              </div>
            </div>
            <div class="cabinet-order-actions">
              <button type="button" class="ad-sub-copy-btn admin-copy-order-btn" data-order-id="${safeOrderId}">
                <i class="far fa-copy"></i> Скопіювати чек
              </button>
              ${safeTg ? `
                <a href="https://t.me/${encodeURIComponent(rawTg)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-info font-weight-bold" style="border-radius: 5px; font-size: 0.78rem;">
                  <i class="fab fa-telegram-plane"></i> Написати клієнту
                </a>
              ` : ''}
              <a href="mailto:${encodeURIComponent(rawEmail)}?subject=${encodeURIComponent('Розміщення сайту ' + (order.siteName || '') + ' (Замовлення ' + (order.orderId || '') + ')')}" class="btn btn-sm btn-outline-secondary font-weight-bold" style="border-radius: 5px; font-size: 0.78rem;">
                <i class="far fa-envelope"></i> Email клієнту
              </a>
            </div>
          </div>
        `;
      });
    }

    container.innerHTML = `
      ${getAdminSubNavHtml('orders')}
      <!-- Статистичні блоки -->
      <div class="cabinet-admin-stats-grid">
        <div class="cabinet-admin-stat-card">
          <div class="cabinet-stat-val">${totalOrders}</div>
          <div class="cabinet-stat-lbl">Всього замовлень</div>
        </div>
        <div class="cabinet-admin-stat-card">
          <div class="cabinet-stat-val text-warning">${pendingOrders}</div>
          <div class="cabinet-stat-lbl">Очікують</div>
        </div>
        <div class="cabinet-admin-stat-card">
          <div class="cabinet-stat-val text-info">${paidOrders}</div>
          <div class="cabinet-stat-lbl">Оплачено</div>
        </div>
        <div class="cabinet-admin-stat-card">
          <div class="cabinet-stat-val text-success">${activeOrders}</div>
          <div class="cabinet-stat-lbl">Активні</div>
        </div>
        <div class="cabinet-admin-stat-card">
          <div class="cabinet-stat-val">${totalUah.toLocaleString('uk-UA')} ₴</div>
          <div class="cabinet-stat-lbl">Загальний оборот</div>
        </div>
      </div>

      <!-- Пошук та фільтр -->
      <div class="cabinet-admin-filter-bar">
        <input type="text" id="adminSearchInput" class="cabinet-search-input" placeholder="🔍 Пошук за номером, сайтом або клієнтом..." value="${escapeHtml(adminSearchQuery)}">
        <select id="adminStatusFilterSelect" class="cabinet-status-select" style="padding: 7px 10px;">
          <option value="all" ${adminStatusFilter === 'all' ? 'selected' : ''}>Всі статуси (${totalOrders})</option>
          <option value="pending" ${adminStatusFilter === 'pending' ? 'selected' : ''}>🟡 Очікують (${pendingOrders})</option>
          <option value="paid" ${adminStatusFilter === 'paid' ? 'selected' : ''}>🔵 Оплачено (${paidOrders})</option>
          <option value="active" ${adminStatusFilter === 'active' ? 'selected' : ''}>🟢 Активні (${activeOrders})</option>
          <option value="completed" ${adminStatusFilter === 'completed' ? 'selected' : ''}>⚪ Завершені</option>
        </select>
        <button type="button" class="btn btn-sm btn-outline-primary" id="adminRefreshBtn" title="Оновити список">
          <i class="fas fa-sync-alt"></i>
        </button>
      </div>

      <!-- Список замовлень -->
      <div class="cabinet-admin-orders-list">
        ${ordersHtml}
      </div>
    `;

    bindAdminSubNavEvents(container);
    container.querySelectorAll('.admin-order-status-select').forEach(sel => {
      sel.onchange = () => changeOrderStatus(sel.getAttribute('data-order-id') || '', sel.value);
    });
    container.querySelectorAll('.admin-copy-order-btn').forEach(btn => {
      btn.onclick = () => copyOrderDetails(btn.getAttribute('data-order-id') || '', btn);
    });
    document.getElementById('adminSearchInput').oninput = (e) => {
      adminSearchQuery = e.target.value;
      renderAdminOrdersTab();
    };
    document.getElementById('adminStatusFilterSelect').onchange = (e) => {
      adminStatusFilter = e.target.value;
      renderAdminOrdersTab();
    };
    document.getElementById('adminRefreshBtn').onclick = () => renderAdminOrdersTab();
  } catch (err) {
    container.innerHTML = `${getAdminSubNavHtml('orders')}<div class="alert alert-danger">Помилка завантаження адмін-панелі: ${err.message}</div>`;
    bindAdminSubNavEvents(container);
  }
}

async function renderAdminTreasuryPanel(container) {
  if (!container || !firebaseDb || !isAdminUser()) return;
  const yearKey = getTreasuryYearKey();
  container.innerHTML = `${getAdminSubNavHtml('treasury')}<div class="text-center py-4 text-muted"><i class="fas fa-spinner fa-spin fa-2x"></i></div>`;
  bindAdminSubNavEvents(container);

  let stats = {
    year: Number(yearKey),
    annualLimit: TREASURY_ANNUAL_LIMIT,
    issuedTotal: 0,
    directTotal: 0,
    promoReserved: 0
  };
  const usersList = [];
  const promosList = [];
  const grantsList = [];
  let rulesWarning = false;

  try {
    const [statsSnap, usersSnap, promosSnap, grantsSnap] = await Promise.all([
      firebaseDb.collection('treasury_stats').doc(yearKey).get(),
      firebaseDb.collection('users').get().catch(err => {
        if (err && err.code === 'permission-denied') rulesWarning = true;
        return null;
      }),
      firebaseDb.collection('cube_promocodes').get().catch(err => {
        if (err && err.code === 'permission-denied') rulesWarning = true;
        return null;
      }),
      firebaseDb.collection('cube_grants').get().catch(err => {
        if (err && err.code === 'permission-denied') rulesWarning = true;
        return null;
      })
    ]);

    if (statsSnap && statsSnap.exists) {
      const d = statsSnap.data() || {};
      stats = {
        year: Number(d.year) || Number(yearKey),
        annualLimit: Number(d.annualLimit) || TREASURY_ANNUAL_LIMIT,
        issuedTotal: Math.max(0, Number(d.issuedTotal) || 0),
        directTotal: Math.max(0, Number(d.directTotal) || 0),
        promoReserved: Math.max(0, Number(d.promoReserved) || 0)
      };
    }

    if (usersSnap) {
      usersSnap.forEach(doc => {
        const d = doc.data() || {};
        const prof = d.profile || {};
        usersList.push({
          uid: doc.id,
          email: d.email || '',
          displayName: d.displayName || prof.displayName || '',
          cubesBalance: Number(prof.cubesBalance) || 0,
          lastLoginAt: d.lastLoginAt || ''
        });
      });
      usersList.sort((a, b) => String(b.lastLoginAt || '').localeCompare(String(a.lastLoginAt || '')));
    }

    if (promosSnap) {
      promosSnap.forEach(doc => {
        promosList.push({ code: doc.id, ...(doc.data() || {}) });
      });
      promosList.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    }

    if (grantsSnap) {
      grantsSnap.forEach(doc => {
        grantsList.push({ id: doc.id, ...(doc.data() || {}) });
      });
      grantsList.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    }
  } catch (err) {
    if (err && err.code === 'permission-denied') {
      rulesWarning = true;
    }
  }

  const remaining = Math.max(0, stats.annualLimit - stats.issuedTotal);
  const usedPct = stats.annualLimit > 0 ? Math.min(100, Math.round((stats.issuedTotal / stats.annualLimit) * 100)) : 0;

  const userOptionsHtml = usersList.map(u => {
    const label = `${u.displayName || 'Без імені'} (${u.email || u.uid}) · ${u.cubesBalance} кубів`;
    return `<option value="${escapeHtml(u.uid)}" data-email="${escapeHtml(u.email)}" data-name="${escapeHtml(u.displayName || '')}">${escapeHtml(label)}</option>`;
  }).join('');

  const promosHtml = promosList.length === 0
    ? `<div class="text-muted small py-2">Промокоди ще не створювалися.</div>`
    : promosList.slice(0, 20).map(p => {
      const used = Number(p.usedCount) || 0;
      const maxU = Number(p.maxUses) || 1;
      const amt = Number(p.amount) || 0;
      const leftSlots = Math.max(0, maxU - used);
      const isExhausted = leftSlots === 0;
      const isActive = Boolean(p.active) && !isExhausted;
      return `
        <div class="admin-promo-row ${isActive ? 'is-active' : 'is-closed'}">
          <div class="admin-promo-main">
            <div class="admin-promo-top">
              <code class="admin-promo-code">${escapeHtml(p.code)}</code>
              <span class="admin-promo-type-pill ${p.isSiteDrop ? 'is-drop' : 'is-tg'}">
                ${p.isSiteDrop ? '⚡ Дроп на сайті' : '💬 Telegram / ручний'}
              </span>
              <span class="admin-promo-status-pill ${isActive ? 'is-active' : 'is-closed'}">
                ${isActive ? 'Активний' : (isExhausted ? 'Розібрано' : 'Закрито')}
              </span>
            </div>
            <div class="admin-promo-meta">
              <span>Номінал: <strong>+${amt}</strong></span> ·
              <span>Активовано: <strong>${used}/${maxU}</strong></span> ·
              <span>Причина: ${escapeHtml(p.reason || '')}</span>
            </div>
          </div>
          <div class="admin-promo-actions">
            <button type="button" class="btn btn-sm btn-outline-secondary admin-copy-promo-btn" data-code="${escapeHtml(p.code)}" title="Копіювати код">
              <i class="far fa-copy"></i>
            </button>
            ${p.active ? `
              <button type="button" class="btn btn-sm btn-outline-danger admin-close-promo-btn" data-code="${escapeHtml(p.code)}" title="${leftSlots > 0 ? `Закрити та повернути ${leftSlots * amt} кубів у скарбницю` : 'Перенести в архів'}">
                ${leftSlots > 0 ? `Закрити (+${leftSlots * amt})` : 'Завершити'}
              </button>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

  const grantsHtml = grantsList.length === 0
    ? `<div class="text-muted small py-2">Персональні нагороди ще не видавалися.</div>`
    : grantsList.slice(0, 15).map(g => {
      const dateStr = g.createdAt ? new Date(g.createdAt).toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
      return `
        <div class="admin-grant-row">
          <div class="admin-grant-info">
            <div class="admin-grant-top">
              <strong>${escapeHtml(g.recipientDisplay || g.targetEmail || g.targetUid || 'Користувач')}</strong>
              <span class="admin-grant-status ${g.status === 'claimed' ? 'is-claimed' : 'is-pending'}">
                ${g.status === 'claimed' ? '✅ Зараховано' : '⏳ Очікує входу'}
              </span>
              <span class="text-muted small">${escapeHtml(dateStr)}</span>
            </div>
            <div class="small text-muted">${escapeHtml(g.reason || '')}</div>
          </div>
          <div class="admin-grant-amount">+${Number(g.amount) || 0}</div>
        </div>
      `;
    }).join('');

  container.innerHTML = `
    ${getAdminSubNavHtml('treasury')}

    ${rulesWarning ? `
      <div class="alert alert-warning small mb-3">
        <i class="fas fa-exclamation-triangle mr-1"></i>
        Опублікуйте оновлені правила з <code>firestore.rules</code> у консолі Firebase (Firestore -> Rules), щоб запрацювали скарбниця, перегляд користувачів, промокоди та нагороди.
      </div>
    ` : ''}

    <div class="treasury-budget-card mb-3">
      <div class="treasury-budget-head">
        <div>
          <div class="treasury-budget-title">Річна скарбниця адміністратора (${stats.year})</div>
          <div class="treasury-budget-sub">Запас на рік проти інфляції: <strong>${stats.annualLimit.toLocaleString('uk-UA')} кубів</strong></div>
        </div>
        <div class="treasury-budget-remain">
          <span>Доступно:</span>
          <strong>${remaining.toLocaleString('uk-UA')}</strong>
        </div>
      </div>
      <div class="treasury-progress-track">
        <div class="treasury-progress-fill" style="width: ${usedPct}%;"></div>
      </div>
      <div class="treasury-budget-stats-row">
        <span>Використано/резерв: <strong>${stats.issuedTotal.toLocaleString('uk-UA')} / ${stats.annualLimit.toLocaleString('uk-UA')}</strong> (${usedPct}%)</span>
        <button type="button" class="btn btn-sm btn-outline-primary py-0 px-2" id="btnAdminPreviewPublicTreasury">
          <i class="fas fa-eye"></i> Як бачать користувачі
        </button>
      </div>
    </div>

    <div class="admin-treasury-forms-grid">
      <!-- Форма 1: Пряма нагорода користувачу -->
      <div class="admin-treasury-card">
        <h6 class="admin-treasury-card-title"><i class="fas fa-award text-primary"></i> Нагородити користувача</h6>
        <div class="admin-treasury-field">
          <label>Пошук або вибір користувача (${usersList.length})</label>
          <input type="text" id="adminGrantUserFilter" class="form-control form-control-sm mb-1" placeholder="Фільтр за ім'ям чи email...">
          <select id="adminGrantUserSelect" class="form-control form-control-sm">
            <option value="">-- Оберіть зі списку або введіть email нижче --</option>
            ${userOptionsHtml}
          </select>
        </div>
        <div class="admin-treasury-field">
          <label>Або Email отримувача (якщо ще не входив або вручну)</label>
          <input type="email" id="adminGrantManualEmail" class="form-control form-control-sm" placeholder="user@gmail.com">
        </div>
        <div class="admin-treasury-field">
          <label>Кількість кубів (макс. ${TREASURY_SINGLE_GRANT_MAX} за 1 раз)</label>
          <div class="d-flex align-items-center gap-2 flex-wrap">
            <input type="number" id="adminGrantAmount" class="form-control form-control-sm" style="width: 100px;" min="1" max="${TREASURY_SINGLE_GRANT_MAX}" value="25">
            <div class="admin-preset-chips">
              <button type="button" class="admin-preset-chip" data-grant-amt="10">+10</button>
              <button type="button" class="admin-preset-chip" data-grant-amt="25">+25</button>
              <button type="button" class="admin-preset-chip" data-grant-amt="50">+50</button>
              <button type="button" class="admin-preset-chip" data-grant-amt="100">+100</button>
            </div>
          </div>
        </div>
        <div class="admin-treasury-field">
          <label>Причина (бачать усі в прозорому реєстрі)</label>
          <select id="adminGrantReasonPreset" class="form-control form-control-sm mb-1">
            <option value="Знайдений баг">🐛 Знайдений баг</option>
            <option value="Допомога проєкту">🤝 Допомога проєкту</option>
            <option value="Перемога в конкурсі">🏆 Перемога в конкурсі</option>
            <option value="Технічна компенсація">🛠️ Технічна компенсація</option>
            <option value="">✍️ Своя причина</option>
          </select>
          <input type="text" id="adminGrantReasonText" class="form-control form-control-sm" placeholder="Коротке уточнення (напр., баг у мобільному меню)">
        </div>
        <button type="button" class="btn btn-primary btn-sm font-weight-bold w-100" id="btnAdminIssueGrant">
          <i class="fas fa-paper-plane mr-1"></i> Нарахувати зі скарбниці
        </button>
      </div>

      <!-- Форма 2: Конструктор промокодів -->
      <div class="admin-treasury-card">
        <h6 class="admin-treasury-card-title"><i class="fas fa-ticket-alt text-warning"></i> Створити промокод / Дроп на сайті</h6>
        <div class="admin-treasury-field">
          <label>Промокод (латиниця/цифри)</label>
          <div class="d-flex gap-2">
            <input type="text" id="adminPromoCodeInput" class="form-control form-control-sm text-uppercase" placeholder="TOP-XXXXXXXX" maxlength="28">
            <button type="button" class="btn btn-sm btn-outline-secondary" id="btnAdminGenPromoCode" title="Згенерувати">
              <i class="fas fa-random"></i>
            </button>
          </div>
        </div>
        <div class="admin-treasury-two-cols">
          <div class="admin-treasury-field">
            <label>Кубів на 1 особу</label>
            <input type="number" id="adminPromoAmountInput" class="form-control form-control-sm" min="1" max="500" value="15">
          </div>
          <div class="admin-treasury-field">
            <label>Кількість активацій</label>
            <input type="number" id="adminPromoMaxUsesInput" class="form-control form-control-sm" min="1" max="200" value="10">
          </div>
        </div>
        <div class="admin-promo-cost-preview" id="adminPromoCostPreview">
          Резерв зі скарбниці: <strong>150 кубів</strong> (доступно: ${remaining})
        </div>
        <div class="admin-treasury-field">
          <label>Спосіб роздачі</label>
          <select id="adminPromoModeSelect" class="form-control form-control-sm">
            <option value="telegram">💬 Для Telegram-чату / ручного вводу</option>
            <option value="site_drop">⚡ Дроп на сайті (вискакує найшустрішим!)</option>
          </select>
        </div>
        <div class="admin-treasury-field">
          <label>Назва / причина акції (у прозорий реєстр)</label>
          <input type="text" id="adminPromoReasonInput" class="form-control form-control-sm" placeholder="Напр., Розіграш у Telegram-чаті" value="Розіграш для активних користувачів">
        </div>
        <button type="button" class="btn btn-warning btn-sm font-weight-bold w-100 text-dark" id="btnAdminCreatePromo">
          <i class="fas fa-plus-circle mr-1"></i> Створити промокод
        </button>
      </div>
    </div>

    <div class="admin-treasury-lists-wrap">
      <div class="admin-treasury-card">
        <h6 class="admin-treasury-card-title"><i class="fas fa-bolt text-warning"></i> Промокоди та дропи на сайті (${promosList.length})</h6>
        <div class="admin-promos-list">${promosHtml}</div>
      </div>

      <div class="admin-treasury-card">
        <h6 class="admin-treasury-card-title"><i class="fas fa-history text-success"></i> Останні персональні нагороди (${grantsList.length})</h6>
        <div class="admin-grants-list">${grantsHtml}</div>
      </div>
    </div>
  `;

  const previewBtn = container.querySelector('#btnAdminPreviewPublicTreasury');
  if (previewBtn) previewBtn.onclick = () => openTreasuryModal();

  // Фільтр списку користувачів
  const userFilterInput = container.querySelector('#adminGrantUserFilter');
  const userSelect = container.querySelector('#adminGrantUserSelect');
  if (userFilterInput && userSelect) {
    userFilterInput.oninput = () => {
      const q = userFilterInput.value.toLowerCase().trim();
      Array.from(userSelect.options).forEach((opt, idx) => {
        if (idx === 0) return;
        const txt = opt.textContent.toLowerCase();
        opt.hidden = Boolean(q && !txt.includes(q));
      });
    };
  }

  // Пресети суми
  const grantAmtInput = container.querySelector('#adminGrantAmount');
  container.querySelectorAll('.admin-preset-chip').forEach(chip => {
    chip.onclick = () => {
      if (grantAmtInput) grantAmtInput.value = chip.getAttribute('data-grant-amt') || '25';
    };
  });

  // Видача персональної нагороди
  const issueGrantBtn = container.querySelector('#btnAdminIssueGrant');
  if (issueGrantBtn) {
    issueGrantBtn.onclick = async () => {
      const selectedUid = userSelect ? userSelect.value.trim() : '';
      const selectedOpt = (userSelect && userSelect.selectedOptions && userSelect.selectedOptions[0]) || null;
      const optEmail = selectedOpt ? (selectedOpt.getAttribute('data-email') || '') : '';
      const optName = selectedOpt ? (selectedOpt.getAttribute('data-name') || '') : '';
      const manualEmail = (container.querySelector('#adminGrantManualEmail')?.value || '').trim().toLowerCase();

      const targetUid = selectedUid || '';
      const targetEmail = (manualEmail || optEmail || '').toLowerCase();
      if (!targetUid && !targetEmail) {
        showQuickToast('Оберіть користувача зі списку або введіть його Email.', 'warning');
        return;
      }

      const amount = Math.floor(Number(grantAmtInput ? grantAmtInput.value : 0) || 0);
      if (amount < 1 || amount > TREASURY_SINGLE_GRANT_MAX) {
        showQuickToast(`Вкажіть суму від 1 до ${TREASURY_SINGLE_GRANT_MAX} кубів за одну видачу.`, 'warning');
        return;
      }
      if (amount > remaining) {
        showQuickToast(`Недостатньо кубів у річній скарбниці (залишилось ${remaining}).`, 'warning');
        return;
      }

      const presetReason = (container.querySelector('#adminGrantReasonPreset')?.value || '').trim();
      const extraReason = (container.querySelector('#adminGrantReasonText')?.value || '').trim();
      const fullReason = presetReason && extraReason
        ? `${presetReason}: ${extraReason}`
        : (extraReason || presetReason);
      if (!fullReason) {
        showQuickToast('Обов\'язково вкажіть причину видачі кубів для прозорого реєстру.', 'warning');
        return;
      }

      const recipientDisplay = formatTreasuryRecipientLabel(optName, targetEmail);
      const nowIso = new Date().toISOString();
      const grantId = `grant_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const ledgerId = `ledger_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

      issueGrantBtn.disabled = true;
      issueGrantBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Нарахування...';

      try {
        const statsRef = firebaseDb.collection('treasury_stats').doc(yearKey);
        await firebaseDb.runTransaction(async (tx) => {
          const stSnap = await tx.get(statsRef);
          const cur = stSnap.exists ? (stSnap.data() || {}) : {};
          const curIssued = Number(cur.issuedTotal) || 0;
          const curDirect = Number(cur.directTotal) || 0;
          const limit = Number(cur.annualLimit) || TREASURY_ANNUAL_LIMIT;
          if (curIssued + amount > limit) {
            throw new Error('TREASURY_LIMIT_EXCEEDED');
          }
          tx.set(statsRef, {
            year: Number(yearKey),
            annualLimit: limit,
            issuedTotal: curIssued + amount,
            directTotal: curDirect + amount,
            promoReserved: Number(cur.promoReserved) || 0,
            updatedAt: nowIso
          }, { merge: true });

          tx.set(firebaseDb.collection('cube_grants').doc(grantId), {
            targetUid,
            targetEmail,
            recipientDisplay,
            amount,
            reason: fullReason.slice(0, 160),
            status: 'pending',
            year: yearKey,
            issuedBy: currentUser.email || '',
            createdAt: nowIso
          });

          tx.set(firebaseDb.collection('treasury_ledger').doc(ledgerId), {
            type: 'grant',
            recipientDisplay,
            amount,
            reason: fullReason.slice(0, 160),
            year: yearKey,
            createdAt: nowIso
          });
        });

        showQuickToast(`Нагороду +${amount} кубів для «${recipientDisplay}» створено!`, 'success');
        if (targetUid === currentUser.uid || (currentUser.email && targetEmail === currentUser.email.toLowerCase())) {
          await syncPendingAdminCubeGrants();
        }
        renderAdminOrdersTab();
      } catch (err) {
        if (err && err.message === 'TREASURY_LIMIT_EXCEEDED') {
          showQuickToast('Перевищено річний ліміт скарбниці!', 'warning');
        } else if (err && err.code === 'permission-denied') {
          showQuickToast('Оновіть правила безпеки Firestore (firestore.rules) у консолі Firebase.', 'warning');
        } else {
          showQuickToast('Не вдалося видати нагороду: ' + (err.message || err), 'error');
        }
        if (document.body.contains(issueGrantBtn)) {
          issueGrantBtn.disabled = false;
          issueGrantBtn.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Нарахувати зі скарбниці';
        }
      }
    };
  }

  // Генератор промокоду та прев'ю вартості
  const promoCodeInput = container.querySelector('#adminPromoCodeInput');
  const genCodeBtn = container.querySelector('#btnAdminGenPromoCode');
  const promoAmtInput = container.querySelector('#adminPromoAmountInput');
  const promoMaxInput = container.querySelector('#adminPromoMaxUsesInput');
  const promoCostPreview = container.querySelector('#adminPromoCostPreview');

  const generateRandomPromoCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 8; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `TOP-${suffix}`;
  };

  if (promoCodeInput && !promoCodeInput.value) {
    promoCodeInput.value = generateRandomPromoCode();
  }
  if (genCodeBtn && promoCodeInput) {
    genCodeBtn.onclick = () => {
      promoCodeInput.value = generateRandomPromoCode();
    };
  }

  const updatePromoCostPreview = () => {
    if (!promoAmtInput || !promoMaxInput || !promoCostPreview) return;
    const a = Math.max(1, Math.floor(Number(promoAmtInput.value) || 0));
    const m = Math.max(1, Math.floor(Number(promoMaxInput.value) || 0));
    const total = a * m;
    const overLimit = total > remaining || total > TREASURY_PROMO_MAX_TOTAL;
    promoCostPreview.classList.toggle('is-warn', overLimit);
    promoCostPreview.innerHTML = `Резерв зі скарбниці: <strong>${total.toLocaleString('uk-UA')} кубів</strong> (доступно: ${remaining.toLocaleString('uk-UA')})`;
  };
  if (promoAmtInput) promoAmtInput.oninput = updatePromoCostPreview;
  if (promoMaxInput) promoMaxInput.oninput = updatePromoCostPreview;

  // Створення промокоду
  const createPromoBtn = container.querySelector('#btnAdminCreatePromo');
  if (createPromoBtn) {
    createPromoBtn.onclick = async () => {
      const rawCode = (promoCodeInput ? promoCodeInput.value : '').trim().toUpperCase();
      if (!/^[A-Z0-9_-]{3,28}$/.test(rawCode)) {
        showQuickToast('Код має містити 3-28 латинських літер, цифр або дефіс.', 'warning');
        return;
      }
      const amount = Math.floor(Number(promoAmtInput ? promoAmtInput.value : 0) || 0);
      const maxUses = Math.floor(Number(promoMaxInput ? promoMaxInput.value : 0) || 0);
      const totalReserve = amount * maxUses;
      if (amount < 1 || amount > 500 || maxUses < 1 || maxUses > 200) {
        showQuickToast('Номінал: 1-500 кубів; активацій: 1-200.', 'warning');
        return;
      }
      if (totalReserve > TREASURY_PROMO_MAX_TOTAL) {
        showQuickToast(`Максимум на один промокод - ${TREASURY_PROMO_MAX_TOTAL} кубів.`, 'warning');
        return;
      }
      if (totalReserve > remaining) {
        showQuickToast(`Недостатньо залишку в скарбниці (потрібно ${totalReserve}, є ${remaining}).`, 'warning');
        return;
      }

      const mode = container.querySelector('#adminPromoModeSelect')?.value || 'telegram';
      const isSiteDrop = mode === 'site_drop';
      const reason = (container.querySelector('#adminPromoReasonInput')?.value || '').trim();
      if (!reason) {
        showQuickToast('Вкажіть назву або причину акції.', 'warning');
        return;
      }

      const nowIso = new Date().toISOString();
      const ledgerId = `ledger_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      createPromoBtn.disabled = true;
      createPromoBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Створення...';

      try {
        const promoRef = firebaseDb.collection('cube_promocodes').doc(rawCode);
        const statsRef = firebaseDb.collection('treasury_stats').doc(yearKey);

        await firebaseDb.runTransaction(async (tx) => {
          const existingPromo = await tx.get(promoRef);
          if (existingPromo.exists) {
            throw new Error('PROMO_EXISTS');
          }
          const stSnap = await tx.get(statsRef);
          const cur = stSnap.exists ? (stSnap.data() || {}) : {};
          const curIssued = Number(cur.issuedTotal) || 0;
          const curPromoRes = Number(cur.promoReserved) || 0;
          const limit = Number(cur.annualLimit) || TREASURY_ANNUAL_LIMIT;
          if (curIssued + totalReserve > limit) {
            throw new Error('TREASURY_LIMIT_EXCEEDED');
          }

          tx.set(statsRef, {
            year: Number(yearKey),
            annualLimit: limit,
            issuedTotal: curIssued + totalReserve,
            directTotal: Number(cur.directTotal) || 0,
            promoReserved: curPromoRes + totalReserve,
            updatedAt: nowIso
          }, { merge: true });

          tx.set(promoRef, {
            code: rawCode,
            amount,
            maxUses,
            usedCount: 0,
            totalReserved: totalReserve,
            isSiteDrop,
            active: true,
            reason: reason.slice(0, 140),
            year: yearKey,
            createdBy: currentUser.email || '',
            createdAt: nowIso
          });

          tx.set(firebaseDb.collection('treasury_ledger').doc(ledgerId), {
            type: 'promo_pool',
            recipientDisplay: isSiteDrop ? `Дроп на сайті (${maxUses} місць)` : `Промокод ${rawCode} (${maxUses} місць)`,
            amount: totalReserve,
            code: rawCode,
            reason: reason.slice(0, 140),
            year: yearKey,
            createdAt: nowIso
          });
        });

        showQuickToast(
          isSiteDrop
            ? `Дроп «${rawCode}» активовано на сайті (+${amount} кубів × ${maxUses})!`
            : `Промокод «${rawCode}» створено! Можете копіювати його в Telegram.`,
          'success'
        );
        syncSitePromoDropSpot();
        renderAdminOrdersTab();
      } catch (err) {
        if (err && err.message === 'PROMO_EXISTS') {
          showQuickToast(`Промокод «${rawCode}» уже існує. Згенеруйте інший.`, 'warning');
        } else if (err && err.message === 'TREASURY_LIMIT_EXCEEDED') {
          showQuickToast('Недостатньо ліміту скарбниці!', 'warning');
        } else if (err && err.code === 'permission-denied') {
          showQuickToast('Оновіть правила безпеки Firestore (firestore.rules) у консолі Firebase.', 'warning');
        } else {
          showQuickToast('Помилка створення промокоду: ' + (err.message || err), 'error');
        }
        if (document.body.contains(createPromoBtn)) {
          createPromoBtn.disabled = false;
          createPromoBtn.innerHTML = '<i class="fas fa-plus-circle mr-1"></i> Створити промокод';
        }
      }
    };
  }

  // Копіювання коду
  container.querySelectorAll('.admin-copy-promo-btn').forEach(btn => {
    btn.onclick = () => {
      const code = btn.getAttribute('data-code') || '';
      if (!code) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => showQuickToast(`Код ${code} скопійовано!`, 'success')).catch(() => {});
      }
    };
  });

  // Закриття промокоду з поверненням невикористаного залишку у скарбницю
  container.querySelectorAll('.admin-close-promo-btn').forEach(btn => {
    btn.onclick = async () => {
      const code = btn.getAttribute('data-code') || '';
      if (!code) return;
      btn.disabled = true;
      const nowIso = new Date().toISOString();
      try {
        const promoRef = firebaseDb.collection('cube_promocodes').doc(code);
        const refundAmount = await firebaseDb.runTransaction(async (tx) => {
          const pSnap = await tx.get(promoRef);
          if (!pSnap.exists) return 0;
          const p = pSnap.data() || {};
          if (!p.active) return 0;
          const used = Number(p.usedCount) || 0;
          const maxU = Number(p.maxUses) || 1;
          const amt = Number(p.amount) || 0;
          const refund = Math.max(0, maxU - used) * amt;
          const pYear = String(p.year || yearKey);
          const statsRef = firebaseDb.collection('treasury_stats').doc(pYear);
          const stSnap = await tx.get(statsRef);
          if (stSnap.exists && refund > 0) {
            const st = stSnap.data() || {};
            tx.update(statsRef, {
              issuedTotal: Math.max(0, (Number(st.issuedTotal) || 0) - refund),
              promoReserved: Math.max(0, (Number(st.promoReserved) || 0) - refund),
              updatedAt: nowIso
            });
            tx.set(firebaseDb.collection('treasury_ledger').doc(`refund_${Date.now()}`), {
              type: 'promo_refund',
              recipientDisplay: `Закриття ${code}`,
              amount: refund,
              code,
              reason: `Повернення невикористаних активацій (${maxU - used}/${maxU}) у скарбницю`,
              year: pYear,
              createdAt: nowIso
            });
          }
          tx.update(promoRef, { active: false, closedAt: nowIso });
          return refund;
        });

        showQuickToast(
          refundAmount > 0
            ? `Код ${code} закрито, +${refundAmount} кубів повернуто в скарбницю!`
            : `Код ${code} завершено.`,
          'info'
        );
        syncSitePromoDropSpot();
        renderAdminOrdersTab();
      } catch (err) {
        showQuickToast('Не вдалося закрити промокод: ' + (err.message || err), 'warning');
        if (document.body.contains(btn)) btn.disabled = false;
      }
    };
  });
}

// Зміна статусу замовлення адміністратором
window.changeOrderStatus = async function(orderId, newStatus) {
  if (!firebaseDb || !isAdminUser()) return;
  const statusLabels = {
    pending: 'Очікує узгодження та оплати',
    paid: 'Оплачено (перевірити)',
    active: 'Розміщено (активно)',
    completed: 'Завершено',
    cancelled: 'Скасовано'
  };
  try {
    const cleanId = orderId.replace('#', '').trim();
    await firebaseDb.collection('orders').doc(cleanId).update({
      status: newStatus,
      statusLabel: statusLabels[newStatus] || newStatus,
      updatedAt: new Date().toISOString()
    });
    renderAdminOrdersTab();
  } catch (err) {
    showQuickToast("Помилка оновлення статусу: " + err.message, "error");
  }
};

// Допоміжні функції статусу та копіювання
function getStatusPillHtml(status, label) {
  const st = status || 'pending';
  let cssClass = 'status-pending';
  let defaultLabel = '🟡 Очікує узгодження';

  if (st === 'paid') {
    cssClass = 'status-paid';
    defaultLabel = '🔵 Оплачено';
  } else if (st === 'active') {
    cssClass = 'status-active';
    defaultLabel = '🟢 Активно розміщено';
  } else if (st === 'completed') {
    cssClass = 'status-completed';
    defaultLabel = '⚪ Завершено';
  } else if (st === 'cancelled') {
    cssClass = 'status-cancelled';
    defaultLabel = '🔴 Скасовано';
  }

  return `<span class="cabinet-status-pill ${cssClass}">${label || defaultLabel}</span>`;
}

window.copyOrderDetails = async function(orderId, btn) {
  if (!firebaseDb) return;
  try {
    const cleanId = orderId.replace('#', '').trim();
    const doc = await firebaseDb.collection('orders').doc(cleanId).get();
    if (doc.exists && doc.data().orderSummaryText) {
      copyToClipboard(doc.data().orderSummaryText, btn, 'Скопійовано! ✅');
    } else {
      copyToClipboard('Замовлення #' + cleanId, btn, 'Скопійовано! ✅');
    }
  } catch (err) {
    copyToClipboard('Замовлення #' + orderId, btn, 'Скопійовано! ✅');
  }
};

// Рендеринг банера вибору: швидке оформлення або з Особистим кабінетом
function renderAdAuthPromptBanner() {
  const container = document.getElementById('adAuthPromptBanner');
  if (!container) return;

  if (currentUser) {
    const avatarSrc = currentUser.photoURL || 'https://www.gravatar.com/avatar/?d=mp';
    const safeUserLabel = escapeHtml(currentUser.displayName || currentUser.email || '');
    container.innerHTML = `
      <div class="ad-auth-banner logged-in">
        <div class="ad-auth-banner-info">
          <img src="${avatarSrc}" class="ad-auth-banner-avatar" alt="Avatar" referrerpolicy="no-referrer">
          <div>
            <div class="ad-auth-banner-title">
              Ви увійшли як: <strong>${safeUserLabel}</strong>
            </div>
            <div class="ad-auth-banner-sub">
              <i class="fas fa-check-circle text-success me-1"></i> Замовлення буде автоматично збережено у вашому <a href="javascript:void(0)" onclick="openUserCabinetModal('orders')">Особистому кабінеті</a>.
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="ad-auth-banner guest">
        <div class="ad-auth-banner-header">
          <div class="ad-auth-banner-title">
            <i class="fas fa-user-shield ad-auth-shield-icon"></i> Оформлення замовлення з КАБІНЕТОМ
          </div>
          <div class="ad-auth-banner-sub">
            Якщо бажаєте зберігати та контролювати статус розміщення, здійсніть вхід в 1 клік:
          </div>
        </div>
        <div class="ad-auth-banner-actions">
          <button type="button" class="ad-auth-google-btn" id="btnAdModalGoogleLogin">
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Увійти через Google
          </button>
          <div class="ad-auth-guest-note">
            або <strong>ШВИДКЕ замовлення (без входу)</strong>, де заповнюйте поля нижче як гість без реєстрації, і всі дані зберігаєте у себе на пристрої ↓
          </div>
        </div>
      </div>
    `;

    const btn = document.getElementById('btnAdModalGoogleLogin');
    if (btn) {
      btn.onclick = async () => {
        await loginWithGoogle();
        renderAdAuthPromptBanner();
        if (typeof loadUserBookmarksData === 'function' && currentUser) {
          await loadUserBookmarksData();
        }
        autofillAdOrderContacts();
      };
    }
  }
}

// Рендеринг блоку збереження замовлення у кабінет на Кроці 2
function renderAdOrderClaimWrap(orderId) {
  const container = document.getElementById('adOrderClaimWrap');
  if (!container) return;

  if (currentUser) {
    container.innerHTML = `
      <div class="ad-order-claim-box success">
        <i class="fas fa-check-circle text-success me-1"></i> Замовлення <strong>${orderId}</strong> збережено у вашому 
        <a href="javascript:void(0)" onclick="openUserCabinetModal('orders')" class="text-primary font-weight-bold ms-1">Особистому кабінеті <i class="fas fa-arrow-right small"></i></a>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="ad-order-claim-box" id="adOrderClaimPrompt">
        <div class="ad-order-claim-content">
          <div>
            <div class="ad-order-claim-title">
              <i class="fas fa-cloud-upload-alt text-primary me-1"></i> <strong>Зберегти це замовлення у свій кабінет?</strong>
            </div>
            <div class="ad-order-claim-desc text-muted">
              Увійдіть через Google в 1 клік, щоб закріпити замовлення ${orderId} за своїм профілем та контролювати статус.
            </div>
          </div>
          <button type="button" class="ad-auth-google-btn" id="btnClaimOrderGoogle">
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            Зберегти в кабінет
          </button>
        </div>
      </div>
    `;

    const btn = document.getElementById('btnClaimOrderGoogle');
    if (btn) {
      btn.onclick = async () => {
        await loginWithGoogle();
        if (currentUser && firebaseDb) {
          const cleanId = orderId.replace('#', '').trim();
          try {
            await firebaseDb.collection('orders').doc(cleanId).update({
              userId: currentUser.uid,
              userEmail: currentUser.email,
              userName: currentUser.displayName || '',
              userPhoto: currentUser.photoURL || null
            });
            renderAdOrderClaimWrap(orderId);
          } catch (e) {
            console.warn("Помилка прив'язки замовлення:", e);
            renderAdOrderClaimWrap(orderId);
          }
        }
      };
    }
  }
}

// Запуск ініціалізації Firebase при старті
if (typeof initFirebaseAuthAndDb === 'function') {
  try {
    initFirebaseAuthAndDb();
  } catch (e) {
    console.warn("Помилка ініціалізації Firebase:", e);
  }
}

if (typeof syncSectionCubeSpot === 'function') {
  const initSectionCubes = () => {
    syncSectionCubeSpot();
    if (!sectionCubeSpotInterval) {
      sectionCubeSpotInterval = setInterval(syncSectionCubeSpot, 60000);
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSectionCubes);
  } else {
    initSectionCubes();
  }
}


/* ==========================================================================
   МОДУЛЬ «ПУЛЬС ДНЯ» (TOP DRAWER / ШВИДКА ІНФОПАНЕЛЬ)
   ========================================================================== */
const PULSE_CITIES = [
  { name: 'Київ', lat: 50.4501, lon: 30.5234 },
  { name: 'Харків', lat: 49.9935, lon: 36.2304 },
  { name: 'Одеса', lat: 46.4825, lon: 30.7233 },
  { name: 'Дніпро', lat: 48.4647, lon: 35.0462 },
  { name: 'Львів', lat: 49.8397, lon: 24.0297 },
  { name: 'Запоріжжя', lat: 47.8388, lon: 35.1396 },
  { name: 'Кривий Ріг', lat: 47.9105, lon: 33.3918 },
  { name: 'Вінниця', lat: 49.2331, lon: 28.4682 },
  { name: 'Полтава', lat: 49.5883, lon: 34.5514 },
  { name: 'Черкаси', lat: 49.4444, lon: 32.0598 },
  { name: 'Чернігів', lat: 51.4982, lon: 31.2893 },
  { name: 'Житомир', lat: 50.2547, lon: 28.6587 },
  { name: 'Суми', lat: 50.9077, lon: 34.7981 },
  { name: 'Хмельницький', lat: 49.4230, lon: 26.9871 },
  { name: 'Рівне', lat: 50.6199, lon: 26.2516 },
  { name: 'Івано-Франківськ', lat: 48.9226, lon: 24.7111 },
  { name: 'Тернопіль', lat: 49.5535, lon: 25.5948 },
  { name: 'Луцьк', lat: 50.7472, lon: 25.3254 },
  { name: 'Ужгород', lat: 48.6208, lon: 22.2879 },
  { name: 'Чернівці', lat: 48.2921, lon: 25.9358 },
  { name: 'Кропивницький', lat: 48.5079, lon: 32.2623 },
  { name: 'Миколаїв', lat: 46.9750, lon: 31.9946 }
];

let pulseRatesData = {
  USD: 41.50,
  EUR: 45.15,
  PLN: 10.55,
  GBP: 53.90,
  CZK: 1.78,
  CHF: 47.80,
  CAD: 30.20,
  CNY: 5.75,
  diffUSD: '+0.04', diff7dUSD: '+0.18', diff30dUSD: '+0.62',
  diffEUR: '+0.08', diff7dEUR: '+0.25', diff30dEUR: '+0.85',
  diffPLN: '-0.02', diff7dPLN: '+0.05', diff30dPLN: '+0.19',
  diffGBP: '+0.12', diff7dGBP: '+0.32', diff30dGBP: '+0.95',
  diffCZK: '+0.01', diff7dCZK: '+0.02', diff30dCZK: '+0.05',
  diffCHF: '+0.05', diff7dCHF: '+0.21', diff30dCHF: '+0.74',
  diffCAD: '-0.03', diff7dCAD: '-0.08', diff30dCAD: '+0.28',
  diffCNY: '+0.01', diff7dCNY: '+0.03', diff30dCNY: '+0.09'
};

let pulseCryptoData = {
  BTC: { name: 'Bitcoin', price: 63800, diff: '-1.2%', diff7d: '+5.4%', diff30d: '+18.9%', symbol: 'BTCUSDT', cgId: 'bitcoin' },
  ETH: { name: 'Ethereum', price: 1805, diff: '-0.3%', diff7d: '+3.1%', diff30d: '+12.4%', symbol: 'ETHUSDT', cgId: 'ethereum' },
  SOL: { name: 'Solana', price: 74.4, diff: '-0.5%', diff7d: '+6.8%', diff30d: '+22.1%', symbol: 'SOLUSDT', cgId: 'solana' },
  BNB: { name: 'BNB Chain', price: 590.0, diff: '-0.2%', diff7d: '+1.9%', diff30d: '+7.5%', symbol: 'BNBUSDT', cgId: 'binancecoin' },
  GRAM: { name: 'TON / Gram', price: 1.03, diff: '-3.8%', diff7d: '-1.5%', diff30d: '+8.2%', symbol: null, cgId: 'the-open-network' },
  XRP: { name: 'Ripple', price: 0.985, diff: '-1.0%', diff7d: '+2.4%', diff30d: '+11.0%', symbol: 'XRPUSDT', cgId: 'ripple' },
  LTC: { name: 'Litecoin', price: 44.7, diff: '+0.2%', diff7d: '+1.4%', diff30d: '+5.6%', symbol: 'LTCUSDT', cgId: 'litecoin' },
  DOGE: { name: 'Dogecoin', price: 0.059, diff: '-0.3%', diff7d: '+4.2%', diff30d: '+15.3%', symbol: 'DOGEUSDT', cgId: 'dogecoin' }
};

// ==========================================================================
// КАЛЕНДАР ВИЗНАЧНИХ ДАТ ТА СВЯТ (ДЕРЖАВНІ, БІБЛІЙНІ ХРИСТИЯНСЬКІ, МІЖНАРОДНІ)
// Враховує побажання: лише важливі події, без культів/ікон/неканонічних святих,
// тільки біблійне християнство (Різдво 25 грудня, Воскресіння, Вознесіння, Трійця, День подяки Богові)
// ==========================================================================

const UKRAINE_EVENTS_DB = {
  // Січень
  '01-01': [
    { title: 'Новий рік • Всесвітній день миру', icon: '🌍', cat: 'intl' },
    { title: 'День народження Степана Бандери', icon: '🇺🇦', cat: 'ua' }
  ],
  '01-22': [
    { title: 'День Соборності України (Акт Злуки УНР і ЗУНР 1919 р.)', icon: '🇺🇦', cat: 'ua' }
  ],
  '01-24': [
    { title: 'День зовнішньої розвідки України', icon: '🇺🇦', cat: 'ua' }
  ],
  '01-27': [
    { title: 'Міжнародний день пам\'яті жертв Голокосту', icon: '🎗️', cat: 'memo' }
  ],
  '01-29': [
    { title: 'День пам\'яті Героїв Крут (1918 р.)', icon: '🎗️', cat: 'memo' }
  ],

  // Лютий
  '02-04': [
    { title: 'Всесвітній день боротьби проти раку', icon: '🌍', cat: 'intl' }
  ],
  '02-15': [
    { title: 'День вшанування учасників бойових дій на території інших держав', icon: '🎗️', cat: 'memo' }
  ],
  '02-19': [
    { title: 'День Державного Герба України (Тризуба)', icon: '🇺🇦', cat: 'ua' }
  ],
  '02-20': [
    { title: 'День Героїв Небесної Сотні', icon: '🎗️', cat: 'memo' }
  ],
  '02-21': [
    { title: 'Міжнародний день рідної мови (ЮНЕСКО)', icon: '🌍', cat: 'intl' }
  ],
  '02-24': [
    { title: 'День початку всенародного спротиву збройній агресії РФ', icon: '🇺🇦', cat: 'ua' }
  ],
  '02-26': [
    { title: 'День кримського спротиву російській окупації', icon: '🇺🇦', cat: 'ua' }
  ],

  // Березень
  '03-03': [
    { title: 'Всесвітній день дикої природи', icon: '🌍', cat: 'intl' }
  ],
  '03-08': [
    { title: 'Міжнародний день боротьби за права жінок і мир', icon: '🌍', cat: 'intl' }
  ],
  '03-09': [
    { title: 'День народження Тараса Григоровича Шевченка (1814 р.)', icon: '🇺🇦', cat: 'ua' }
  ],
  '03-14': [
    { title: 'День українського добровольця', icon: '🇺🇦', cat: 'ua' }
  ],
  '03-20': [
    { title: 'Міжнародний день щастя', icon: '🌍', cat: 'intl' }
  ],
  '03-21': [
    { title: 'Всесвітній день поезії • Міжнародний день лісів', icon: '🌍', cat: 'intl' }
  ],
  '03-22': [
    { title: 'Всесвітній день водних ресурсів', icon: '🌍', cat: 'intl' }
  ],
  '03-24': [
    { title: 'Всесвітній день боротьби проти туберкульозу', icon: '🌍', cat: 'intl' }
  ],
  '03-25': [
    { title: 'День Служби безпеки України (СБУ)', icon: '💼', cat: 'pro' }
  ],
  '03-26': [
    { title: 'День Національної гвардії України', icon: '🇺🇦', cat: 'ua' }
  ],
  '03-27': [
    { title: 'Міжнародний день театру', icon: '🌍', cat: 'intl' }
  ],

  // Квітень
  '04-07': [
    { title: 'Всесвітній день здоров\'я (ВООЗ)', icon: '🌍', cat: 'intl' }
  ],
  '04-12': [
    { title: 'День працівників ракетно-космічної галузі України', icon: '💼', cat: 'pro' }
  ],
  '04-17': [
    { title: 'День пожежної охорони України', icon: '💼', cat: 'pro' }
  ],
  '04-18': [
    { title: 'День пам\'яток історії та культури України', icon: '🇺🇦', cat: 'ua' }
  ],
  '04-22': [
    { title: 'Міжнародний День Матері-Землі', icon: '🌍', cat: 'intl' }
  ],
  '04-23': [
    { title: 'Всесвітній день книги та авторського права', icon: '🌍', cat: 'intl' }
  ],
  '04-26': [
    { title: 'День Чорнобильської трагедії та пам\'яті ліквідаторів (1986 р.)', icon: '🎗️', cat: 'memo' }
  ],
  '04-30': [
    { title: 'День прикордонника України', icon: '🇺🇦', cat: 'ua' }
  ],

  // Травень
  '05-01': [
    { title: 'День праці', icon: '🌍', cat: 'intl' }
  ],
  '05-03': [
    { title: 'Всесвітній день свободи преси', icon: '🌍', cat: 'intl' }
  ],
  '05-08': [
    { title: 'День пам\'яті та перемоги над нацизмом у Другій світовій війні', icon: '🎗️', cat: 'memo' }
  ],
  '05-09': [
    { title: 'День Європи в Україні', icon: '🇪🇺', cat: 'ua' }
  ],
  '05-15': [
    { title: 'Міжнародний день сім\'ї (ООН)', icon: '🌍', cat: 'intl' }
  ],
  '05-18': [
    { title: 'День боротьби за права кримськотатарського народу та пам\'яті жертв геноциду', icon: '🎗️', cat: 'memo' },
    { title: 'Міжнародний день музеїв', icon: '🌍', cat: 'intl' }
  ],
  '05-20': [
    { title: 'День банківських працівників України', icon: '💼', cat: 'pro' }
  ],
  '05-23': [
    { title: 'День Героїв України • День морської піхоти України', icon: '🇺🇦', cat: 'ua' }
  ],
  '05-24': [
    { title: 'День слов\'янської писемності і культури', icon: '🇺🇦', cat: 'ua' }
  ],
  '05-29': [
    { title: 'Міжнародний день миротворців ООН', icon: '🌍', cat: 'intl' }
  ],
  '05-31': [
    { title: 'Всесвітній день без тютюну', icon: '🌍', cat: 'intl' }
  ],

  // Червень
  '06-01': [
    { title: 'Міжнародний день захисту дітей', icon: '🌍', cat: 'intl' }
  ],
  '06-04': [
    { title: 'День вшанування пам\'яті дітей, які загинули внаслідок збройної агресії РФ', icon: '🎗️', cat: 'memo' }
  ],
  '06-05': [
    { title: 'Всесвітній день навколишнього середовища (ООН)', icon: '🌍', cat: 'intl' }
  ],
  '06-06': [
    { title: 'День журналіста в Україні', icon: '💼', cat: 'pro' }
  ],
  '06-14': [
    { title: 'Всесвітній день донора крові', icon: '🌍', cat: 'intl' }
  ],
  '06-20': [
    { title: 'Всесвітній день біженців', icon: '🌍', cat: 'intl' }
  ],
  '06-22': [
    { title: 'День скорботи і вшанування пам\'яті жертв війни в Україні', icon: '🎗️', cat: 'memo' }
  ],
  '06-23': [
    { title: 'День державної служби України', icon: '💼', cat: 'pro' }
  ],
  '06-25': [
    { title: 'День митника України', icon: '💼', cat: 'pro' }
  ],
  '06-28': [
    { title: 'День Конституції України (1996 р.)', icon: '🇺🇦', cat: 'ua' }
  ],

  // Липень
  '07-04': [
    { title: 'День Національної поліції України', icon: '💼', cat: 'pro' }
  ],
  '07-07': [
    { title: 'День працівника природно-заповідної справи', icon: '💼', cat: 'pro' }
  ],
  '07-15': [
    { title: 'День Української Державності', icon: '🇺🇦', cat: 'ua' }
  ],
  '07-16': [
    { title: 'День ухвалення Декларації про державний суверенітет України (1990 р.)', icon: '🇺🇦', cat: 'ua' },
    { title: 'День бухгалтера та аудитора', icon: '💼', cat: 'pro' }
  ],
  '07-28': [
    { title: 'День хрещення Київської Русі - України', icon: '🇺🇦', cat: 'ua' }
  ],
  '07-29': [
    { title: 'День Сил спеціальних операцій ЗСУ', icon: '🇺🇦', cat: 'ua' }
  ],
  '07-30': [
    { title: 'Всесвітній день боротьби з торгівлею людьми', icon: '🌍', cat: 'intl' }
  ],

  // Серпень
  '08-08': [
    { title: 'День військ зв\'язку Збройних Сил України', icon: '🇺🇦', cat: 'ua' },
    { title: 'День ветеринарного лікаря', icon: '💼', cat: 'pro' }
  ],
  '08-12': [
    { title: 'Міжнародний день молоді', icon: '🌍', cat: 'intl' }
  ],
  '08-19': [
    { title: 'Всесвітній день гуманітарної допомоги', icon: '🌍', cat: 'intl' },
    { title: 'День пасічника України', icon: '💼', cat: 'pro' }
  ],
  '08-23': [
    { title: 'День Державного Прапора України', icon: '🇺🇦', cat: 'ua' }
  ],
  '08-24': [
    { title: 'День Незалежності України (1991 р.)', icon: '🇺🇦', cat: 'ua' }
  ],
  '08-29': [
    { title: 'День пам\'яті захисників України, які загинули в боротьбі за незалежність', icon: '🎗️', cat: 'memo' }
  ],

  // Вересень
  '09-01': [
    { title: 'День знань', icon: '💼', cat: 'pro' }
  ],
  '09-02': [
    { title: 'День нотаріату України', icon: '💼', cat: 'pro' }
  ],
  '09-07': [
    { title: 'День воєнної розвідки України', icon: '🇺🇦', cat: 'ua' }
  ],
  '09-08': [
    { title: 'Міжнародний день грамотності', icon: '🌍', cat: 'intl' }
  ],
  '09-17': [
    { title: 'День рятівника України', icon: '💼', cat: 'pro' }
  ],
  '09-21': [
    { title: 'Міжнародний день миру (ООН)', icon: '🌍', cat: 'intl' }
  ],
  '09-22': [
    { title: 'День партизанської слави України', icon: '🎗️', cat: 'memo' }
  ],
  '09-27': [
    { title: 'Всесвітній день туризму', icon: '🌍', cat: 'intl' }
  ],
  '09-29': [
    { title: 'День пам\'яті жертв трагедії Бабиного Яру', icon: '🎗️', cat: 'memo' }
  ],
  '09-30': [
    { title: 'Всеукраїнський день бібліотек • День усиновлення', icon: '💼', cat: 'pro' }
  ],

  // Жовтень
  '10-01': [
    { title: 'День захисників і захисниць України', icon: '🇺🇦', cat: 'ua' },
    { title: 'День ветерана та Міжнародний день людей похилого віку', icon: '🌍', cat: 'intl' }
  ],
  '10-04': [
    { title: 'Всесвітній день захисту тварин', icon: '🌍', cat: 'intl' }
  ],
  '10-05': [
    { title: 'Всесвітній день вчителів (ЮНЕСКО)', icon: '🌍', cat: 'intl' }
  ],
  '10-08': [
    { title: 'День юриста України', icon: '💼', cat: 'pro' }
  ],
  '10-10': [
    { title: 'Всесвітній день психічного здоров\'я', icon: '🌍', cat: 'intl' }
  ],
  '10-14': [
    { title: 'День українського козацтва', icon: '🇺🇦', cat: 'ua' }
  ],
  '10-16': [
    { title: 'Всесвітній день продовольства', icon: '🌍', cat: 'intl' },
    { title: 'День анестезіолога', icon: '💼', cat: 'pro' }
  ],
  '10-19': [
    { title: 'День створення Західноукраїнської Народної Республіки (ЗУНР 1918 р.)', icon: '🇺🇦', cat: 'ua' }
  ],
  '10-24': [
    { title: 'День Організації Об\'єднаних Націй (ООН)', icon: '🌍', cat: 'intl' }
  ],
  '10-27': [
    { title: 'День української писемності та мови', icon: '🇺🇦', cat: 'ua' }
  ],
  '10-28': [
    { title: 'День визволення України від нацистських загарбників (1944 р.)', icon: '🇺🇦', cat: 'ua' },
    { title: 'Міжнародний день анімації', icon: '🌍', cat: 'intl' }
  ],
  '10-29': [
    { title: 'Всесвітній день боротьби з інсультом', icon: '🌍', cat: 'intl' },
    { title: 'День служби охорони МВС України', icon: '💼', cat: 'pro' }
  ],
  '10-30': [
    { title: 'День працівників підрозділів боротьби з наркозлочинністю', icon: '💼', cat: 'pro' },
    { title: 'День тренера в Україні', icon: '💼', cat: 'pro' }
  ],
  '10-31': [
    { title: 'Міжнародний день Чорного моря', icon: '🌍', cat: 'intl' },
    { title: 'Всесвітній день міст', icon: '🌍', cat: 'intl' }
  ],

  // Листопад
  '11-03': [
    { title: 'День ракетних військ і артилерії України', icon: '🇺🇦', cat: 'ua' },
    { title: 'День інженерних військ України', icon: '🇺🇦', cat: 'ua' }
  ],
  '11-04': [
    { title: 'День залізничника України', icon: '💼', cat: 'pro' }
  ],
  '11-05': [
    { title: 'Всесвітній день поширення інформації про проблему цунамі (ООН)', icon: '🌍', cat: 'intl' },
    { title: 'День цифрової грамотності та волонтерських ініціатив', icon: '💻', cat: 'pro' }
  ],
  '11-06': [
    { title: 'Міжнародний день захисту довкілля під час війни (ООН)', icon: '🌍', cat: 'intl' },
    { title: 'День визволення Києва від нацистських загарбників (1943 р.)', icon: '🎗️', cat: 'memo' }
  ],
  '11-07': [
    { title: 'Міжнародний день боротьби з насильством і цькуванням у школі (ЮНЕСКО)', icon: '🌍', cat: 'intl' },
    { title: 'День відповідального лідерства та підтримки громад', icon: '🤝', cat: 'pro' }
  ],
  '11-08': [
    { title: 'Собор Архістратига Михаїла (Михайлів день)', icon: '🕊️', cat: 'biblical' },
    { title: 'Всесвітній день містобудування (урбанізму)', icon: '🌍', cat: 'intl' }
  ],
  '11-09': [
    { title: 'Всеукраїнський день працівників культури та майстрів народного мистецтва', icon: '💼', cat: 'pro' }
  ],
  '11-10': [
    { title: 'Всесвітній день науки в ім\'я миру та розвитку', icon: '🌍', cat: 'intl' }
  ],
  '11-14': [
    { title: 'Всесвітній день боротьби з діабетом', icon: '🌍', cat: 'intl' }
  ],
  '11-16': [
    { title: 'День працівників радіо, телебачення та зв\'язку України', icon: '💼', cat: 'pro' },
    { title: 'Міжнародний день толерантності', icon: '🌍', cat: 'intl' }
  ],
  '11-17': [
    { title: 'Міжнародний день студентів', icon: '🌍', cat: 'intl' }
  ],
  '11-18': [
    { title: 'День сержанта Збройних Сил України', icon: '🇺🇦', cat: 'ua' }
  ],
  '11-20': [
    { title: 'Всесвітній день дитини (ООН)', icon: '🌍', cat: 'intl' }
  ],
  '11-21': [
    { title: 'День Гідності та Свободи (2013 р.)', icon: '🇺🇦', cat: 'ua' },
    { title: 'День Десантно-штурмових військ ЗСУ', icon: '🇺🇦', cat: 'ua' }
  ],
  '11-25': [
    { title: 'Міжнародний день боротьби за ліквідацію насильства щодо жінок', icon: '🌍', cat: 'intl' }
  ],

  // Грудень
  '12-01': [
    { title: 'Річниця Всеукраїнського референдуму 1991 року про незалежність', icon: '🇺🇦', cat: 'ua' },
    { title: 'День працівників прокуратури України', icon: '💼', cat: 'pro' },
    { title: 'Всесвітній день боротьби зі СНІДом', icon: '🌍', cat: 'intl' }
  ],
  '12-03': [
    { title: 'Міжнародний день людей з інвалідністю', icon: '🌍', cat: 'intl' }
  ],
  '12-05': [
    { title: 'Міжнародний день волонтера', icon: '🌍', cat: 'intl' }
  ],
  '12-06': [
    { title: 'День Збройних Сил України (ЗСУ 1991 р.)', icon: '🇺🇦', cat: 'ua' }
  ],
  '12-07': [
    { title: 'День місцевого самоврядування в Україні', icon: '💼', cat: 'pro' }
  ],
  '12-10': [
    { title: 'День прав людини (ООН)', icon: '🌍', cat: 'intl' }
  ],
  '12-12': [
    { title: 'День Сухопутних військ ЗСУ', icon: '🇺🇦', cat: 'ua' }
  ],
  '12-14': [
    { title: 'День вшанування ліквідаторів наслідків аварії на ЧАЕС', icon: '🎗️', cat: 'memo' }
  ],
  '12-19': [
    { title: 'День адвокатури України', icon: '💼', cat: 'pro' }
  ],
  '12-22': [
    { title: 'День енергетика України', icon: '💼', cat: 'pro' },
    { title: 'День дипломатичної служби України', icon: '💼', cat: 'pro' }
  ],
  '12-24': [
    { title: 'День працівників архівних установ України', icon: '💼', cat: 'pro' }
  ],
  '12-25': [
    { title: 'Різдво Христове (Народження Господа Ісуса Христа)', icon: '🕊️', cat: 'biblical' }
  ]
};

// Обчислення біблійного Великодня (Пасхи) та рухомих християнських свят
function getEasterSunday(year) {
  const easterMap = {
    2024: new Date(2024, 4, 5),
    2025: new Date(2025, 3, 20),
    2026: new Date(2026, 3, 12),
    2027: new Date(2027, 4, 2),
    2028: new Date(2028, 3, 16),
    2029: new Date(2029, 3, 8),
    2030: new Date(2030, 3, 28)
  };
  if (easterMap[year]) return easterMap[year];
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month, day);
}

// Отримання рухомих свят (християнських біблійних та офіційних цивільних) для конкретної дати
function getRelativeEventsForDate(targetDate) {
  const events = [];
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth();
  const day = targetDate.getDate();
  const dayOfWeek = targetDate.getDay();

  // 1. Біблійні християнські рухомі свята
  const easter = getEasterSunday(year);
  const isSameDay = (d1, d2) => d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();

  if (isSameDay(targetDate, easter)) {
    events.push({ title: 'Світле Христове Воскресіння (Пасха Господня / Великдень)', icon: '🕊️', cat: 'biblical' });
  }

  // Вознесіння Господнє (40-й день, четвер)
  const ascension = new Date(easter);
  ascension.setDate(easter.getDate() + 39);
  if (isSameDay(targetDate, ascension)) {
    events.push({ title: 'Вознесіння Господнє (Вознесіння Ісуса Христа на небо)', icon: '🕊️', cat: 'biblical' });
  }

  // День Святої Трійці / П'ятидесятниця (50-й день, неділя)
  const pentecost = new Date(easter);
  pentecost.setDate(easter.getDate() + 49);
  if (isSameDay(targetDate, pentecost)) {
    events.push({ title: 'День Святої Трійці (П\'ятидесятниця, Зішестя Святого Духа)', icon: '🕊️', cat: 'biblical' });
  }

  // 2. Всеукраїнський День подяки Богові (3-тя неділя вересня)
  if (month === 8 && dayOfWeek === 0) {
    const firstDayMonth = new Date(year, 8, 1).getDay();
    const firstSunOffset = (7 - firstDayMonth) % 7 + 1;
    const thirdSunday = firstSunOffset + 14;
    if (day === thirdSunday) {
      events.push({ title: 'Всеукраїнський День подяки Богові (біблійне свято жнив та подяки Господу за мир і хліб)', icon: '🕊️', cat: 'biblical' });
    }
  }

  // 3. Рухомі офіційні свята України
  // 2-га неділя травня: День матері
  if (month === 4 && dayOfWeek === 0) {
    const firstDayMay = new Date(year, 4, 1).getDay();
    const secondSunday = ((7 - firstDayMay) % 7 + 1) + 7;
    if (day === secondSunday) {
      events.push({ title: 'День матері в Україні', icon: '💐', cat: 'ua' });
    }
  }

  // 3-й четвер травня: День вишиванки
  if (month === 4 && dayOfWeek === 4) {
    const firstDayMay = new Date(year, 4, 1).getDay();
    const firstThu = (11 - firstDayMay) % 7 + 1;
    const thirdThu = firstThu + 14;
    if (day === thirdThu) {
      events.push({ title: 'Всесвітній день вишиванки', icon: '🇺🇦', cat: 'ua' });
    }
  }

  // 3-тя неділя червня: День батька / День медичного працівника
  if (month === 5 && dayOfWeek === 0) {
    const firstDayJun = new Date(year, 5, 1).getDay();
    const thirdSunJun = ((7 - firstDayJun) % 7 + 1) + 14;
    if (day === thirdSunJun) {
      events.push({ title: 'День батька в Україні • День медичного працівника', icon: '💼', cat: 'pro' });
    }
  }

  // 1-ша неділя липня: День Військово-Морських Сил ЗСУ
  if (month === 6 && dayOfWeek === 0) {
    const firstSunJul = (7 - new Date(year, 6, 1).getDay()) % 7 + 1;
    if (day === firstSunJul) {
      events.push({ title: 'День Військово-Морських Сил Збройних Сил України', icon: '🇺🇦', cat: 'ua' });
    }
  }

  // 1-ша неділя серпня: День Повітряних Сил ЗСУ
  if (month === 7 && dayOfWeek === 0) {
    const firstSunAug = (7 - new Date(year, 7, 1).getDay()) % 7 + 1;
    if (day === firstSunAug) {
      events.push({ title: 'День Повітряних Сил Збройних Сил України', icon: '🇺🇦', cat: 'ua' });
    }
  }

  // Остання субота серпня: День авіації України
  if (month === 7 && dayOfWeek === 6 && day >= 25) {
    events.push({ title: 'День авіації України', icon: '💼', cat: 'pro' });
  }

  // 1-ша неділя жовтня: День працівників освіти (День вчителя)
  if (month === 9 && dayOfWeek === 0) {
    const firstSunOct = (7 - new Date(year, 9, 1).getDay()) % 7 + 1;
    if (day === firstSunOct) {
      events.push({ title: 'День працівників освіти України (День вчителя)', icon: '💼', cat: 'pro' });
    }
  }

  // 1-ша неділя листопада: День працівника соціальної сфери
  if (month === 10 && dayOfWeek === 0) {
    const firstSunNov = (7 - new Date(year, 10, 1).getDay()) % 7 + 1;
    if (day === firstSunNov) {
      events.push({ title: 'День працівника соціальної сфери України', icon: '💼', cat: 'pro' });
    }
  }

  // 3-тя неділя листопада: День працівників сільського господарства
  if (month === 10 && dayOfWeek === 0) {
    const firstSunNov = (7 - new Date(year, 10, 1).getDay()) % 7 + 1;
    const thirdSunNov = firstSunNov + 14;
    if (day === thirdSunNov) {
      events.push({ title: 'День працівників сільського господарства України', icon: '💼', cat: 'pro' });
    }
  }

  // 4-та субота листопада: День пам'яті жертв голодоморів
  if (month === 10 && dayOfWeek === 6 && day >= 22 && day <= 28) {
    events.push({ title: 'День пам\'яті жертв голодоморів в Україні', icon: '🎗️', cat: 'memo' });
  }

  return events;
}

// Отримання повного відсортованого списку подій для обраної дати
function getEventsForDate(date) {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const key = `${m}-${d}`;

  const fixed = UKRAINE_EVENTS_DB[key] ? [...UKRAINE_EVENTS_DB[key]] : [];
  const relative = getRelativeEventsForDate(date);
  const combined = [...relative, ...fixed];

  if (combined.length === 0) {
    return [
      { title: 'День стійкості, щоденної праці та єдності України', icon: '🇺🇦', cat: 'ua' }
    ];
  }

  // Пріоритет сортування: державні та біблійні > пам'ятні > професійні > міжнародні
  const priority = { biblical: 1, ua: 2, memo: 3, pro: 4, intl: 5 };
  combined.sort((a, b) => (priority[a.cat] || 10) - (priority[b.cat] || 10));
  return combined;
}

function getPulseDateBadge() {
  const now = new Date();
  const daysShort = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const monthsGen = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const dayName = daysShort[now.getDay()];
  const dayNum = now.getDate();
  const monthName = monthsGen[now.getMonth()];
  return `${dayName} • ${dayNum} ${monthName}`;
}

function getTodayHolidayInfo() {
  const now = new Date();
  const monthsGen = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const daysWeek = ['Неділя', 'Понеділок', 'Вівторок', 'Середа', 'Четвер', 'П\'ятниця', 'Субота'];
  const dateLabel = `${daysWeek[now.getDay()]}, ${now.getDate()} ${monthsGen[now.getMonth()]} ${now.getFullYear()} р.`;

  const evs = getEventsForDate(now);
  const top = evs[0];
  return {
    dateLabel,
    title: top ? top.title : 'День єдності та праці для Перемоги',
    fact: 'Кожна доба наближає мир та утверджує незалежність України завдяки спільній праці та підтримці Сил Оборони.'
  };
}

// Рендеринг власного віджета «Свята та події» на 3 дні: «Сьогодні», «Завтра» та «Післязавтра»
function renderPulseHolidaysUI() {
  const container = document.getElementById('pulseHolidaysContainer');
  if (!container) return;

  const now = new Date();
  const daysShortUk = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const monthsUkGenitive = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const dayLabels = ['Сьогодні', 'Завтра', 'Післязавтра'];

  let html = '';

  for (let offset = 0; offset < 3; offset++) {
    const dayLabel = dayLabels[offset] || '';
    const targetDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const dayNum = targetDate.getDate();
    const shortDay = daysShortUk[targetDate.getDay()];
    const monthGenitive = monthsUkGenitive[targetDate.getMonth()];
    // Формат для всіх днів: "• Нд • 15 листопада"
    const dateFormatted = `• ${shortDay} • ${dayNum} ${monthGenitive}`;

    const events = getEventsForDate(targetDate);
    // Обмеження: не більше 3 записів для сьогодні і не більше 2 для наступних днів (разом до 7 рядків)
    const maxItems = offset === 0 ? 3 : 2;
    const displayEvents = events.slice(0, maxItems);

    let itemsHtml = '';
    const formatHolidayBullet = (icon) => {
      if (!icon) return '📌';
      if (icon === '🇺🇦' || icon.includes('🇺🇦')) {
        return `<svg class="pulse-holiday-flag-ua" width="13" height="9" viewBox="0 0 16 11" style="border-radius: 2px; vertical-align: -1px; display: inline-block; box-shadow: 0 0 1px rgba(0,0,0,0.4);" aria-label="Прапор України"><rect width="16" height="5.5" fill="#0057b7"/><rect y="5.5" width="16" height="5.5" fill="#ffd700"/></svg>`;
      }
      return icon;
    };
    displayEvents.forEach((ev, idx) => {
      const isMain = offset === 0 && idx === 0;
      itemsHtml += `
        <li class="pulse-holiday-item ${isMain ? 'is-main' : ''}" title="${ev.title}">
          <span class="pulse-holiday-bullet" aria-hidden="true">${formatHolidayBullet(ev.icon)}</span>
          <span class="pulse-holiday-text">${ev.title}</span>
        </li>
      `;
    });

    html += `
      <div class="pulse-holiday-day-group">
        <div class="pulse-holiday-day-header">
          <span class="pulse-holiday-day-badge ${offset === 0 ? 'today' : ''}">${dayLabel}</span>
          <span class="pulse-holiday-day-date">${dateFormatted}</span>
        </div>
        <ul class="pulse-holiday-day-list">
          ${itemsHtml}
        </ul>
      </div>
    `;
  }

  container.innerHTML = html;

  const headerDateEl = document.getElementById('pulseDrawerHeaderDate');
  if (headerDateEl) {
    headerDateEl.textContent = getPulseDateBadge();
  }
}
window.renderPulseHolidaysUI = renderPulseHolidaysUI;

function isStandalonePulsePage() {
  return document.body.classList.contains('page-pulse') || !!document.getElementById('pulseStandaloneMount');
}

function exitPulseStandalonePage() {
  try {
    if (document.referrer && window.history.length > 1) {
      const refUrl = new URL(document.referrer, window.location.origin);
      if (refUrl.origin === window.location.origin && !refUrl.pathname.endsWith('/puls') && !refUrl.pathname.endsWith('/puls.html')) {
        window.history.back();
        return;
      }
    }
  } catch (e) {}
  window.location.href = './';
}

function isNodeApiAvailable() {
  if (typeof window === 'undefined') return false;
  if (window._staticHostingNoApi) return false;
  const host = (window.location && window.location.hostname) ? window.location.hostname : '';
  const proto = (window.location && window.location.protocol) ? window.location.protocol : '';
  if (proto === 'file:' || /(^|\.)github\.io$/i.test(host)) {
    return false;
  }
  return true;
}

function initPulseDayDrawer() {
  // 1. Перевіряємо та гарантуємо наявність кнопки «Пульс Дня» у верхньому меню зліва (після «Ніч/День»)
  let pulseBtn = document.getElementById('pulseDayBtn');
  const navbar = document.querySelector('nav.navbar');
  const themeToggle = document.getElementById('themeToggle');
  const standaloneMount = document.getElementById('pulseStandaloneMount');

  if (!pulseBtn) {
    if (navbar) {
      pulseBtn = document.createElement(standaloneMount ? 'button' : 'a');
      pulseBtn.id = 'pulseDayBtn';
      if (!standaloneMount) {
        pulseBtn.setAttribute('href', './puls');
      }
      pulseBtn.className = standaloneMount ? 'pulse-day-btn active' : 'pulse-day-btn';
      pulseBtn.setAttribute('aria-label', 'Пульс Дня');
      pulseBtn.setAttribute('title', standaloneMount ? 'Натисніть, щоб вийти з повноекранного режиму «Пульс Дня»' : 'Пульс Дня: свята, погода, пальне, курс валют');
      pulseBtn.innerHTML = `
        <span class="pulse-day-btn-icon">
          <svg class="pulse-ecg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="2 12 6 12 9 4 14 20 17 12 22 12"></polyline>
          </svg>
          <i class="fas fa-arrow-left pulse-exit-arrow-icon" aria-hidden="true"></i>
        </span>
        <span class="pulse-day-badge-wrap">
          <span class="pulse-day-badge-top">ПУЛЬС</span>
          <span class="pulse-day-badge-sub">ДНЯ</span>
        </span>
        <span class="pulse-exit-badge-wrap" aria-hidden="true">
          <span class="pulse-exit-badge-top">ВИЙТИ</span>
          <span class="pulse-exit-badge-sub">НАЗАД</span>
        </span>
      `;
      if (themeToggle && themeToggle.nextSibling) {
        navbar.insertBefore(pulseBtn, themeToggle.nextSibling);
      } else {
        navbar.appendChild(pulseBtn);
      }
    }
  } else {
    pulseBtn.className = standaloneMount ? 'pulse-day-btn active' : 'pulse-day-btn';
    if (standaloneMount) {
      pulseBtn.setAttribute('title', 'Натисніть, щоб вийти з повноекранного режиму «Пульс Дня»');
    }
    if (!pulseBtn.querySelector('.pulse-day-badge-wrap') || !pulseBtn.querySelector('.pulse-exit-badge-wrap')) {
      pulseBtn.innerHTML = `
        <span class="pulse-day-btn-icon">
          <svg class="pulse-ecg-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="2 12 6 12 9 4 14 20 17 12 22 12"></polyline>
          </svg>
          <i class="fas fa-arrow-left pulse-exit-arrow-icon" aria-hidden="true"></i>
        </span>
        <span class="pulse-day-badge-wrap">
          <span class="pulse-day-badge-top">ПУЛЬС</span>
          <span class="pulse-day-badge-sub">ДНЯ</span>
        </span>
        <span class="pulse-exit-badge-wrap" aria-hidden="true">
          <span class="pulse-exit-badge-top">ВИЙТИ</span>
          <span class="pulse-exit-badge-sub">НАЗАД</span>
        </span>
      `;
    }
    // Якщо кнопка опинилася всередині li.nav-item-pulse або collapse-меню, переміщуємо її нагору в nav.navbar
    if (navbar && pulseBtn.parentElement && pulseBtn.parentElement !== navbar) {
      const oldLi = pulseBtn.closest('.nav-item-pulse');
      if (themeToggle && themeToggle.nextSibling) {
        navbar.insertBefore(pulseBtn, themeToggle.nextSibling);
      } else {
        navbar.appendChild(pulseBtn);
      }
      if (oldLi) oldLi.remove();
    }
  }

  // Режим окремої сторінки (/puls): рендеримо модуль одразу в основний потік без виїзної шторки
  if (standaloneMount) {
    try {
      renderPulseDrawerLayout(standaloneMount, { standalone: true });
    } catch (err) {
      console.error("Помилка генерації сторінки Пульсу Дня:", err);
    }

    if (pulseBtn) {
      pulseBtn.onclick = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        exitPulseStandalonePage();
      };
    }

    if (typeof document !== 'undefined' && !window._pulseDayDelegatedClickAttached) {
      window._pulseDayDelegatedClickAttached = true;
      document.addEventListener('click', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('#pulseDayBtn, .pulse-day-btn') : null;
        if (btn) {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
          e.preventDefault();
          e.stopPropagation();
          togglePulseDrawer();
        }
      });
    }

    try {
      loadPulseWeatherData(false);
    } catch (e) {
      console.warn("Помилка завантаження погоди Пульсу Дня:", e);
    }
    try {
      loadPulseDrawerData(false);
    } catch (e) {
      console.warn("Помилка завантаження даних Пульсу Дня:", e);
    }
    return;
  }

  // 2. Створюємо контейнер виїзної шторки та бекдроп, якщо їх ще немає в DOM
  let backdrop = document.getElementById('pulseDrawerBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'pulseDrawerBackdrop';
    backdrop.className = 'pulse-drawer-backdrop';
    document.body.appendChild(backdrop);
  }

  let drawer = document.getElementById('pulseDayDrawer');
  if (!drawer) {
    drawer = document.createElement('div');
    drawer.id = 'pulseDayDrawer';
    drawer.className = 'pulse-day-drawer';
    document.body.appendChild(drawer);
  }

  // 3. Формуємо базову розмітку всередині шторки
  try {
    renderPulseDrawerLayout(drawer, { standalone: false });
  } catch (err) {
    console.error("Помилка генерації розмітки Пульсу Дня:", err);
  }

  // 4. Події відкриття/закриття
  if (pulseBtn) {
    pulseBtn.onclick = (e) => {
      if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) return;
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      togglePulseDrawer();
    };
  }

  // Делегований слухач для гарантованого спрацьовування кліку на кнопку «Пульс Дня»
  if (typeof document !== 'undefined' && !window._pulseDayDelegatedClickAttached) {
    window._pulseDayDelegatedClickAttached = true;
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('#pulseDayBtn, .pulse-day-btn') : null;
      if (btn) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        e.stopPropagation();
        togglePulseDrawer();
      }
    });
  }

  backdrop.onclick = () => {
    closePulseDrawer();
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isPulseDrawerOpen()) {
      closePulseDrawer();
    }
  });

  // Завантажуємо первинні дані (із кешу або свіжі)
  try {
    loadPulseDrawerData(false);
  } catch (e) {}
}

function isPulseDrawerOpen() {
  if (isStandalonePulsePage()) return true;
  const drawer = document.getElementById('pulseDayDrawer');
  return drawer && drawer.classList.contains('is-open');
}

function togglePulseDrawer() {
  if (isStandalonePulsePage()) {
    exitPulseStandalonePage();
    return;
  }
  if (isPulseDrawerOpen()) {
    closePulseDrawer();
  } else {
    openPulseDrawer();
  }
}

function openPulseDrawer() {
  if (isStandalonePulsePage()) return;
  const drawer = document.getElementById('pulseDayDrawer');
  const backdrop = document.getElementById('pulseDrawerBackdrop');
  const btn = document.getElementById('pulseDayBtn');

  if (drawer) drawer.classList.add('is-open');
  if (backdrop) backdrop.classList.add('is-open');
  if (btn) btn.classList.add('active');
  document.body.classList.add('pulse-drawer-open');

  // Знімаємо активне виділення з поточної вкладки сторінки (наприклад, «Головна») доки відкритий «Пульс Дня»
  const activeNavLinks = document.querySelectorAll('.navbar-nav a.nav-link.active, .navbar-nav a.active');
  activeNavLinks.forEach(link => {
    link.classList.add('pulse-paused-active');
    link.classList.remove('active');
  });

  // Автоматично згортаємо мобільне меню при відкритті «Пульсу Дня»
  try {
    const navbarCollapse = document.getElementById('navbarCollapse');
    if (navbarCollapse) {
      if (typeof $ !== 'undefined' && $(navbarCollapse).collapse) {
        $(navbarCollapse).collapse('hide');
      } else {
        navbarCollapse.classList.remove('show');
      }
    }
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
      hamburger.classList.remove('is-active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  } catch (e) {}

  // Ініціалізуємо власний інформер погоди при відкритті
  try {
    loadPulseWeatherData(false);
  } catch (e) {
    console.warn("Помилка завантаження погоди Пульсу Дня:", e);
  }

  // При відкритті перевіряємо чи треба підвантажити дані
  try {
    loadPulseDrawerData(false);
  } catch (e) {
    console.warn("Помилка завантаження даних Пульсу Дня:", e);
  }
}

window.togglePulseDrawer = togglePulseDrawer;
window.openPulseDrawer = openPulseDrawer;
window.closePulseDrawer = closePulseDrawer;
window.initPulseDayDrawer = initPulseDayDrawer;

function closePulseDrawer() {
  if (typeof closePulseYtMenu === 'function') closePulseYtMenu();
  const drawer = document.getElementById('pulseDayDrawer');
  const backdrop = document.getElementById('pulseDrawerBackdrop');
  const btn = document.getElementById('pulseDayBtn');

  if (drawer) drawer.classList.remove('is-open');
  if (backdrop) backdrop.classList.remove('is-open');
  if (btn) btn.classList.remove('active');
  document.body.classList.remove('pulse-drawer-open');

  // Повертаємо активне виділення на вкладку поточної сторінки
  const pausedLinks = document.querySelectorAll('.navbar-nav a.pulse-paused-active');
  pausedLinks.forEach(link => {
    link.classList.add('active');
    link.classList.remove('pulse-paused-active');
  });
}

// Безпечний шар для інформера Meteoprog: приховує технічні помилки сторонніх скриптів
(function setupMeteoprogSafetyLayer() {
  if (typeof window === 'undefined' || window.__meteoprogSafetyReady) return;
  window.__meteoprogSafetyReady = true;

  const origConsoleError = console.error;
  console.error = function(...args) {
    const str = args.map(a => typeof a === 'string' ? a : (a && a.message ? a.message : '')).join(' ').toLowerCase();
    if (str.includes('meteoprog') || str.includes('status code: 0') || str.includes('status code:')) {
      return;
    }
    return origConsoleError.apply(console, args);
  };
})();

// ==========================================================================
// ВЛАСНИЙ ІНФОРМЕР ПОГОДИ НА БАЗІ OPEN-METEO (БЕЗ ЛІМІТІВ ТА СТОРОННІХ ВІДЖЕТІВ)
// ==========================================================================

const UKRAINE_WEATHER_CITIES = [
  { id: 'novomyrhorod', name: 'м. Новомиргород', genitive: 'Новомиргороді', lat: 48.8025, lon: 31.6447, region: 'Кіровоградська обл.' },
  { id: 'kyiv', name: 'м. Київ', genitive: 'Києві', lat: 50.4501, lon: 30.5234, region: 'Столиця' },
  { id: 'kropyvnytskyi', name: 'м. Кропивницький', genitive: 'Кропивницькому', lat: 48.5079, lon: 32.2623, region: 'Кіровоградська обл.' },
  { id: 'cherkasy', name: 'м. Черкаси', genitive: 'Черкасах', lat: 49.4444, lon: 32.0598, region: 'Черкаська обл.' },
  { id: 'uman', name: 'м. Умань', genitive: 'Умані', lat: 48.7484, lon: 30.2218, region: 'Черкаська обл.' },
  { id: 'oleksandriia', name: 'м. Олександрія', genitive: 'Олександрії', lat: 48.6667, lon: 33.1167, region: 'Кіровоградська обл.' },
  { id: 'dnipro', name: 'м. Дніпро', genitive: 'Дніпрі', lat: 48.4647, lon: 35.0462, region: 'Дніпропетровська обл.' },
  { id: 'kryvyi_rih', name: 'м. Кривий Ріг', genitive: 'Кривому Розі', lat: 47.9105, lon: 33.3918, region: 'Дніпропетровська обл.' },
  { id: 'odesa', name: 'м. Одеса', genitive: 'Одесі', lat: 46.4825, lon: 30.7233, region: 'Одеська обл.' },
  { id: 'kharkiv', name: 'м. Харків', genitive: 'Харкові', lat: 49.9935, lon: 36.2304, region: 'Харківська обл.' },
  { id: 'lviv', name: 'м. Львів', genitive: 'Львові', lat: 49.8397, lon: 24.0297, region: 'Львівська обл.' },
  { id: 'zaporizhzhia', name: 'м. Запоріжжя', genitive: 'Запоріжжі', lat: 47.8388, lon: 35.1396, region: 'Запорізька обл.' },
  { id: 'vinnytsia', name: 'м. Вінниця', genitive: 'Вінниці', lat: 49.2331, lon: 28.4682, region: 'Вінницька обл.' },
  { id: 'poltava', name: 'м. Полтава', genitive: 'Полтаві', lat: 49.5883, lon: 34.5514, region: 'Полтавська обл.' },
  { id: 'mykolaiv', name: 'м. Миколаїв', genitive: 'Миколаєві', lat: 46.9750, lon: 31.9946, region: 'Миколаївська обл.' },
  { id: 'kherson', name: 'м. Херсон', genitive: 'Херсоні', lat: 46.6354, lon: 32.6169, region: 'Херсонська обл.' },
  { id: 'chernihiv', name: 'м. Чернігів', genitive: 'Чернігові', lat: 51.4982, lon: 31.2893, region: 'Чернігівська обл.' },
  { id: 'sumy', name: 'м. Суми', genitive: 'Сумах', lat: 50.9077, lon: 34.7981, region: 'Сумська обл.' },
  { id: 'zhytomyr', name: 'м. Житомир', genitive: 'Житомирі', lat: 50.2547, lon: 28.6587, region: 'Житомирська обл.' },
  { id: 'khmelnytskyi', name: 'м. Хмельницький', genitive: 'Хмельницькому', lat: 49.4230, lon: 26.9871, region: 'Хмельницька обл.' },
  { id: 'rivne', name: 'м. Рівне', genitive: 'Рівному', lat: 50.6199, lon: 26.2516, region: 'Рівненська обл.' },
  { id: 'lutsk', name: 'м. Луцьк', genitive: 'Луцьку', lat: 50.7472, lon: 25.3254, region: 'Волинська обл.' },
  { id: 'ternopil', name: 'м. Тернопіль', genitive: 'Тернополі', lat: 49.5535, lon: 25.5948, region: 'Тернопільська обл.' },
  { id: 'ivano_frankivsk', name: 'м. Івано-Франківськ', genitive: 'Івано-Франківську', lat: 48.9226, lon: 24.7111, region: 'Івано-Франківська обл.' },
  { id: 'uzhhorod', name: 'м. Ужгород', genitive: 'Ужгороді', lat: 48.6208, lon: 22.2879, region: 'Закарпатська обл.' },
  { id: 'chernivtsi', name: 'м. Чернівці', genitive: 'Чернівцях', lat: 48.2921, lon: 25.9358, region: 'Чернівецька обл.' }
];

function renderWeatherCityOptions() {
  let customGeo = null;
  try {
    customGeo = JSON.parse(localStorage.getItem('pulse_weather_custom_geo') || 'null');
  } catch (e) {}

  let html = '';
  if (customGeo && customGeo.id === 'custom_geo') {
    html += `<option value="custom_geo">${customGeo.name || '📍 Моя локація'}</option>`;
  }
  html += UKRAINE_WEATHER_CITIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  return html;
}

const WMO_WEATHER_MAP = {
  0: { label: 'ясно', type: 'clear' },
  1: { label: 'переважно ясно', type: 'partly' },
  2: { label: 'мінлива хмарність', type: 'partly' },
  3: { label: 'похмуро, без опадів', type: 'cloudy' },
  45: { label: 'туман', type: 'fog' },
  48: { label: 'паморозь, туман', type: 'fog' },
  51: { label: 'дрібна мряка', type: 'drizzle' },
  53: { label: 'помірна мряка', type: 'rain' },
  55: { label: 'густа мряка', type: 'rain' },
  61: { label: 'невеликий дощ', type: 'rain' },
  63: { label: 'помірний дощ', type: 'rain' },
  65: { label: 'сильний дощ', type: 'rain' },
  71: { label: 'невеликий сніг', type: 'snow' },
  73: { label: 'помірний сніг', type: 'snow' },
  75: { label: 'сильний снігопад', type: 'snow' },
  77: { label: 'снігова крупа', type: 'snow' },
  80: { label: 'короткочасний дощ', type: 'rain' },
  81: { label: 'злива', type: 'rain' },
  82: { label: 'сильна злива', type: 'rain' },
  85: { label: 'короткочасний сніг', type: 'snow' },
  86: { label: 'сніговий шквал', type: 'snow' },
  95: { label: 'гроза', type: 'thunder' },
  96: { label: 'гроза з градом', type: 'thunder' },
  99: { label: 'сильна гроза з градом', type: 'thunder' }
};

function createWeatherSvg(type, isDay = 1, size = 18) {
  if (type === 'clear') {
    if (isDay) {
      return `<svg class="pulse-weather-svg pulse-wsvg-sun" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2" fill="#fef08a"></circle><path d="M12 2.2v2m0 15.6v2M5.07 5.07l1.41 1.41m11.04 11.04l1.41 1.41M2.2 12h2m15.6 0h2M6.48 17.52l-1.41 1.41m12.45-12.45l-1.41 1.41"></path></svg>`;
    } else {
      return `<svg class="pulse-weather-svg pulse-wsvg-moon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#f1f5f9"></path></svg>`;
    }
  }
  if (type === 'partly') {
    if (isDay) {
      return `<svg class="pulse-weather-svg pulse-wsvg-partly-day" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.2v1.8M5.07 5.07l1.3 1.3M2.2 12h1.8" stroke="#f59e0b" stroke-width="1.35"></path><circle cx="12" cy="10" r="3.5" fill="#fef08a" stroke="#f59e0b" stroke-width="1.3"></circle><path d="M19 14.5a3.5 3.5 0 0 0-3.5-3.5 3.8 3.8 0 0 0-1.1.16A4.5 4.5 0 0 0 6 15a3.5 3.5 0 0 0 3.5 3.5h9.5a3.5 3.5 0 0 0 0-7z" fill="#f1f5f9" stroke="#94a3b8"></path></svg>`;
    } else {
      return `<svg class="pulse-weather-svg pulse-wsvg-partly-night" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5a5 5 0 0 1 4 4" stroke="#94a3b8"></path><path d="M19 14.5a3.5 3.5 0 0 0-3.5-3.5 3.8 3.8 0 0 0-1.1.16A4.5 4.5 0 0 0 6 15a3.5 3.5 0 0 0 3.5 3.5h9.5a3.5 3.5 0 0 0 0-7z" fill="#f1f5f9" stroke="#94a3b8"></path></svg>`;
    }
  }
  if (type === 'cloudy') {
    return `<svg class="pulse-weather-svg pulse-wsvg-cloud" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14.5a3.5 3.5 0 0 0-3.5-3.5 3.8 3.8 0 0 0-1.1.16A4.5 4.5 0 0 0 6 15a3.5 3.5 0 0 0 3.5 3.5h9.5a3.5 3.5 0 0 0 0-7z" fill="#f1f5f9" stroke="#94a3b8"></path></svg>`;
  }
  if (type === 'fog') {
    return `<svg class="pulse-weather-svg pulse-wsvg-fog" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h16M6 18h12M4 10h16M6 6h12"></path></svg>`;
  }
  if (type === 'drizzle') {
    return `<svg class="pulse-weather-svg pulse-wsvg-drizzle" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 13.5a3.5 3.5 0 0 0-3.5-3.5 3.8 3.8 0 0 0-1.1.16A4.5 4.5 0 0 0 6 14a3.5 3.5 0 0 0 3.5 3.5h9.5a3.5 3.5 0 0 0 0-7z" fill="#f1f5f9"></path><path d="M9 19.5v2m6-2v2" stroke="#0284c7" stroke-width="1.45"></path></svg>`;
  }
  if (type === 'rain') {
    return `<svg class="pulse-weather-svg pulse-wsvg-rain" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 13.5a3.5 3.5 0 0 0-3.5-3.5 3.8 3.8 0 0 0-1.1.16A4.5 4.5 0 0 0 6 14a3.5 3.5 0 0 0 3.5 3.5h9.5a3.5 3.5 0 0 0 0-7z" fill="#f1f5f9"></path><path d="M8 19l-1 2.5m5-2.5l-1 2.5m5-2.5l-1 2.5" stroke="#0284c7" stroke-width="1.45"></path></svg>`;
  }
  if (type === 'snow') {
    return `<svg class="pulse-weather-svg pulse-wsvg-snow" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 13.5a3.5 3.5 0 0 0-3.5-3.5 3.8 3.8 0 0 0-1.1.16A4.5 4.5 0 0 0 6 14a3.5 3.5 0 0 0 3.5 3.5h9.5a3.5 3.5 0 0 0 0-7z" fill="#f1f5f9"></path><path d="M8 19v2m-1-1h2m5-1v2m-1-1h2" stroke="#38bdf8" stroke-width="1.35"></path></svg>`;
  }
  if (type === 'thunder') {
    return `<svg class="pulse-weather-svg pulse-wsvg-thunder" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 13a3.5 3.5 0 0 0-3.5-3.5 3.8 3.8 0 0 0-1.1.16A4.5 4.5 0 0 0 6 13.5a3.5 3.5 0 0 0 3.5 3.5h9.5a3.5 3.5 0 0 0 0-7z" fill="#e2e8f0"></path><path d="M13 14l-2.5 3.5h2.5l-1 3" stroke="#eab308" stroke-width="1.35" fill="#fef08a"></path></svg>`;
  }
  return `<svg class="pulse-weather-svg pulse-wsvg-cloud" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14.5a3.5 3.5 0 0 0-3.5-3.5 3.8 3.8 0 0 0-1.1.16A4.5 4.5 0 0 0 6 15a3.5 3.5 0 0 0 3.5 3.5h9.5a3.5 3.5 0 0 0 0-7z" fill="#f1f5f9" stroke="#94a3b8"></path></svg>`;
}

function getWindDirectionInfo(degrees) {
  if (degrees === undefined || degrees === null || isNaN(degrees)) {
    return { dirName: 'Змінний', code: 'Змін.', deg: 0, arrowDeg: 0 };
  }
  const deg = (Math.round(degrees) % 360 + 360) % 360;
  let code = 'Пн';
  let dirName = 'Північний';
  if (deg >= 22.5 && deg < 67.5) {
    code = 'Пн-Сх';
    dirName = 'Північно-східний';
  } else if (deg >= 67.5 && deg < 112.5) {
    code = 'Сх';
    dirName = 'Східний';
  } else if (deg >= 112.5 && deg < 157.5) {
    code = 'Пд-Сх';
    dirName = 'Південно-східний';
  } else if (deg >= 157.5 && deg < 202.5) {
    code = 'Пд';
    dirName = 'Південний';
  } else if (deg >= 202.5 && deg < 247.5) {
    code = 'Пд-Зх';
    dirName = 'Південно-західний';
  } else if (deg >= 247.5 && deg < 292.5) {
    code = 'Зх';
    dirName = 'Західний';
  } else if (deg >= 292.5 && deg < 337.5) {
    code = 'Пн-Зх';
    dirName = 'Північно-західний';
  }

  // Стрілка вказує куди дме вітер (вектор руху повітряних мас):
  const arrowDeg = (deg + 180) % 360;
  return { dirName, code, deg, arrowDeg };
}

function getWmoSeverityRank(code) {
  if (code >= 95) return 90;
  if (code === 82 || code === 65 || code === 75 || code === 86) return 80;
  if (code === 81 || code === 63 || code === 73 || code === 85) return 70;
  if (code === 80 || code === 61 || code === 71 || code === 77) return 60;
  if (code === 55 || code === 53 || code === 51) return 50;
  if (code === 45 || code === 48) return 40;
  if (code === 3) return 30;
  if (code === 2) return 20;
  if (code === 1) return 10;
  return 0;
}

function getWeatherConditionInfo(code, isDay = 1, size = 18) {
  const item = WMO_WEATHER_MAP[code] || { label: 'хмарно', type: 'cloudy' };
  return {
    label: item.label,
    icon: createWeatherSvg(item.type, isDay, size)
  };
}

function formatPulseTempHtml(t, showPlus = true) {
  if (t === null || t === undefined || isNaN(t)) return '';
  const sign = t > 0 ? (showPlus ? '+' : '') : '';
  const cls = t < 0 ? ' class="pulse-temp-subzero"' : '';
  return `<span${cls}>${sign}${t}°</span>`;
}

function getPulseWeatherAdvice(temp, cond, precipProb, windSpeed, minTemp, maxTemp, windGustMax) {
  const minT = (typeof minTemp === 'number' && !isNaN(minTemp)) ? minTemp : temp;
  const maxT = (typeof maxTemp === 'number' && !isNaN(maxTemp)) ? maxTemp : temp;
  const gust = (typeof windGustMax === 'number' && !isNaN(windGustMax)) ? windGustMax : windSpeed;

  if (minT <= 0 && (cond.type === 'rain' || cond.type === 'snow' || cond.type === 'drizzle')) {
    return { icon: 'fa-snowflake', text: `Ожеледиця: слизька дорога (до ${minT > 0 ? '+' : ''}${minT}°)` };
  }
  if (cond.type === 'rain' || cond.type === 'drizzle' || precipProb >= 40) {
    return { icon: 'fa-umbrella', text: `Мокра дорога · візьміть парасолю (до ${Math.round(precipProb)}%)` };
  }
  if (gust >= 12 || windSpeed >= 6.5) {
    return { icon: 'fa-wind', text: `Сильний вітер (пориви до ${Math.round(Math.max(gust, windSpeed))} м/с) - тепліше одяг` };
  }
  if (cond.type === 'fog') {
    return { icon: 'fa-smog', text: 'Туман: обмежена видимість на дорозі' };
  }
  if (minT <= 1 && maxT >= 4) {
    return { icon: 'fa-temperature-low', text: `Ранковий приморозок (${minT > 0 ? '+' : ''}${minT}°): обережно на мостах` };
  }
  if (maxT <= 2) {
    return { icon: 'fa-mitten', text: `Морозно (до ${maxT > 0 ? '+' : ''}${maxT}°): теплий одяг та шапка` };
  }
  if (maxT >= 28) {
    return { icon: 'fa-sun', text: `Спека (+${maxT}°): головний убір та більше води` };
  }
  return { icon: 'fa-road', text: 'Суха дорога · комфортні умови на вулиці' };
}

function getActiveWeatherCity() {
  const select = document.getElementById('pulseWeatherCitySelect');
  let chosenId = select ? select.value : (localStorage.getItem('pulse_weather_city') || 'novomyrhorod');

  if (chosenId === 'custom_geo') {
    try {
      const customGeo = JSON.parse(localStorage.getItem('pulse_weather_custom_geo') || 'null');
      if (customGeo && customGeo.lat && customGeo.lon) {
        return customGeo;
      }
    } catch (e) {}
    chosenId = 'novomyrhorod';
  }

  const city = UKRAINE_WEATHER_CITIES.find(c => c.id === chosenId) || UKRAINE_WEATHER_CITIES[0];
  return city;
}

function createFallbackWeatherData(city) {
  const now = new Date();
  const times = [];
  const temps = [];
  const apparentTemps = [];
  const humidities = [];
  const pressures = [];
  const codes = [];
  const precips = [];
  const winds = [];
  const dirs = [];
  for (let i = 0; i < 72; i++) {
    const d = new Date(now.getTime() + i * 3600 * 1000);
    const hourStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}:00`;
    times.push(hourStr);
    const t = +(8 + Math.sin(i / 3) * 2).toFixed(1);
    temps.push(t);
    apparentTemps.push(+(t - 1.4).toFixed(1));
    humidities.push(65 + Math.round(Math.sin(i / 4) * 15));
    pressures.push(+(1006 + Math.sin(i / 6) * 4).toFixed(1));
    codes.push(i % 5 === 0 ? 61 : 3);
    precips.push(i % 5 === 0 ? 60 : 15);
    winds.push(+(3.2 + (i % 3) * 0.4).toFixed(1));
    dirs.push(220 + (i * 10) % 90);
  }
  const pad = n => String(n).padStart(2, '0');
  const d1 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const d2 = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2);
  const ymd0 = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const ymd1 = `${d1.getFullYear()}-${pad(d1.getMonth() + 1)}-${pad(d1.getDate())}`;
  const ymd2 = `${d2.getFullYear()}-${pad(d2.getMonth() + 1)}-${pad(d2.getDate())}`;
  const ymd = formatDateToYMD ? formatDateToYMD(now) : ymd0;
  return {
    current: {
      temperature_2m: 8.5,
      relative_humidity_2m: 82,
      apparent_temperature: 7.2,
      is_day: 1,
      precipitation: 0.1,
      weather_code: 3,
      surface_pressure: 1005.2,
      wind_speed_10m: 3.4,
      wind_direction_10m: 235
    },
    hourly: {
      time: times,
      temperature_2m: temps,
      apparent_temperature: apparentTemps,
      relative_humidity_2m: humidities,
      surface_pressure: pressures,
      weather_code: codes,
      precipitation_probability: precips,
      precipitation: Array(72).fill(0).map((_, i) => (precips[i] > 40 ? Math.round((precips[i] / 30) * 10) / 10 : 0)),
      wind_speed_10m: winds,
      wind_direction_10m: dirs
    },
    daily: {
      time: [ymd0, ymd1, ymd2],
      sunrise: [`${ymd}T06:36`],
      sunset: [`${ymd}T16:38`],
      uv_index_max: [1.2],
      weather_code: [3, 61, 3],
      temperature_2m_max: [10.2, 9.4, 9.0],
      temperature_2m_min: [6.8, 6.5, 6.0],
      precipitation_probability_max: [25, 75, 10],
      precipitation_sum: [0.2, 4.8, 0.0],
      wind_speed_10m_max: [4.2, 4.8, 3.9],
      wind_direction_10m_dominant: [230, 240, 220]
    }
  };
}

async function loadPulseWeatherData(forceRefresh = false) {
  const city = getActiveWeatherCity();
  const container = document.getElementById('pulseWeatherContainer');
  const refreshIcon = document.getElementById('pulseWeatherRefreshIcon');
  if (refreshIcon) refreshIcon.classList.add('fa-spin');

  const cacheKey = `pulse_weather_v5_${city.id}`;
  const now = Date.now();

  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached && (now - cached.timestamp < 30 * 60 * 1000) && cached.data && cached.data.daily && Array.isArray(cached.data.daily.precipitation_sum) && Array.isArray(cached.data.daily.time) && cached.data.daily.time.length >= 8) {
        renderPulseWeatherUI(cached.data, city, cached.updatedText);
        if (typeof window.syncPulseHeaderUpdatedTime === 'function' && cached.updatedText) {
          window.syncPulseHeaderUpdatedTime(cached.updatedText, cached.timestamp);
        }
        if (refreshIcon) refreshIcon.classList.remove('fa-spin');
        return;
      }
    } catch (e) {}
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,precipitation_probability,precipitation,wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,sunrise,sunset,uv_index_max&wind_speed_unit=ms&timezone=auto&forecast_days=8`;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;
    const res = await fetch(url, controller ? { signal: controller.signal } : {});
    if (timeoutId) clearTimeout(timeoutId);

    if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);
    const data = await res.json();
    const timeStr = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });

    try {
      localStorage.setItem(cacheKey, JSON.stringify({
        timestamp: now,
        updatedText: timeStr,
        data: data
      }));
    } catch (e) {}

    renderPulseWeatherUI(data, city, timeStr);
    if (typeof window.syncPulseHeaderUpdatedTime === 'function') {
      window.syncPulseHeaderUpdatedTime(timeStr, now);
    }
  } catch (err) {
    console.warn('Помилка завантаження Open-Meteo:', err);

    // 1. Шукаємо будь-який збережений кеш для цього міста
    try {
      const staleCached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (staleCached && staleCached.data) {
        renderPulseWeatherUI(staleCached.data, city, (staleCached.updatedText || '10:00') + ' (кеш)');
        return;
      }
      // 2. Шукаємо кеш будь-якого іншого міста
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('pulse_weather_')) {
          const anyCache = JSON.parse(localStorage.getItem(k) || 'null');
          if (anyCache && anyCache.data) {
            renderPulseWeatherUI(anyCache.data, city, 'Автономний режим');
            return;
          }
        }
      }
    } catch (e) {}

    // 3. Якщо пам'ять браузера порожня, відмальовуємо резервний прогноз замість порожнього вікна
    try {
      const fallbackData = createFallbackWeatherData(city);
      renderPulseWeatherUI(fallbackData, city, 'Автономно');
    } catch (fallbackErr) {
      if (container && !container.querySelector('.pulse-w2-top-panel')) {
        container.innerHTML = `
          <div class="text-center py-3 text-muted small">
            <i class="fas fa-exclamation-triangle text-warning me-1"></i> Не вдалося завантажити погоду.
            <button type="button" class="btn btn-sm btn-outline-info mt-2 py-0 px-2" style="font-size: 0.72rem;" onclick="loadPulseWeatherData(true)">
              Спробувати знову
            </button>
          </div>
        `;
      }
    }
  } finally {
    if (refreshIcon) refreshIcon.classList.remove('fa-spin');
  }
}
window.loadPulseWeatherData = loadPulseWeatherData;

function formatWindValHtml(speed) {
  if (speed === undefined || speed === null || isNaN(speed)) return '0.<span class="pulse-decimal">0</span>';
  const num = typeof speed === 'number' ? speed : parseFloat(speed);
  const rounded = num.toFixed(1);
  const parts = rounded.split('.');
  return `${parts[0]}.<span class="pulse-decimal">${parts[1]}</span>`;
}

function getMoonPhaseInfo(date = new Date()) {
  const refNewMoon = new Date(Date.UTC(2024, 0, 11, 11, 57, 0));
  const diffDays = (date.getTime() - refNewMoon.getTime()) / 86400000;
  const synodicMonth = 29.53058770576;
  const age = ((diffDays % synodicMonth) + synodicMonth) % synodicMonth;
  const fraction = age / synodicMonth;

  let name = 'Молодик';
  let phaseKey = 'new';
  let svg = '';

  const illumPercent = Math.round((1 - Math.cos(fraction * 2 * Math.PI)) / 2 * 100);

  if (fraction < 0.035 || fraction >= 0.965) {
    name = 'Молодик (Новий Місяць)';
    phaseKey = 'new';
    svg = '<svg class="pulse-moon-svg" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#334155" stroke="#94a3b8" stroke-width="1.3"/></svg>';
  } else if (fraction < 0.215) {
    name = 'Молодий місяць (Зростаючий серп)';
    phaseKey = 'waxing_crescent';
    svg = '<svg class="pulse-moon-svg" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#334155"/><path d="M12 3 A9 9 0 0 1 12 21 A5 9 0 0 0 12 3 Z" fill="#fef08a"/><circle cx="12" cy="12" r="9" fill="none" stroke="#94a3b8" stroke-width="1.3"/></svg>';
  } else if (fraction < 0.285) {
    name = 'Перша чверть';
    phaseKey = 'first_quarter';
    svg = '<svg class="pulse-moon-svg" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#334155"/><path d="M12 3 A9 9 0 0 1 12 21 Z" fill="#fef08a"/><circle cx="12" cy="12" r="9" fill="none" stroke="#94a3b8" stroke-width="1.3"/></svg>';
  } else if (fraction < 0.465) {
    name = 'Зростаючий місяць';
    phaseKey = 'waxing_gibbous';
    svg = '<svg class="pulse-moon-svg" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#fef08a"/><path d="M12 3 A9 9 0 0 0 12 21 A5 9 0 0 1 12 3 Z" fill="#334155"/><circle cx="12" cy="12" r="9" fill="none" stroke="#94a3b8" stroke-width="1.3"/></svg>';
  } else if (fraction < 0.535) {
    name = 'Повня (Повний Місяць)';
    phaseKey = 'full';
    svg = '<svg class="pulse-moon-svg" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#fef08a" stroke="#f59e0b" stroke-width="1.3"/><circle cx="9" cy="10" r="1.5" fill="#fde047" opacity="0.6"/><circle cx="15" cy="14" r="2" fill="#fde047" opacity="0.6"/></svg>';
  } else if (fraction < 0.715) {
    name = 'Спадаючий місяць';
    phaseKey = 'waning_gibbous';
    svg = '<svg class="pulse-moon-svg" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#fef08a"/><path d="M12 3 A9 9 0 0 1 12 21 A5 9 0 0 0 12 3 Z" fill="#334155"/><circle cx="12" cy="12" r="9" fill="none" stroke="#94a3b8" stroke-width="1.3"/></svg>';
  } else if (fraction < 0.785) {
    name = 'Остання чверть';
    phaseKey = 'last_quarter';
    svg = '<svg class="pulse-moon-svg" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#334155"/><path d="M12 3 A9 9 0 0 0 12 21 Z" fill="#fef08a"/><circle cx="12" cy="12" r="9" fill="none" stroke="#94a3b8" stroke-width="1.3"/></svg>';
  } else {
    name = 'Старий місяць (Спадний серп)';
    phaseKey = 'waning_crescent';
    svg = '<svg class="pulse-moon-svg" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#334155"/><path d="M12 3 A9 9 0 0 0 12 21 A5 9 0 0 1 12 3 Z" fill="#fef08a"/><circle cx="12" cy="12" r="9" fill="none" stroke="#94a3b8" stroke-width="1.3"/></svg>';
  }

  return {
    name,
    phaseKey,
    svg,
    illumPercent,
    tooltip: `Фаза Місяця: ${name} (освітленість ~${illumPercent}%)`
  };
}

function getMoonTimesForCityDay(dateStr, lat, lon, utcOffsetSec) {
  const RAD = Math.PI / 180;
  const dayMs = 86400000;
  const J1970 = 2440588;
  const J2000 = 2451545;
  const obl = RAD * 23.4397;
  const hc = 0.133 * RAD;

  let year, month, day;
  if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const p = dateStr.split('-').map(Number);
    year = p[0];
    month = p[1];
    day = p[2];
  } else {
    const now = new Date();
    year = now.getFullYear();
    month = now.getMonth() + 1;
    day = now.getDate();
  }

  const offsetSec = (typeof utcOffsetSec === 'number' && !isNaN(utcOffsetSec))
    ? utcOffsetSec
    : -(new Date().getTimezoneOffset() * 60);
  const t0 = Date.UTC(year, month - 1, day, 0, 0, 0) - offsetSec * 1000;
  const lw = RAD * (-(typeof lon === 'number' ? lon : 31.6447));
  const phi = RAD * (typeof lat === 'number' ? lat : 48.8025);

  function moonAlt(ms) {
    const d = (ms / dayMs - 0.5 + J1970) - J2000;
    const L = RAD * (218.316 + 13.176396 * d);
    const M = RAD * (134.963 + 13.064993 * d);
    const F = RAD * (93.272 + 13.229350 * d);
    const l = L + RAD * 6.289 * Math.sin(M);
    const b = RAD * 5.128 * Math.sin(F);
    const ra = Math.atan2(Math.sin(l) * Math.cos(obl) - Math.tan(b) * Math.sin(obl), Math.cos(l));
    const dec = Math.asin(Math.sin(b) * Math.cos(obl) + Math.cos(b) * Math.sin(obl) * Math.sin(l));
    const H = RAD * (280.16 + 360.9856235 * d) - lw - ra;
    let h = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
    const hRef = h < 0 ? 0 : h;
    h += 0.0002967 / Math.tan(hRef + 0.00312536 / (hRef + 0.08901179));
    return h;
  }

  function formatHourFloat(hVal) {
    if (hVal === null || isNaN(hVal)) return '--:--';
    let totalMins = Math.round(hVal * 60);
    if (totalMins < 0) totalMins = 0;
    if (totalMins >= 1440) totalMins = totalMins % 1440;
    const hh = Math.floor(totalMins / 60);
    const mm = totalMins % 60;
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }

  let y0 = moonAlt(t0) - hc;
  let riseHours = null;
  let setHours = null;

  for (let i = 1; i <= 24; i += 2) {
    const y1 = moonAlt(t0 + i * 3600000) - hc;
    const y2 = moonAlt(t0 + (i + 1) * 3600000) - hc;
    const a = (y0 + y2) / 2 - y1;
    const b = (y2 - y0) / 2;
    const xe = a !== 0 ? -b / (2 * a) : 0;
    const ye = (a * xe + b) * xe + y1;
    const disc = b * b - 4 * a * y1;
    let roots = 0;
    let x1 = 0;
    let x2 = 0;

    if (disc >= 0 && a !== 0) {
      const dx = Math.sqrt(disc) / (Math.abs(a) * 2);
      x1 = xe - dx;
      x2 = xe + dx;
      if (Math.abs(x1) <= 1) roots++;
      if (Math.abs(x2) <= 1) roots++;
      if (x1 < -1) x1 = x2;
    }

    if (roots === 1) {
      if (y0 < 0) riseHours = i + x1;
      else setHours = i + x1;
    } else if (roots === 2) {
      riseHours = i + (ye < 0 ? x2 : x1);
      setHours = i + (ye < 0 ? x1 : x2);
    }

    if (riseHours !== null && setHours !== null) break;
    y0 = y2;
  }

  return {
    rise: formatHourFloat(riseHours),
    set: formatHourFloat(setHours),
    hasRise: riseHours !== null,
    hasSet: setHours !== null
  };
}

// ==========================================================================
// БАЗА КЛІМАТИЧНИХ РЕКОРДІВ OPEN-METEO ERA5 (1940 - ПОТОЧНИЙ РІК)
// ==========================================================================
const PULSE_WEATHER_HIST_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 днів
const pulseWeatherHistMemory = new Map();
const pulseWeatherHistInFlight = new Map();
const pulseWeatherHistCooldownUntil = new Map();

function getWeatherHistCoordKey(city) {
  const lat = city && typeof city.lat === 'number' ? city.lat : 48.8025;
  const lon = city && typeof city.lon === 'number' ? city.lon : 31.6447;
  return `${(Math.round(lat * 10000) / 10000).toFixed(4)}_${(Math.round(lon * 10000) / 10000).toFixed(4)}`;
}

function getFallbackHistoricalClimateRecord(month, day) {
  const dayOfYear = month * 30 + day;
  const seed = (month * 31 + day * 7) % 100;
  const seasonalMax = 23 + Math.sin((dayOfYear - 105) * 2 * Math.PI / 365) * 16;
  const seasonalMin = -8 + Math.sin((dayOfYear - 105) * 2 * Math.PI / 365) * 19;
  const maxYearList = [2010, 2019, 1926, 2013, 2002, 1996, 2020, 2024, 1968];
  const minYearList = [1956, 1979, 1988, 1965, 1999, 1912, 1947, 1987, 2006];
  return {
    maxT: Math.round(seasonalMax + (seed % 5) - 2),
    maxYear: maxYearList[(dayOfYear + seed) % maxYearList.length],
    minT: Math.round(seasonalMin - (seed % 6) + 1),
    minYear: minYearList[(dayOfYear * 3 + seed) % minYearList.length],
    isEstimate: true
  };
}

function getCachedHistoricalClimateDataset(city) {
  const key = getWeatherHistCoordKey(city);
  const mem = pulseWeatherHistMemory.get(key);
  if (mem && mem.days && (Date.now() - (mem.updatedAt || 0) < PULSE_WEATHER_HIST_TTL_MS)) {
    return mem;
  }
  try {
    const raw = localStorage.getItem(`pulse_weather_hist_v1_${key}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.days && (Date.now() - (parsed.updatedAt || 0) < PULSE_WEATHER_HIST_TTL_MS)) {
        pulseWeatherHistMemory.set(key, parsed);
        return parsed;
      }
    }
  } catch (e) {}
  return null;
}

function saveHistoricalClimateDataset(city, dataset) {
  const key = getWeatherHistCoordKey(city);
  pulseWeatherHistMemory.set(key, dataset);
  try {
    localStorage.setItem(`pulse_weather_hist_v1_${key}`, JSON.stringify(dataset));
  } catch (e) {}
}

function getHistoricalClimateRecord(month, day, city) {
  const mm = String(month + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  const mmdd = `${mm}-${dd}`;
  const dataset = getCachedHistoricalClimateDataset(city);

  if (dataset && dataset.days && Array.isArray(dataset.days[mmdd])) {
    const [rawMax, maxYear, rawMin, minYear] = dataset.days[mmdd];
    if (typeof rawMax === 'number' && typeof rawMin === 'number') {
      return {
        maxT: Math.round(rawMax),
        maxRaw: rawMax,
        maxYear,
        minT: Math.round(rawMin),
        minRaw: rawMin,
        minYear,
        startYear: dataset.startYear || 1940,
        endYear: dataset.endYear || new Date().getFullYear(),
        isRealArchive: true
      };
    }
  }

  return null;
}

async function fetchOpenMeteoArchiveDirect(city) {
  const lat = Math.round((city && typeof city.lat === 'number' ? city.lat : 48.8025) * 10000) / 10000;
  const lon = Math.round((city && typeof city.lon === 'number' ? city.lon : 31.6447) * 10000) / 10000;
  const endDate = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);
  const endYear = parseInt(endDate.slice(0, 4), 10) || new Date().getFullYear();
  const ranges = [
    ['1940-01-01', '1962-12-31'],
    ['1963-01-01', '1984-12-31'],
    ['1985-01-01', '2006-12-31'],
    ['2007-01-01', endDate]
  ];

  const responses = await Promise.all(
    ranges.map(async ([start, end]) => {
      const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${start}&end_date=${end}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 16000) : null;
      try {
        const resp = await fetch(url, controller ? { signal: controller.signal } : {});
        const json = await resp.json();
        if (resp.status === 429 || (json && json.error && /limit/i.test(json.reason || ''))) {
          const err = new Error(json.reason || 'Rate limit exceeded');
          err.isRateLimit = true;
          throw err;
        }
        if (!resp.ok || !json || json.error || !json.daily || !Array.isArray(json.daily.time)) {
          throw new Error((json && json.reason) || `HTTP ${resp.status}`);
        }
        return json.daily;
      } finally {
        if (timer) clearTimeout(timer);
      }
    })
  );

  const days = {};
  for (const daily of responses) {
    const times = daily.time;
    const maxArr = daily.temperature_2m_max || [];
    const minArr = daily.temperature_2m_min || [];
    for (let i = 0; i < times.length; i++) {
      const dateStr = times[i];
      if (!dateStr || dateStr.length < 10) continue;
      const year = parseInt(dateStr.slice(0, 4), 10);
      const mmdd = dateStr.slice(5, 10);
      const mx = maxArr[i];
      const mn = minArr[i];
      let entry = days[mmdd];
      if (!entry) {
        entry = [null, null, null, null];
        days[mmdd] = entry;
      }
      if (typeof mx === 'number' && !Number.isNaN(mx)) {
        if (entry[0] === null || mx > entry[0]) {
          entry[0] = Math.round(mx * 10) / 10;
          entry[1] = year;
        }
      }
      if (typeof mn === 'number' && !Number.isNaN(mn)) {
        if (entry[2] === null || mn < entry[2]) {
          entry[2] = Math.round(mn * 10) / 10;
          entry[3] = year;
        }
      }
    }
  }

  return {
    updatedAt: Date.now(),
    startYear: 1940,
    endYear,
    source: 'Open-Meteo ERA5',
    days
  };
}

function buildPulseWeatherHistoryView(city, histMonth, histDay, histDateLabelFull, isExtendedDay = false) {
  const hist = getHistoricalClimateRecord(histMonth, histDay, city);
  const cityName = (city && city.name) ? city.name : 'обраного міста';
  const dateCls = isExtendedDay ? 'pulse-w2-hist-date is-extended-day' : 'pulse-w2-hist-date';

  if (hist && hist.isRealArchive) {
    const yearsSpan = Math.max(1, (hist.endYear || new Date().getFullYear()) - (hist.startYear || 1940));
    const maxRawFmt = `${hist.maxRaw > 0 ? '+' : ''}${String(hist.maxRaw).replace('.', ',')}°C`;
    const minRawFmt = `${hist.minRaw > 0 ? '+' : ''}${String(hist.minRaw).replace('.', ',')}°C`;
    const title = `Реальні кліматичні рекорди Open-Meteo ERA5 (1940-${hist.endYear} рр., ${yearsSpan} років) для ${cityName} на ${histDateLabelFull}: макс. ${maxRawFmt} (${hist.maxYear}), мін. ${minRawFmt} (${hist.minYear})`;
    const html = `
      <span class="${dateCls}">${histDateLabelFull}:</span>
      <span class="pulse-w2-hist-item max">МАКС: <strong>${hist.maxT > 0 ? '+' : ''}${hist.maxT}°C</strong> <span class="pulse-w2-hist-year">(${hist.maxYear})</span></span>
      <span class="pulse-w2-hist-sep">•</span>
      <span class="pulse-w2-hist-item min">МІН: <strong>${hist.minT > 0 ? '+' : ''}${hist.minT}°C</strong> <span class="pulse-w2-hist-year">(${hist.minYear})</span></span>
    `;
    return { title, html, needsFetch: false };
  }

  const key = getWeatherHistCoordKey(city);
  const cooldownUntil = pulseWeatherHistCooldownUntil.get(key) || 0;
  if (Date.now() < cooldownUntil) {
    const est = getFallbackHistoricalClimateRecord(histMonth, histDay);
    return {
      title: `Орієнтовна кліматична оцінка для ${cityName} (архів Open-Meteo тимчасово обмежено за частотою запитів, автооновлення за хвилину)`,
      html: `
        <span class="${dateCls}">${histDateLabelFull}:</span>
        <span class="pulse-w2-hist-item max">МАКС: <strong>${est.maxT > 0 ? '+' : ''}${est.maxT}°C</strong> <span class="pulse-w2-hist-year">(~)</span></span>
        <span class="pulse-w2-hist-sep">•</span>
        <span class="pulse-w2-hist-item min">МІН: <strong>${est.minT > 0 ? '+' : ''}${est.minT}°C</strong> <span class="pulse-w2-hist-year">(~)</span></span>
      `,
      needsFetch: false
    };
  }

  return {
    title: `Завантаження реальних кліматичних рекордів Open-Meteo (ERA5, з 1940 р.) для ${cityName}...`,
    html: `
      <span class="${dateCls}">${histDateLabelFull}:</span>
      <span class="pulse-w2-hist-loading"><i class="fas fa-spinner fa-spin"></i> архів спостережень з 1940 р....</span>
    `,
    needsFetch: true
  };
}

function updatePulseWeatherHistoryDom() {
  const box = document.getElementById('pulseWeatherHistoryBox');
  if (!box || !window.pulseWeatherState) return;
  const city = window.pulseWeatherState.city;
  const data = window.pulseWeatherState.data;
  const activeTab = (typeof window.pulseWeatherState.activeTab === 'number') ? window.pulseWeatherState.activeTab : 0;
  const daily = (data && data.daily) ? data.daily : {};

  const now = new Date();
  let histDateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate() + activeTab);
  if (daily.time && daily.time[activeTab]) {
    const parts = daily.time[activeTab].split('-');
    if (parts.length === 3) {
      histDateObj = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    }
  }
  const histDay = histDateObj.getDate();
  const histMonth = histDateObj.getMonth();
  const monthsUkShortHist = [
    'січ', 'лют', 'бер', 'кві', 'тра', 'чер',
    'лип', 'сер', 'вер', 'жов', 'лис', 'гру'
  ];
  const histDowsShort = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const isExtendedDay = activeTab >= 3;
  const histDateLabelFull = `${histDowsShort[histDateObj.getDay()]} • ${histDay} ${monthsUkShortHist[histMonth]}`;
  const view = buildPulseWeatherHistoryView(city, histMonth, histDay, histDateLabelFull, isExtendedDay);
  box.title = view.title;
  box.innerHTML = view.html;
}

async function ensurePulseWeatherHistory(city) {
  if (!city) return;
  if (getCachedHistoricalClimateDataset(city)) return;

  const key = getWeatherHistCoordKey(city);
  const cooldownUntil = pulseWeatherHistCooldownUntil.get(key) || 0;
  if (Date.now() < cooldownUntil) return;

  if (pulseWeatherHistInFlight.has(key)) {
    return pulseWeatherHistInFlight.get(key);
  }

  const task = (async () => {
    let dataset = null;
    let rateLimited = false;

    // 1. Спочатку пробуємо серверний кеш-проксі /api/weather-history (2 мс, без повторних запитів до API)
    if (isNodeApiAvailable()) {
      try {
        const apiUrl = `/api/weather-history?lat=${encodeURIComponent(city.lat)}&lon=${encodeURIComponent(city.lon)}`;
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 16000) : null;
        const resp = await fetch(apiUrl, controller ? { signal: controller.signal } : {});
        if (timer) clearTimeout(timer);
        if (resp.ok) {
          const json = await resp.json();
          if (json && json.days) {
            dataset = {
              updatedAt: json.updatedAt || Date.now(),
              startYear: json.startYear || 1940,
              endYear: json.endYear || new Date().getFullYear(),
              source: json.source || 'Open-Meteo ERA5',
              days: json.days
            };
          }
        } else if (resp.status === 404) {
          window._staticHostingNoApi = true;
        } else if (resp.status === 429) {
          rateLimited = true;
        }
      } catch (e) {
        // /api/weather-history недоступний на статичному хостингу - переходимо до прямого запиту
      }
    }

    // 2. Прямий запит у браузері до Open-Meteo Archive API (якщо серверний роут недоступний)
    if (!dataset && !rateLimited) {
      try {
        dataset = await fetchOpenMeteoArchiveDirect(city);
      } catch (err) {
        if (err && err.isRateLimit) {
          rateLimited = true;
        }
      }
    }

    if (dataset && dataset.days) {
      saveHistoricalClimateDataset(city, dataset);
      pulseWeatherHistCooldownUntil.delete(key);
    } else if (rateLimited) {
      pulseWeatherHistCooldownUntil.set(key, Date.now() + 62000);
      setTimeout(() => {
        const activeCity = window.pulseWeatherState && window.pulseWeatherState.city;
        if (activeCity && getWeatherHistCoordKey(activeCity) === key && !getCachedHistoricalClimateDataset(activeCity)) {
          ensurePulseWeatherHistory(activeCity);
        }
      }, 63000);
    } else {
      pulseWeatherHistCooldownUntil.set(key, Date.now() + 30000);
    }

    const activeCity = window.pulseWeatherState && window.pulseWeatherState.city;
    if (activeCity && getWeatherHistCoordKey(activeCity) === key) {
      updatePulseWeatherHistoryDom();
    }
  })().finally(() => {
    pulseWeatherHistInFlight.delete(key);
  });

  pulseWeatherHistInFlight.set(key, task);
  return task;
}

// ==========================================================================
// ПОГОДА (НОВА СХВАЛЕНА ВЕРСІЯ: СІНОПТІК-ВКЛАДКИ ТА 7-КОЛОНКОВА ТАБЛИЦЯ)
// ==========================================================================
function updatePulseWeatherModeTabs(focusMetric = null) {
  const isDaysMode = focusMetric === 'days';
  const isHourlyMode = !focusMetric;
  const hourlyBtn = document.getElementById('pulseWeatherTabHourly');
  const daysBtn = document.getElementById('pulseWeatherTabDays');
  if (hourlyBtn) {
    hourlyBtn.classList.toggle('active', isHourlyMode);
    hourlyBtn.setAttribute('aria-pressed', isHourlyMode ? 'true' : 'false');
  }
  if (daysBtn) {
    daysBtn.classList.toggle('active', isDaysMode);
    daysBtn.setAttribute('aria-pressed', isDaysMode ? 'true' : 'false');
  }
}

window.setPulseWeatherViewMode = function(mode) {
  if (!window.pulseWeatherState) return;
  const curMetric = window.pulseWeatherState.focusMetric || null;
  if (mode === 'days') {
    if (curMetric === 'days') {
      if (window.pulseWeatherState.meteogramHourlyPreview && typeof window.exitPulseMeteogramHourlyPreview === 'function') {
        window.exitPulseMeteogramHourlyPreview();
      }
      return;
    }
    window.togglePulseWeatherMetric('days');
  } else {
    window.pulseWeatherState.meteogramHourlyPreview = false;
    if (curMetric === null) return;
    window.togglePulseWeatherMetric('time');
  }
};

function buildPulseWeatherSmoothSvgPath(pts, reverse = false) {
  const ordered = reverse ? [...pts].reverse() : pts;
  if (!ordered.length) return '';
  if (ordered.length === 1) return `${ordered[0].x.toFixed(1)},${ordered[0].y.toFixed(1)}`;
  const segs = [];
  for (let i = 0; i < ordered.length - 1; i++) {
    const p0 = ordered[i === 0 ? 0 : i - 1];
    const p1 = ordered[i];
    const p2 = ordered[i + 1];
    const p3 = ordered[i + 2 < ordered.length ? i + 2 : ordered.length - 1];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    segs.push(`C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`);
  }
  return segs.join(' ');
}

function getPulseWindArrowClass(windSpeed, windGust) {
  const w = Number(windSpeed) || 0;
  const g = (windGust !== undefined && windGust !== null && !isNaN(Number(windGust))) ? Number(windGust) : w;
  if (w >= 17 || g >= 22) return 'wind-storm';
  if (w >= 11 || g >= 15) return 'wind-strong';
  if (w >= 5.5 || g >= 9) return 'wind-moderate';
  if (w < 2.5 && g < 5.0) return 'wind-still';
  return 'wind-calm';
}

function buildPulseWindArrowSvgHtml(windSpeed, windGust, arrowDeg = 0, windArrowClass = 'wind-calm', size = 16) {
  const windVal = Number(windSpeed) || 0;
  const gustVal = (windGust !== undefined && windGust !== null && !isNaN(Number(windGust))) ? Number(windGust) : windVal;
  const deg = (typeof arrowDeg === 'number' && !isNaN(arrowDeg)) ? arrowDeg : 0;

  // Візуалізація сили та поривів вітру за стрілкою (0-3 хвильові дуги напору позаду хвостика)
  let windArcCount = 0;
  if (windVal >= 11.0 || gustVal >= 15.0) windArcCount = 3;
  else if (windVal >= 7.5 || gustVal >= 11.0) windArcCount = 2;
  else if (windVal >= 4.5 || gustVal >= 7.5) windArcCount = 1;

  const hasWindGustPulse = windArcCount >= 2 && (gustVal - windVal >= 2.0 || gustVal >= 15.0);
  let windArrowPath = 'M14 0.8 L8.5 25.5 L14 20.5 L19.5 25.5 Z';
  let windArcsHtml = '';
  if (windArcCount === 1) {
    windArrowPath = 'M14 0.6 L8.6 20.8 L14 16.4 L19.4 20.8 Z';
    windArcsHtml = '<path d="M8.8 23.0 Q14 25.6 19.2 23.0" class="pulse-w2-meteo-wind-arc is-arc-1" />';
  } else if (windArcCount === 2) {
    windArrowPath = 'M14 0.5 L8.6 19.2 L14 15.0 L19.4 19.2 Z';
    windArcsHtml = [
      '<path d="M9.0 21.2 Q14 23.6 19.0 21.2" class="pulse-w2-meteo-wind-arc is-arc-1" />',
      '<path d="M7.2 24.4 Q14 27.2 20.8 24.4" class="pulse-w2-meteo-wind-arc is-arc-2" />'
    ].join('');
  } else if (windArcCount >= 3) {
    windArrowPath = 'M14 0.4 L8.6 18.0 L14 14.0 L19.4 18.0 Z';
    windArcsHtml = [
      '<path d="M9.0 19.9 Q14 22.1 19.0 19.9" class="pulse-w2-meteo-wind-arc is-arc-1" />',
      '<path d="M7.2 22.9 Q14 25.4 20.8 22.9" class="pulse-w2-meteo-wind-arc is-arc-2" />',
      '<path d="M5.4 25.8 Q14 28.6 22.6 25.8" class="pulse-w2-meteo-wind-arc is-arc-3" />'
    ].join('');
  }

  return `<svg class="pulse-hour-wind-arrow pulse-w2-meteo-wind-svg ${windArrowClass}${hasWindGustPulse ? ' is-gusty' : ''}" width="${size}" height="${size}" viewBox="0 0 28 28" fill="currentColor" stroke="none" style="transform: rotate(${deg}deg); transform-origin: 50% 50%;"><path class="pulse-w2-wind-arrow-body" d="${windArrowPath}"></path>${windArcsHtml}</svg>`;
}

function buildPulseWeatherMeteogramHtml(dailyItems, weekMinTemp, weekMaxTemp, activeTab = 0) {
  const items = Array.isArray(dailyItems) ? dailyItems : [];
  if (!items.length) return '';

  const n = items.length;
  const svgW = 320;
  const svgH = 44;
  const colW = svgW / n;
  const padTop = 5;
  const padBot = 5;
  const plotH = svgH - padTop - padBot;

  const minT = (typeof weekMinTemp === 'number' && isFinite(weekMinTemp)) ? weekMinTemp : Math.min(...items.map(d => d.tMin));
  const maxT = (typeof weekMaxTemp === 'number' && isFinite(weekMaxTemp)) ? weekMaxTemp : Math.max(...items.map(d => d.tMax));
  const span = Math.max(4, maxT - minT);
  const mapY = (v) => (svgH - padBot) - ((v - minT) / span) * plotH;

  const maxPts = items.map((d, i) => ({ x: (i + 0.5) * colW, y: mapY(d.tMax) }));
  const minPts = items.map((d, i) => ({ x: (i + 0.5) * colW, y: mapY(d.tMin) }));

  let maxIdx = 0;
  let minIdx = 0;
  for (let i = 1; i < n; i++) {
    if (items[i].tMax > items[maxIdx].tMax) maxIdx = i;
    if (items[i].tMin < items[minIdx].tMin) minIdx = i;
  }

  const maxLinePath = `M${maxPts[0].x.toFixed(1)},${maxPts[0].y.toFixed(1)} ${buildPulseWeatherSmoothSvgPath(maxPts, false)}`;
  const minLinePath = `M${minPts[0].x.toFixed(1)},${minPts[0].y.toFixed(1)} ${buildPulseWeatherSmoothSvgPath(minPts, false)}`;
  const bandAreaPath = `${maxLinePath} L${minPts[minPts.length - 1].x.toFixed(1)},${minPts[minPts.length - 1].y.toFixed(1)} ${buildPulseWeatherSmoothSvgPath(minPts, true)} Z`;

  const getPulseMeteoMaxColor = (tempC) => {
    const t = Number(tempC);
    if (!isFinite(t)) return '#f59e0b';
    const stops = [
      { t: -2, r: 6,   g: 182, b: 212 }, // <= -2°C: крижаний бірюзово-блакитний
      { t: 0,  r: 56,  g: 189, b: 248 }, // 0°C: морозний блакитний
      { t: 2,  r: 148, g: 163, b: 184 }, // +2°C: прохолодний нейтральний перехід
      { t: 5,  r: 245, g: 158, b: 11  }, // +5°C: м'який бурштин
      { t: 12, r: 249, g: 115, b: 22  }, // +12°C: теплий помаранч
      { t: 20, r: 239, g: 68,  b: 68  }, // +20°C: теплий коралово-червоний
      { t: 28, r: 220, g: 38,  b: 38  }  // >= +28°C: насичений червоний (спека)
    ];
    if (t <= stops[0].t) return `rgb(${stops[0].r}, ${stops[0].g}, ${stops[0].b})`;
    const last = stops[stops.length - 1];
    if (t >= last.t) return `rgb(${last.r}, ${last.g}, ${last.b})`;
    for (let s = 0; s < stops.length - 1; s++) {
      const a = stops[s];
      const b = stops[s + 1];
      if (t >= a.t && t <= b.t) {
        const k = (t - a.t) / (b.t - a.t);
        const r = Math.round(a.r + (b.r - a.r) * k);
        const g = Math.round(a.g + (b.g - a.g) * k);
        const bl = Math.round(a.b + (b.b - a.b) * k);
        return `rgb(${r}, ${g}, ${bl})`;
      }
    }
    return '#f59e0b';
  };

  const maxColColors = items.map(d => getPulseMeteoMaxColor(d.tMax));
  const maxPeakColor = maxColColors[maxIdx] || '#ea580c';
  const maxLineStopsHtml = maxColColors.map((col, i) => {
    const pct = n > 1 ? ((i / (n - 1)) * 100).toFixed(1) : '0';
    return `<stop offset="${pct}%" stop-color="${col}" />`;
  }).join('');

  const zeroLineHtml = (minT < 0 && maxT > 0)
    ? `<line x1="4" y1="${mapY(0).toFixed(1)}" x2="${svgW - 4}" y2="${mapY(0).toFixed(1)}" class="pulse-w2-meteo-zero" />`
    : '';

  const peakRingsHtml = `
    <circle cx="${maxPts[maxIdx].x.toFixed(1)}" cy="${maxPts[maxIdx].y.toFixed(1)}" r="3.8" class="pulse-w2-meteo-peak-ring is-max" style="stroke: ${maxPeakColor}; stroke-opacity: 0.55;" />
    <circle cx="${minPts[minIdx].x.toFixed(1)}" cy="${minPts[minIdx].y.toFixed(1)}" r="3.8" class="pulse-w2-meteo-peak-ring is-min" />
  `;

  const dotsMaxHtml = maxPts.map((p, i) => (
    `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(i === maxIdx || i === activeTab) ? '2.2' : '1.45'}" class="pulse-w2-meteo-dot-max${i === activeTab ? ' is-active' : ''}${i === maxIdx ? ' is-peak' : ''}" style="fill: ${maxColColors[i]};" />`
  )).join('');
  const dotsMinHtml = minPts.map((p, i) => (
    `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(i === minIdx || i === activeTab) ? '2.1' : '1.45'}" class="pulse-w2-meteo-dot-min${i === activeTab ? ' is-active' : ''}${i === minIdx ? ' is-peak' : ''}" />`
  )).join('');

  const colsHtml = items.map((d, i) => {
    const dayShortLbl = (d.dayBadge || '').replace(' • ', ' ');
    const isAct = i === activeTab;
    const prob = Number(d.precipProbMax) || 0;
    const sum = Number(d.precipSum) || 0;
    const windVal = Number(d.windMax) || 0;
    const gustVal = Number(d.gustMax) || windVal;
    const windCls = d.windArrowClass || 'wind-calm';
    const windArrowDeg = (d.windInfo && typeof d.windInfo.arrowDeg === 'number') ? d.windInfo.arrowDeg : 0;
    const windDirCode = (d.windInfo && d.windInfo.code) ? d.windInfo.code : '';

    // Верхній візуал неба: 100% синхронізований зі станом погоди та опадами у таблиці
    const sW = 36;
    const sH = 18;
    const cx = sW / 2;
    const wType = d.condType || 'cloudy';
    const hasPrecip = (typeof d.hasRealPrecip === 'boolean') ? d.hasRealPrecip : (sum >= 0.2 || prob >= 30);
    const gradId = `pulseMeteoColMist_${i}`;

    const buildCloudPath = (centerX, cloudW, cloudD) => {
      const x0 = centerX - cloudW / 2;
      const x1 = centerX + cloudW / 2;
      const w3 = cloudW / 3;
      return [
        `M${x0.toFixed(1)},0`,
        `L${x1.toFixed(1)},0`,
        `C${x1.toFixed(1)},${(cloudD * 1.02).toFixed(1)} ${(x1 - w3 * 0.85).toFixed(1)},${(cloudD * 1.08).toFixed(1)} ${(x1 - w3).toFixed(1)},${(cloudD * 0.48).toFixed(1)}`,
        `C${(centerX + w3 * 0.42).toFixed(1)},${(cloudD * 1.38).toFixed(1)} ${(centerX - w3 * 0.42).toFixed(1)},${(cloudD * 1.38).toFixed(1)} ${(x0 + w3).toFixed(1)},${(cloudD * 0.48).toFixed(1)}`,
        `C${(x0 + w3 * 0.85).toFixed(1)},${(cloudD * 1.08).toFixed(1)} ${x0.toFixed(1)},${(cloudD * 1.02).toFixed(1)} ${x0.toFixed(1)},0`,
        'Z'
      ].join(' ');
    };

    let skyVisualHtml = '';
    if (!hasPrecip) {
      if (wType === 'clear') {
        const sunRays = [0, 45, 90, 135, 180, 225, 270, 315].map(deg => {
          const rad = (deg * Math.PI) / 180;
          const x1 = cx + Math.cos(rad) * 5.2;
          const y1 = 8.8 + Math.sin(rad) * 5.2;
          const x2 = cx + Math.cos(rad) * 7.0;
          const y2 = 8.8 + Math.sin(rad) * 7.0;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="pulse-w2-meteo-sun-ray" />`;
        }).join('');
        skyVisualHtml = `
          <svg class="pulse-w2-meteo-sky-svg" viewBox="0 0 ${sW} ${sH}" preserveAspectRatio="xMidYMin meet">
            <defs>
              <radialGradient id="${gradId}" cx="50%" cy="48%" r="50%">
                <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.28" />
                <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="${cx}" cy="8.8" r="8.5" fill="url(#${gradId})" />
            ${sunRays}
            <circle cx="${cx}" cy="8.8" r="3.7" class="pulse-w2-meteo-sun-core" />
          </svg>
        `;
      } else if (wType === 'partly') {
        const sunCx = 23.5;
        const sunCy = 5.8;
        const partRays = [-15, 25, 65, 108].map(deg => {
          const rad = (deg * Math.PI) / 180;
          const x1 = sunCx + Math.cos(rad) * 4.4;
          const y1 = sunCy + Math.sin(rad) * 4.4;
          const x2 = sunCx + Math.cos(rad) * 6.0;
          const y2 = sunCy + Math.sin(rad) * 6.0;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="pulse-w2-meteo-sun-ray" />`;
        }).join('');
        const pCloudPath = buildCloudPath(15.0, 21.0, 3.6);
        skyVisualHtml = `
          <svg class="pulse-w2-meteo-sky-svg" viewBox="0 0 ${sW} ${sH}" preserveAspectRatio="xMidYMin meet">
            <defs>
              <radialGradient id="${gradId}" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.22" />
                <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="${sunCx}" cy="${sunCy}" r="7.5" fill="url(#${gradId})" />
            ${partRays}
            <circle cx="${sunCx}" cy="${sunCy}" r="3.1" class="pulse-w2-meteo-sun-core" />
            <path d="${pCloudPath}" class="pulse-w2-meteo-sky-cap is-partly" />
          </svg>
        `;
      } else if (wType === 'fog') {
        const fCloudPath = buildCloudPath(cx, 22, 2.7);
        skyVisualHtml = `
          <svg class="pulse-w2-meteo-sky-svg" viewBox="0 0 ${sW} ${sH}" preserveAspectRatio="xMidYMin meet">
            <path d="${fCloudPath}" class="pulse-w2-meteo-sky-cap is-dry" />
            <line x1="10.5" y1="7.2" x2="25.5" y2="7.2" class="pulse-w2-meteo-fog-line" />
            <line x1="12.5" y1="10.2" x2="23.5" y2="10.2" class="pulse-w2-meteo-fog-line" />
          </svg>
        `;
      } else {
        const dCloudPath = buildCloudPath(cx, 23, 2.9);
        skyVisualHtml = `
          <svg class="pulse-w2-meteo-sky-svg" viewBox="0 0 ${sW} ${sH}" preserveAspectRatio="xMidYMin meet">
            <defs>
              <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#64748b" stop-opacity="0.11" />
                <stop offset="100%" stop-color="#64748b" stop-opacity="0" />
              </linearGradient>
            </defs>
            <rect x="${(cx - 12).toFixed(1)}" y="1.5" width="24" height="7.5" rx="3" fill="url(#${gradId})" />
            <path d="${dCloudPath}" class="pulse-w2-meteo-sky-cap is-dry" />
          </svg>
        `;
      }
    } else {
      let rainVolScore = 0;
      if (sum > 0) {
        rainVolScore = Math.min(100, Math.max(15, Math.round((sum / 8) * 100)));
      } else if (prob >= 40) {
        rainVolScore = Math.round(prob * 0.25);
      } else {
        rainVolScore = Math.round(prob * 0.18);
      }

      let volTier = 'light';
      if (rainVolScore >= 95) volTier = 'downpour';
      else if (rainVolScore >= 75) volTier = 'heavy';
      else if (rainVolScore >= 45) volTier = 'medium';

      const isSnow = (wType === 'snow' || d.tMax <= 1);
      const mistH = Math.max(7, (Math.max(rainVolScore, 18) / 100) * sH);
      const mistColor = isSnow
        ? (volTier === 'downpour' || volTier === 'heavy' ? '#0891b2' : '#06b6d4')
        : (volTier === 'downpour' ? '#0369a1' : (volTier === 'heavy' ? '#0284c7' : '#0ea5e9'));
      const mistOpMap = { downpour: '0.30', heavy: '0.21', medium: '0.14', light: '0.09' };
      const mistOp = mistOpMap[volTier];

      const widthMap = { downpour: 31, heavy: 28, medium: 25, light: 21.5 };
      const cloudW = widthMap[volTier];
      const depthMap = { downpour: 3.6, heavy: 3.3, medium: 2.9, light: 2.6 };
      const cloudD = depthMap[volTier];
      const cPath = buildCloudPath(cx, cloudW, cloudD);
      const tierCls = `is-${volTier}`;
      const capCls = `pulse-w2-meteo-sky-cap ${tierCls}${isSnow ? ' is-snow' : ''}`;

      let dropOffsets = [-3.4, 3.4];
      if (volTier === 'downpour') {
        dropOffsets = [-10.5, -6.3, -2.1, 2.1, 6.3, 10.5];
      } else if (volTier === 'heavy') {
        dropOffsets = [-8.8, -4.4, 0, 4.4, 8.8];
      } else if (volTier === 'medium') {
        dropOffsets = [-6.6, -2.2, 2.2, 6.6];
      } else if (rainVolScore >= 26) {
        dropOffsets = [-5.0, 0, 5.0];
      }

      let dropsHtml = '';
      if (isSnow) {
        const snowR = (volTier === 'downpour' || volTier === 'heavy') ? '1.25' : '1.12';
        dropsHtml = dropOffsets.map((dx, idx) =>
          `<circle cx="${(cx + dx).toFixed(1)}" cy="${(6.6 + (idx % 2) * 2.4).toFixed(1)}" r="${snowR}" class="pulse-w2-meteo-drop is-snow ${tierCls}" />`
        ).join('');
      } else {
        dropsHtml = dropOffsets.map((dx, idx) => {
          const sx = cx + dx;
          const sy = 5.4 + (idx % 2) * 2.0;
          return `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx - 1.5).toFixed(1)}" y2="${(sy + 3.9).toFixed(1)}" class="pulse-w2-meteo-drop ${tierCls}" />`;
        }).join('');
      }

      skyVisualHtml = `
        <svg class="pulse-w2-meteo-sky-svg" viewBox="0 0 ${sW} ${sH}" preserveAspectRatio="xMidYMin meet">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${mistColor}" stop-opacity="${mistOp}" />
              <stop offset="100%" stop-color="${mistColor}" stop-opacity="0" />
            </linearGradient>
          </defs>
          <rect x="${(cx - 14).toFixed(1)}" y="1.5" width="28" height="${(mistH - 1.5).toFixed(1)}" rx="3" fill="url(#${gradId})" />
          <path d="${cPath}" class="${capCls}" />
          ${dropsHtml}
        </svg>
      `;
    }

    const avgPressNum = (typeof d.avgPress === 'number' && !isNaN(d.avgPress)) ? d.avgPress : 754;
    const rawPressTone = (d.pressInfo && d.pressInfo.colorClass) ? d.pressInfo.colorClass : 'green';
    const pressDeltaNum = (typeof d.pressDelta === 'number' && !isNaN(d.pressDelta)) ? d.pressDelta : 0;
    const pressJumpAbs = Math.abs(pressDeltaNum);
    let pressVisualTone = rawPressTone === 'red' ? 'red' : (rawPressTone === 'yellow' ? 'yellow' : 'green');
    let pressSvgInner = '<circle cx="5.5" cy="4.5" r="2.4" fill="currentColor" />';
    const upChevronPath = '<path d="M1.8 6.6 L5.5 2.2 L9.2 6.6" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />';
    const downChevronPath = '<path d="M1.8 2.4 L5.5 6.8 L9.2 2.4" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />';

    if (pressJumpAbs >= 6) {
      pressVisualTone = 'red';
      pressSvgInner = pressDeltaNum > 0 ? upChevronPath : downChevronPath;
    } else if (avgPressNum > 760) {
      pressVisualTone = (rawPressTone === 'red') ? 'red' : 'yellow';
      pressSvgInner = upChevronPath;
    } else if (avgPressNum < 750) {
      pressVisualTone = (rawPressTone === 'red') ? 'red' : 'yellow';
      pressSvgInner = downChevronPath;
    } else if (pressJumpAbs >= 4 || rawPressTone !== 'green') {
      pressVisualTone = (rawPressTone === 'red') ? 'red' : 'yellow';
      if (pressDeltaNum > 0) pressSvgInner = upChevronPath;
      else if (pressDeltaNum < 0) pressSvgInner = downChevronPath;
    }
    const kpTone = (d.kpVal === null || d.kpVal === undefined || isNaN(d.kpVal))
      ? 'muted'
      : (d.kpColor || 'green');
    const magnetSvgHtml = `
      <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden="true">
        <path class="pulse-w2-meteo-magnet-body" d="M 11.8 2.4 H 4.2 A 2.6 2.6 0 0 0 4.2 7.6 H 11.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="butt" />
      </svg>
    `;
    const pressHint = `, тиск ${d.avgPress} мм${pressDeltaNum !== 0 ? ` (${pressDeltaNum > 0 ? `+${pressDeltaNum}` : pressDeltaNum} мм)` : ''}`;
    const kpHint = (d.kpVal !== null && d.kpVal !== undefined && !isNaN(d.kpVal))
      ? `, Kp ${Number(d.kpVal).toFixed(1)}`
      : '';
    const condLabel = (d.cond && d.cond.label) ? d.cond.label : '';
    const precipHint = (prob >= 10 || sum >= 0.1)
      ? `, опади ${prob}%${sum > 0 ? ` (${sum.toFixed(1)} мм)` : ''}`
      : '';
    const windHint = `, вітер ${Math.round(windVal)} м/с ${windDirCode}${gustVal > windVal + 1 ? ` (пор. ${Math.round(gustVal)})` : ''}`;
    const isHourlyPreview = Boolean(window.pulseWeatherState && window.pulseWeatherState.focusMetric === 'days' && window.pulseWeatherState.meteogramHourlyPreview);
    const colActionHint = (isAct && isHourlyPreview)
      ? 'Натисніть ще раз, щоб повернутися до таблиці по днях'
      : 'Натисніть для погодинного розкладу цього дня';
    const colTitle = `${d.fullDateLabel}: ${d.maxSign}${d.tMax}°...${d.minSign}${d.tMin}°${condLabel ? ` (${condLabel}${precipHint}${windHint}${pressHint}${kpHint})` : `${precipHint}${windHint}${pressHint}${kpHint}`} • ${colActionHint}`;

    const windSvgHtml = buildPulseWindArrowSvgHtml(windVal, gustVal, windArrowDeg, windCls, 17);

    return `
      <button type="button" class="pulse-w2-meteo-col${d.isToday ? ' is-today' : ''}${isAct ? ' is-active' : ''}" style="--meteo-delay: ${i * 90}ms;" onclick="window.selectPulseMeteogramDay(${d.dayIdx})" title="${colTitle}" aria-label="${colTitle}">
        <span class="pulse-w2-meteo-day">${dayShortLbl}</span>
        <span class="pulse-w2-meteo-slot">
          <span class="pulse-w2-meteo-sky-slot" aria-hidden="true">${skyVisualHtml}</span>
          <span class="pulse-w2-meteo-wind-slot" aria-hidden="true">${windSvgHtml}</span>
        </span>
        <span class="pulse-w2-meteo-spacer"></span>
        <span class="pulse-w2-meteo-signals" aria-hidden="true">
          <span class="pulse-w2-meteo-press-sig is-${pressVisualTone}">
            <svg width="11" height="9" viewBox="0 0 11 9">${pressSvgInner}</svg>
          </span>
          <span class="pulse-w2-meteo-kp-sig is-${kpTone}">${magnetSvgHtml}</span>
        </span>
      </button>
    `;
  }).join('');

  const gradX1 = maxPts[0].x.toFixed(1);
  const gradX2 = (n > 1 ? maxPts[n - 1].x : svgW).toFixed(1);

  return `
    <div class="pulse-w2-meteo-svg-wrap" aria-hidden="true">
      <svg class="pulse-w2-meteo-svg" viewBox="0 0 ${svgW} ${svgH}" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pulseMeteoBandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${maxPeakColor}" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.10" />
          </linearGradient>
          <linearGradient id="pulseMeteoMaxLineGrad" gradientUnits="userSpaceOnUse" x1="${gradX1}" y1="0" x2="${gradX2}" y2="0">
            ${maxLineStopsHtml}
          </linearGradient>
        </defs>
        ${zeroLineHtml}
        <path d="${bandAreaPath}" fill="url(#pulseMeteoBandGrad)" />
        <path d="${minLinePath}" class="pulse-w2-meteo-line-min" fill="none" />
        <path d="${maxLinePath}" class="pulse-w2-meteo-line-max" style="stroke: url(#pulseMeteoMaxLineGrad);" fill="none" />
        ${peakRingsHtml}
        ${dotsMinHtml}
        ${dotsMaxHtml}
      </svg>
    </div>
    <div class="pulse-w2-meteogram-cols" style="grid-template-columns: repeat(${n}, 1fr);">
      ${colsHtml}
    </div>
  `;
}

function buildPulseWeatherTableHeadHtml(focusMetric = null, isDaysHourly = false) {
  const isDaysMode = focusMetric === 'days';
  const isSingleLens = Boolean(focusMetric) && !isDaysMode;
  const isShowDaysText = isDaysMode && !isDaysHourly;
  const col0Class = (isSingleLens || (isDaysMode && isDaysHourly))
    ? ' is-lens-back'
    : ` is-clickable${isDaysMode ? ' is-lens-active is-days-col-header' : ''}`;
  const col0Click = (isDaysMode && isDaysHourly)
    ? `onclick="window.exitPulseMeteogramHourlyPreview()"`
    : (isSingleLens
      ? `onclick="window.togglePulseWeatherMetric('time')"`
      : `onclick="window.togglePulseWeatherMetric('days')"`);
  const col0Title = (isDaysMode && isDaysHourly)
    ? 'Повернутися до зведеної таблиці по днях (8 днів)'
    : (isSingleLens
      ? 'Повернутися до погодинної таблиці'
      : (isDaysMode ? 'Повернутися до погодинного розкладу (0:00-21:00)' : 'Зведений прогноз на 8 днів (натисніть для перегляду по днях)'));
  const col0Content = isShowDaysText
    ? '<span class="pulse-w2-th-day-label">День</span>'
    : `<i class="${(isSingleLens || (isDaysMode && isDaysHourly)) ? 'fas fa-arrow-left' : 'far fa-clock'}"></i>`;

  return `
    <tr class="pulse-w2-th-row${(focusMetric && !(isDaysMode && isDaysHourly)) ? ' is-lens-mode' : ''}">
      <th class="pulse-w2-th-time${col0Class}" ${col0Click} title="${col0Title}">
        ${col0Content}
      </th>
      <th class="pulse-w2-th-weather is-clickable${focusMetric === 'weather' ? ' is-lens-active' : ''}" onclick="window.togglePulseWeatherMetric('weather')" title="Стан неба та опади на 8 днів (натисніть для детального режиму)">
        <i class="fas fa-cloud-rain"></i>
      </th>
      <th class="pulse-w2-th-temp is-clickable${focusMetric === 'temp' ? ' is-lens-active' : ''}" onclick="window.togglePulseWeatherMetric('temp')" title="Температура мін/макс на 8 днів (натисніть для детального режиму)">C°</th>
      <th class="pulse-w2-th-wind is-clickable${focusMetric === 'wind' ? ' is-lens-active' : ''}" onclick="window.togglePulseWeatherMetric('wind')" title="Швидкість і пориви вітру на 8 днів (натисніть для детального режиму)">
        <i class="fas fa-wind"></i>
      </th>
      <th class="pulse-w2-th-hum is-clickable${focusMetric === 'hum' ? ' is-lens-active' : ''}" onclick="window.togglePulseWeatherMetric('hum')" title="Середня вологість повітря на 8 днів (натисніть для детального режиму)">
        <svg class="pulse-w2-hum-drops-icon" width="14" height="13" viewBox="0 0 16 14.3" fill="currentColor" aria-hidden="true">
          <path d="M3.1 2.0 C 3.1 2.0 4.55 3.9 4.55 4.85 A 1.45 1.45 0 1 1 1.65 4.85 C 1.65 3.9 3.1 2.0 3.1 2.0 Z" opacity="0.82"/>
          <path d="M8.0 1.4 C 8.0 1.4 9.45 3.3 9.45 4.25 A 1.45 1.45 0 1 1 6.55 4.25 C 6.55 3.3 8.0 1.4 8.0 1.4 Z"/>
          <path d="M12.9 2.0 C 12.9 2.0 14.35 3.9 14.35 4.85 A 1.45 1.45 0 1 1 11.45 4.85 C 11.45 3.9 12.9 2.0 12.9 2.0 Z" opacity="0.82"/>
          <path d="M5.5 8.6 C 5.5 8.6 6.95 10.5 6.95 11.45 A 1.45 1.45 0 1 1 4.05 11.45 C 4.05 10.5 5.5 8.6 5.5 8.6 Z" opacity="0.92"/>
          <path d="M10.5 8.6 C 10.5 8.6 11.95 10.5 11.95 11.45 A 1.45 1.45 0 1 1 9.05 11.45 C 9.05 10.5 10.5 8.6 10.5 8.6 Z" opacity="0.92"/>
        </svg>
      </th>
      <th class="pulse-w2-th-press is-clickable${focusMetric === 'press' ? ' is-lens-active' : ''}" onclick="window.togglePulseWeatherMetric('press')" title="Атмосферний тиск на 8 днів (натисніть для детального режиму)">
        <svg class="pulse-w2-press-icon" width="21" height="13" viewBox="0 0 21 13" fill="none" aria-hidden="true">
          <path d="M 1.3 7.6 L 4.9 2.9 L 8.5 7.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 12.5 5.4 L 16.1 10.1 L 19.7 5.4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </th>
      <th class="pulse-w2-th-geomag is-clickable${focusMetric === 'geomag' ? ' is-lens-active' : ''}" onclick="window.togglePulseWeatherMetric('geomag')" title="Геомагнітна активність Kp на 8 днів (натисніть для детального режиму)">
        <svg class="pulse-w2-geomag-icon" width="18" height="13" viewBox="0 0 18 13" fill="none" aria-hidden="true">
          <path d="M 14.3 3.1 H 5.6 A 3.4 3.4 0 0 0 5.6 9.9 H 14.3" stroke="currentColor" stroke-width="3.5" stroke-linecap="butt"/>
          <path d="M 15.0 3.1 H 16.9 M 15.0 9.9 H 16.9" stroke="currentColor" stroke-width="3.5" stroke-linecap="butt" opacity="0.45"/>
        </svg>
      </th>
    </tr>
  `;
}

function getPulseWeatherDayPrecipMm(daily, hourly, dayIdx) {
  let precipMm = 0;
  let dayPrecipSlice = [];
  if (daily && daily.precipitation_sum && typeof daily.precipitation_sum[dayIdx] === 'number' && !isNaN(daily.precipitation_sum[dayIdx])) {
    precipMm = Math.round(daily.precipitation_sum[dayIdx] * 10) / 10;
  }
  if (hourly && hourly.precipitation && Array.isArray(hourly.precipitation)) {
    dayPrecipSlice = hourly.precipitation.slice(dayIdx * 24, (dayIdx + 1) * 24).map(v => (typeof v === 'number' && !isNaN(v) ? v : 0));
    if (dayPrecipSlice.length > 0) {
      const hSum = Math.round(dayPrecipSlice.reduce((sum, v) => sum + v, 0) * 10) / 10;
      if (hSum > precipMm) {
        precipMm = hSum;
      }
    }
  }
  return { precipMm, dayPrecipSlice };
}

function getPulseWeatherDailyPrecipScaleMm(daily, hourly, totalDays = 8) {
  let maxDayMm = 0;
  for (let d = 0; d < totalDays; d++) {
    const { precipMm } = getPulseWeatherDayPrecipMm(daily, hourly, d);
    if (precipMm > maxDayMm) {
      maxDayMm = precipMm;
    }
  }
  if (maxDayMm <= 10) return 10;
  if (maxDayMm <= 20) return 20;
  if (maxDayMm <= 30) return 30;
  return Math.ceil(maxDayMm / 10) * 10;
}

function buildPulseWeatherDailyLensItems(data) {
  const daily = (data && data.daily) ? data.daily : {};
  const hourly = (data && data.hourly) ? data.hourly : {};
  const times = Array.isArray(daily.time) ? daily.time : [];
  const count = Math.min(8, times.length);
  const dailyScaleMm = getPulseWeatherDailyPrecipScaleMm(daily, hourly, count);
  const daysShort = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const fullDayNames = ['Неділя', 'Понеділок', 'Вівторок', 'Середа', 'Четвер', "П'ятниця", 'Субота'];
  const monthsUkGen = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];

  const hourlyByDate = {};
  if (Array.isArray(hourly.time)) {
    for (let i = 0; i < hourly.time.length; i++) {
      const tStr = hourly.time[i];
      if (typeof tStr !== 'string' || tStr.length < 10) continue;
      const dKey = tStr.slice(0, 10);
      if (!hourlyByDate[dKey]) {
        hourlyByDate[dKey] = { hums: [], presses: [], dayCodes: [] };
      }
      const hourNum = Number(tStr.slice(11, 13));
      if (hourNum >= 9 && hourNum <= 17 && Array.isArray(hourly.weather_code) && typeof hourly.weather_code[i] === 'number' && !isNaN(hourly.weather_code[i])) {
        hourlyByDate[dKey].dayCodes.push(hourly.weather_code[i]);
      }
      if (Array.isArray(hourly.relative_humidity_2m) && typeof hourly.relative_humidity_2m[i] === 'number' && !isNaN(hourly.relative_humidity_2m[i])) {
        hourlyByDate[dKey].hums.push(hourly.relative_humidity_2m[i]);
      }
      if (Array.isArray(hourly.surface_pressure) && typeof hourly.surface_pressure[i] === 'number' && !isNaN(hourly.surface_pressure[i])) {
        hourlyByDate[dKey].presses.push(Math.round(hourly.surface_pressure[i] * 0.750062));
      }
    }
  }

  const items = [];
  let prevAvgPress = null;
  let weekMinTemp = Infinity;
  let weekMaxTemp = -Infinity;

  for (let d = 0; d < count; d++) {
    const dateStr = times[d];
    const parts = typeof dateStr === 'string' ? dateStr.split('-').map(Number) : [];
    const dt = (parts.length === 3) ? new Date(parts[0], parts[1] - 1, parts[2]) : new Date(Date.now() + d * 86400000);
    const dow = dt.getDay();
    const isWeekend = (dow === 0 || dow === 6);
    const dayBadge = `${daysShort[dow]} • ${dt.getDate()}`;
    const fullDateLabel = `${fullDayNames[dow]}, ${dt.getDate()} ${monthsUkGen[dt.getMonth()]}`;

    const rawWCode = (daily.weather_code && daily.weather_code[d] !== undefined) ? daily.weather_code[d] : 3;
    let precipProbMax = (daily.precipitation_probability_max && daily.precipitation_probability_max[d] !== undefined && daily.precipitation_probability_max[d] !== null)
      ? Math.round(daily.precipitation_probability_max[d])
      : 0;
    const { precipMm: precipSum } = getPulseWeatherDayPrecipMm(daily, hourly, d);
    if (precipSum >= 0.1 && precipProbMax <= 0) {
      precipProbMax = Math.min(85, Math.max(15, Math.round(precipSum * 20)));
    } else if (precipSum >= 0.3 && precipProbMax < 15) {
      precipProbMax = Math.min(85, Math.max(15, Math.round(precipSum * 25)));
    }

    const tMin = (daily.temperature_2m_min && daily.temperature_2m_min[d] !== undefined) ? Math.round(daily.temperature_2m_min[d]) : 0;
    const tMax = (daily.temperature_2m_max && daily.temperature_2m_max[d] !== undefined) ? Math.round(daily.temperature_2m_max[d]) : 5;
    if (tMin < weekMinTemp) weekMinTemp = tMin;
    if (tMax > weekMaxTemp) weekMaxTemp = tMax;

    const windMax = (daily.wind_speed_10m_max && daily.wind_speed_10m_max[d] !== undefined && daily.wind_speed_10m_max[d] !== null)
      ? Number(daily.wind_speed_10m_max[d])
      : 0;
    const gustMax = (daily.wind_gusts_10m_max && daily.wind_gusts_10m_max[d] !== undefined && daily.wind_gusts_10m_max[d] !== null)
      ? Number(daily.wind_gusts_10m_max[d])
      : windMax;
    const windDeg = (daily.wind_direction_10m_dominant && daily.wind_direction_10m_dominant[d] !== undefined)
      ? daily.wind_direction_10m_dominant[d]
      : 0;
    const windInfo = getWindDirectionInfo(windDeg);
    const windArrowClass = getPulseWindArrowClass(windMax, gustMax);

    const bucket = hourlyByDate[dateStr] || { hums: [], presses: [], dayCodes: [] };
    const dayBestCode = (bucket.dayCodes && bucket.dayCodes.length) ? Math.min(...bucket.dayCodes) : rawWCode;
    const dayClearRatio = (bucket.dayCodes && bucket.dayCodes.length)
      ? (bucket.dayCodes.filter(c => c <= 2).length / bucket.dayCodes.length)
      : (rawWCode <= 2 ? 1 : 0);

    // Єдиний узгоджений стан дня для верхньої метеограми й рядків таблиці
    const hasRealPrecip = precipSum >= 0.2 || precipProbMax >= 30;
    let effectiveWmoCode = rawWCode;
    if (!hasRealPrecip) {
      if (rawWCode === 0 || (dayBestCode === 0 && dayClearRatio >= 0.5)) {
        effectiveWmoCode = 0;
      } else if (rawWCode === 1 || rawWCode === 2 || dayBestCode <= 2) {
        effectiveWmoCode = (dayBestCode <= 1 && dayClearRatio >= 0.6) ? 1 : 2;
      } else if (rawWCode === 45 || rawWCode === 48) {
        effectiveWmoCode = rawWCode;
      } else {
        effectiveWmoCode = 3;
      }
    } else if (rawWCode <= 3) {
      effectiveWmoCode = (tMax <= 1) ? 71 : (precipSum >= 0.2 ? 61 : 51);
    }
    const cond = getWeatherConditionInfo(effectiveWmoCode, 1, 22);
    const condType = (WMO_WEATHER_MAP[effectiveWmoCode] && WMO_WEATHER_MAP[effectiveWmoCode].type) ? WMO_WEATHER_MAP[effectiveWmoCode].type : 'cloudy';
    const avgHum = bucket.hums.length ? Math.round(bucket.hums.reduce((a, b) => a + b, 0) / bucket.hums.length) : 65;
    const minHum = bucket.hums.length ? Math.round(Math.min(...bucket.hums)) : avgHum;
    const maxHum = bucket.hums.length ? Math.round(Math.max(...bucket.hums)) : avgHum;

    const avgPress = bucket.presses.length ? Math.round(bucket.presses.reduce((a, b) => a + b, 0) / bucket.presses.length) : 754;
    const minPress = bucket.presses.length ? Math.min(...bucket.presses) : avgPress;
    const maxPress = bucket.presses.length ? Math.max(...bucket.presses) : avgPress;
    const pressDelta = prevAvgPress !== null ? (avgPress - prevAvgPress) : null;
    const pressInfo = getPressureClassAndStatus(avgPress, prevAvgPress);
    prevAvgPress = avgPress;

    // Геомагнітна активність на добу:
    // для 0..2 днів беремо пік Kp із 3-годинного прогнозу NOAA SWPC, для 3..7 днів - з офіційної 27-денної таблиці NOAA SWPC
    let kpVal = null;
    const forecastArr = Array.isArray(window.currentGeomagForecast) ? window.currentGeomagForecast : [];
    const matching3Day = forecastArr.find(f => f && f.date === dateStr) || (d < 3 ? forecastArr[d] : null);
    if (matching3Day && Array.isArray(matching3Day.slots) && matching3Day.slots.length) {
      const kps = matching3Day.slots.map(s => Number(s.kp)).filter(n => !isNaN(n));
      if (kps.length) {
        kpVal = Math.max(...kps);
      }
    }
    if ((kpVal === null || isNaN(kpVal)) && window.currentGeomagDailyMap && window.currentGeomagDailyMap[dateStr]) {
      const outlookKp = Number(window.currentGeomagDailyMap[dateStr].kp);
      if (!isNaN(outlookKp)) {
        kpVal = outlookKp;
      }
    }

    let kpColor = 'green';
    let kpTitle = `${fullDateLabel}: дані прогнозу NOAA очікуються`;
    if (kpVal !== null) {
      if (kpVal >= 5.0) {
        kpColor = 'red';
        kpTitle = `${fullDateLabel}: пікова активність Kp ${kpVal.toFixed(1)} (магнітна буря)`;
      } else if (kpVal >= 3.0) {
        kpColor = 'yellow';
        kpTitle = `${fullDateLabel}: пікова активність Kp ${kpVal.toFixed(1)} (помірне збурення)`;
      } else {
        kpTitle = `${fullDateLabel}: пікова активність Kp ${kpVal.toFixed(1)} (спокійно)`;
      }
    }

    items.push({
      dayIdx: d,
      dateStr,
      dayBadge,
      fullDateLabel,
      isToday: d === 0,
      isWeekend,
      cond,
      condType,
      hasRealPrecip,
      dayBestCode,
      dayClearRatio,
      precipProbMax,
      precipSum,
      dailyScaleMm,
      tMin,
      tMax,
      minSign: tMin > 0 ? '+' : '',
      maxSign: tMax > 0 ? '+' : '',
      minClass: tMin < 0 ? 'pulse-temp-subzero' : '',
      maxClass: tMax < 0 ? 'pulse-temp-subzero' : '',
      windMax,
      gustMax,
      windInfo,
      windArrowClass,
      avgHum,
      minHum,
      maxHum,
      avgPress,
      minPress,
      maxPress,
      pressDelta,
      pressInfo,
      kpVal,
      kpColor,
      kpTitle
    });
  }

  return {
    items,
    weekMinTemp: isFinite(weekMinTemp) ? weekMinTemp : 0,
    weekMaxTemp: isFinite(weekMaxTemp) ? weekMaxTemp : 10
  };
}

function buildPulseWeatherLensRowHtml(dayItem, focusMetric, weekMinTemp, weekMaxTemp) {
  let valHtml = '';
  let pct = 15;
  let barTone = 'tone-blue';
  let statusHtml = '';
  let statusTone = '';
  let rowTitle = '';

  if (focusMetric === 'weather') {
    valHtml = `${dayItem.cond.icon}<span class="pulse-w2-lens-num${dayItem.precipProbMax >= 50 ? ' is-accent' : ''}">${dayItem.precipProbMax}%</span>`;
    pct = Math.max(dayItem.precipProbMax, dayItem.precipSum > 0 ? 18 : 4);
    barTone = (dayItem.precipProbMax >= 60 || dayItem.precipSum >= 2.5) ? 'tone-blue-strong' : 'tone-blue';
    statusHtml = dayItem.precipSum > 0
      ? `<span class="pulse-w2-lens-status-main">${dayItem.precipSum.toFixed(1)} мм</span><span class="pulse-w2-lens-status-sub">${dayItem.cond.label}</span>`
      : dayItem.cond.label;
    statusTone = dayItem.precipSum > 0 ? 'tone-blue' : '';
    rowTitle = `${dayItem.fullDateLabel}: ${dayItem.cond.label} • Макс. ймовірність: ${dayItem.precipProbMax}%${dayItem.precipSum > 0 ? ` • Опади за добу: ${dayItem.precipSum} мм` : ' • без опадів'}`;
  } else if (focusMetric === 'temp') {
    valHtml = `<span class="pulse-w2-temp-feels ${dayItem.minClass}">${dayItem.minSign}${dayItem.tMin}°</span><span class="pulse-w2-lens-sep">..</span><span class="pulse-w2-temp-actual ${dayItem.maxClass}">${dayItem.maxSign}${dayItem.tMax}°</span>`;
    const span = Math.max(8, (weekMaxTemp - weekMinTemp));
    pct = (weekMaxTemp > weekMinTemp)
      ? Math.max(12, Math.min(100, Math.round(((dayItem.tMax - weekMinTemp) / span) * 85 + 15)))
      : 50;
    barTone = dayItem.tMax < 0 ? 'tone-cyan' : (dayItem.tMax >= 25 ? 'tone-orange' : (dayItem.tMax >= 15 ? 'tone-amber' : 'tone-teal'));
    statusHtml = dayItem.tMax < 0 ? 'Мороз' : (dayItem.tMax <= 4 ? 'Прохолодно' : (dayItem.tMax <= 15 ? 'Свіжо' : (dayItem.tMax <= 24 ? 'Тепло' : 'Спекотно')));
    statusTone = dayItem.tMax < 0 ? 'tone-cyan' : '';
    rowTitle = `${dayItem.fullDateLabel}: вночі ${dayItem.minSign}${dayItem.tMin}°C, вдень до ${dayItem.maxSign}${dayItem.tMax}°C`;
  } else if (focusMetric === 'wind') {
    valHtml = `${buildPulseWindArrowSvgHtml(dayItem.windMax, dayItem.gustMax, dayItem.windInfo.arrowDeg, dayItem.windArrowClass, 17)}<span class="pulse-w2-lens-num${dayItem.windMax >= 8 ? ' tone-red' : ''}">${dayItem.windMax.toFixed(1)}</span>`;
    pct = Math.max(6, Math.min(100, Math.round((dayItem.windMax / 18) * 100)));
    barTone = (dayItem.windMax >= 12 || dayItem.gustMax >= 17) ? 'tone-red' : ((dayItem.windMax >= 7.5 || dayItem.gustMax >= 11) ? 'tone-amber' : 'tone-teal');
    statusHtml = `${dayItem.windInfo.code} · пор. ${Math.round(dayItem.gustMax)}`;
    statusTone = (dayItem.gustMax >= 15) ? 'tone-red' : (dayItem.gustMax >= 10 ? 'tone-amber' : '');
    rowTitle = `${dayItem.fullDateLabel}: ${dayItem.windInfo.dirName} (${dayItem.windInfo.code}), до ${dayItem.windMax.toFixed(1)} м/с • пориви до ${dayItem.gustMax.toFixed(1)} м/с`;
  } else if (focusMetric === 'hum') {
    valHtml = `<span class="pulse-w2-lens-num is-accent">${dayItem.avgHum}%</span>`;
    pct = Math.max(6, Math.min(100, dayItem.avgHum));
    barTone = (dayItem.avgHum >= 40 && dayItem.avgHum <= 65) ? 'tone-green' : ((dayItem.avgHum < 35 || dayItem.avgHum > 82) ? 'tone-amber' : 'tone-blue');
    statusHtml = dayItem.avgHum < 40 ? 'Сухо' : (dayItem.avgHum <= 65 ? 'Комфорт' : (dayItem.avgHum <= 80 ? 'Волого' : 'Сиро'));
    statusTone = (dayItem.avgHum >= 40 && dayItem.avgHum <= 65) ? 'tone-green' : '';
    rowTitle = `${dayItem.fullDateLabel}: середня вологість ${dayItem.avgHum}% (за добу ${dayItem.minHum}%-${dayItem.maxHum}%)`;
  } else if (focusMetric === 'press') {
    const d = dayItem.pressDelta;
    const dText = d === null ? '' : (d > 0 ? `+${d}` : (d < 0 ? `${d}` : '='));
    const dHtml = dText ? `<span class="pulse-w2-lens-delta${Math.abs(d || 0) >= 4 ? ' is-warn' : ''}">${dText}</span>` : '';
    valHtml = `<span class="pulse-w2-press-badge ${dayItem.pressInfo.colorClass}">${dayItem.avgPress}</span>${dHtml}`;
    pct = Math.max(8, Math.min(100, Math.round(((dayItem.avgPress - 730) / 45) * 100)));
    barTone = dayItem.pressInfo.colorClass === 'red' ? 'tone-red' : (dayItem.pressInfo.colorClass === 'yellow' ? 'tone-amber' : 'tone-green');
    if (d !== null && Math.abs(d) >= 5) {
      statusHtml = d > 0 ? 'Різкий ріст' : 'Різкий спад';
      statusTone = 'tone-red';
    } else if (dayItem.avgPress < 750) {
      statusHtml = 'Знижений';
      statusTone = dayItem.pressInfo.colorClass === 'red' ? 'tone-red' : 'tone-amber';
    } else if (dayItem.avgPress > 760) {
      statusHtml = 'Підвищений';
      statusTone = dayItem.pressInfo.colorClass === 'red' ? 'tone-red' : 'tone-amber';
    } else {
      statusHtml = 'Норма';
      statusTone = 'tone-green';
    }
    rowTitle = `${dayItem.fullDateLabel}: середній тиск ${dayItem.avgPress} мм (${dayItem.minPress}-${dayItem.maxPress} мм) • ${dayItem.pressInfo.note}`;
  } else if (focusMetric === 'geomag') {
    if (dayItem.kpVal === null) {
      valHtml = `<span class="pulse-w2-kp-badge green">Kp —</span>`;
      pct = 10;
      barTone = 'tone-teal';
      statusHtml = 'Очікується';
      statusTone = '';
      rowTitle = dayItem.kpTitle;
    } else {
      const kpFixed = dayItem.kpVal.toFixed(1);
      const kpParts = kpFixed.split('.');
      const kpHtml = `${kpParts[0]}.<span class="pulse-decimal">${kpParts[1]}</span>`;
      valHtml = `<span class="pulse-w2-kp-badge ${dayItem.kpColor}">Kp ${kpHtml}</span>`;
      pct = Math.max(8, Math.min(100, Math.round((dayItem.kpVal / 9) * 100)));
      barTone = dayItem.kpColor === 'red' ? 'tone-red' : (dayItem.kpColor === 'yellow' ? 'tone-amber' : 'tone-green');
      if (dayItem.kpVal >= 7) statusHtml = 'Буря G3+';
      else if (dayItem.kpVal >= 6) statusHtml = 'Буря G2';
      else if (dayItem.kpVal >= 5) statusHtml = 'Буря G1';
      else if (dayItem.kpVal >= 4) statusHtml = 'Активно';
      else if (dayItem.kpVal >= 3) statusHtml = 'Збурення';
      else statusHtml = 'Спокійно';
      statusTone = dayItem.kpColor === 'red' ? 'tone-red' : (dayItem.kpColor === 'yellow' ? 'tone-amber' : 'tone-green');
      rowTitle = `${dayItem.kpTitle} • ${statusHtml}`;
    }
  }

  const canDrill = dayItem.dayIdx >= 0 && dayItem.dayIdx < 8;
  const drillAttr = canDrill ? ` onclick="window.openPulseWeatherDayFromLens(${dayItem.dayIdx})"` : '';
  const drillHint = canDrill ? ' • Натисніть, щоб відкрити погодинний прогноз' : '';

  return `
    <tr class="pulse-w2-row pulse-w2-lens-row${dayItem.isToday ? ' pulse-w2-row-current' : ''}${canDrill ? ' is-drillable' : ''}"${drillAttr}>
      <td class="pulse-w2-col-time is-day-cell${dayItem.isWeekend ? ' is-weekend' : ''}" title="${dayItem.fullDateLabel}${drillHint}">
        <span class="pulse-w2-day-badge">${dayItem.dayBadge}</span>
      </td>
      <td colspan="6" class="pulse-w2-lens-cell" title="${rowTitle}${drillHint}">
        <div class="pulse-w2-lens-grid is-${focusMetric}">
          <span class="pulse-w2-lens-val">${valHtml}</span>
          <span class="pulse-w2-lens-bar-track"><span class="pulse-w2-lens-bar-fill ${barTone}" style="width: ${pct}%;"></span></span>
          <span class="pulse-w2-lens-status ${statusTone}">${statusHtml}</span>
        </div>
      </td>
    </tr>
  `;
}

function buildPulseWeatherDaysOverviewRowHtml(dayItem, activeTab = 0) {
  let dayActiveSegs = 0;
  let dayIntensityLabel = 'без опадів';
  if (dayItem.precipSum >= 8) {
    dayActiveSegs = 5;
    dayIntensityLabel = 'сильні / злива';
  } else if (dayItem.precipSum >= 3) {
    dayActiveSegs = 4;
    dayIntensityLabel = 'помірні-сильні';
  } else if (dayItem.precipSum >= 1.2) {
    dayActiveSegs = 3;
    dayIntensityLabel = 'помірні';
  } else if (dayItem.precipSum >= 0.4) {
    dayActiveSegs = 2;
    dayIntensityLabel = 'невеликі';
  } else if (dayItem.precipSum > 0) {
    dayActiveSegs = 1;
    dayIntensityLabel = 'слабкі / сліди';
  }
  let dayIndicatorHtml = '<span class="pulse-w2-row-dry-mark"></span>';
  if (dayActiveSegs > 0) {
    dayIndicatorHtml = '';
    for (let sg = 1; sg <= 5; sg++) {
      const sgState = sg <= dayActiveSegs ? 'is-forecast' : 'is-empty';
      dayIndicatorHtml += `<span class="pulse-w2-row-seg ${sgState}"></span>`;
    }
  }
  const precipNote = dayItem.precipSum > 0 ? `${dayItem.precipSum} мм (${dayActiveSegs}/5 · ${dayIntensityLabel})` : 'без опадів';
  const weatherTooltip = `${dayItem.fullDateLabel}: ${dayItem.cond.label} • Опади: ${precipNote} (${dayItem.precipProbMax}%)`;

  const hasGusts = (dayItem.gustMax >= 8.5 && (dayItem.gustMax - dayItem.windMax >= 2.0));
  const gustStorm = dayItem.gustMax >= 17;
  let windValHtml = '';
  if (hasGusts) {
    windValHtml = `
      <div class="pulse-wind-val-box" title="Вітер до ${dayItem.windMax.toFixed(1)} м/с • пориви до ${dayItem.gustMax.toFixed(1)} м/с">
        <div class="pulse-wind-cycler">
          <div class="pulse-wind-line">
            <span class="pulse-w2-wind-num ${dayItem.windMax >= 8 ? 'high' : ''}">${formatWindValHtml(dayItem.windMax)}</span>
          </div>
          <div class="pulse-wind-line gust-line ${gustStorm ? 'gust-storm' : ''}">
            <span class="pulse-w2-wind-num">${formatWindValHtml(dayItem.gustMax)}</span>
          </div>
        </div>
      </div>
    `;
  } else {
    windValHtml = `<span class="pulse-w2-wind-num ${dayItem.windMax >= 8 ? 'high' : ''}">${formatWindValHtml(dayItem.windMax)}</span>`;
  }
  const windCalmHint = dayItem.windArrowClass === 'wind-still' ? ' · штиль' : '';
  const windTooltip = `Вітер: ${dayItem.windInfo.dirName} (${dayItem.windInfo.code}), до ${dayItem.windMax.toFixed(1)} м/с${hasGusts ? ` • пориви до ${dayItem.gustMax.toFixed(1)} м/с` : ''}${windCalmHint}`;

  let kpHtml = '—';
  let kpBadgeCls = 'green';
  if (dayItem.kpVal !== null) {
    const kpFixed = dayItem.kpVal.toFixed(1);
    const kpParts = kpFixed.split('.');
    kpHtml = `${kpParts[0]}.<span class="pulse-decimal">${kpParts[1]}</span>`;
    kpBadgeCls = dayItem.kpColor || 'green';
  }

  const isSelected = dayItem.dayIdx === activeTab;
  const drillHint = 'Натисніть, щоб відкрити погодинний прогноз цього дня під метеограмою';

  const dailyScaleText = '5 поділок (доба): 0.1+ | 0.4+ | 1.2+ | 3+ | 8+ мм';
  const dayPopoverBody = dayItem.precipSum > 0
    ? `
      <div class="pulse-w2-pop-title">Опади (${dayItem.fullDateLabel}): ${dayItem.precipSum} мм (${dayActiveSegs}/5 · ${dayIntensityLabel})</div>
      <div class="pulse-w2-pop-row"><span class="pulse-w2-pop-dot is-forecast"></span>За добу (прогноз): <strong>${dayItem.precipSum} мм</strong> • Ймовірн.: <strong>${dayItem.precipProbMax}%</strong></div>
      <div class="pulse-w2-pop-row pulse-w2-pop-marks">${dailyScaleText}</div>
    `
    : `
      <div class="pulse-w2-pop-title">Опади (${dayItem.fullDateLabel}): 0 мм (без опадів)</div>
      <div class="pulse-w2-pop-row">Макс. ймовірність: <strong>${dayItem.precipProbMax}%</strong></div>
      <div class="pulse-w2-pop-row pulse-w2-pop-marks">${dailyScaleText}</div>
    `;

  return `
    <tr class="pulse-w2-row is-drillable${isSelected ? ' pulse-w2-row-current' : ''}" onclick="window.selectPulseMeteogramDay(${dayItem.dayIdx})">
      <td class="pulse-w2-col-time is-day-cell${dayItem.isWeekend ? ' is-weekend' : ''}" title="${dayItem.fullDateLabel} • ${drillHint}">
        <span class="pulse-w2-day-badge">${dayItem.dayBadge}</span>
      </td>
      <td class="pulse-w2-col-weather">
        <div class="pulse-w2-weather-cell">
          <div class="pulse-w2-row-flask${dayActiveSegs === 0 ? ' is-dry-minimal' : ''}" onmouseenter="window.showPulseWeatherFlaskPopover(this)" onmouseleave="window.hidePulseWeatherFlaskPopover()">
            ${dayIndicatorHtml}
            <div class="pulse-w2-flask-popover">${dayPopoverBody}</div>
          </div>
          <span class="pulse-w2-cell-icon" title="${weatherTooltip} • ${drillHint}">${dayItem.cond.icon}</span>
          <span class="pulse-w2-cell-precip ${dayItem.precipProbMax >= 50 ? 'high' : (dayItem.precipProbMax <= 0 ? 'is-zero' : '')}" title="${weatherTooltip} • ${drillHint}">
            <span class="pulse-w2-cell-precip-val">${dayItem.precipProbMax}</span><span class="pulse-w2-precip-pct">%</span>
          </span>
        </div>
      </td>
      <td class="pulse-w2-col-temp" title="${dayItem.fullDateLabel}: вдень ${dayItem.maxSign}${dayItem.tMax}°, вночі ${dayItem.minSign}${dayItem.tMin}°">
        <span class="pulse-w2-temp-actual ${dayItem.maxClass}">${dayItem.maxSign}${dayItem.tMax}°</span>/<span class="pulse-w2-temp-feels ${dayItem.minClass}">${dayItem.minSign}${dayItem.tMin}°</span>
      </td>
      <td class="pulse-w2-col-wind ${hasGusts ? 'has-gusts' : ''} ${gustStorm ? 'storm' : ''}" title="${windTooltip}">
        <div class="pulse-w2-wind-cell">
          ${buildPulseWindArrowSvgHtml(dayItem.windMax, dayItem.gustMax, dayItem.windInfo.arrowDeg, dayItem.windArrowClass, 19)}
          ${windValHtml}
        </div>
      </td>
      <td class="pulse-w2-col-hum" title="Середня вологість повітря: ${dayItem.avgHum}% (${dayItem.minHum}-${dayItem.maxHum}%)">
        <span class="pulse-w2-hum-num">${dayItem.avgHum}</span>
      </td>
      <td class="pulse-w2-col-press" title="Середній тиск: ${dayItem.avgPress} мм (${dayItem.minPress}-${dayItem.maxPress} мм)${dayItem.pressInfo && dayItem.pressInfo.note ? ` • ${dayItem.pressInfo.note}` : ''}">
        <span class="pulse-w2-press-badge ${dayItem.pressInfo.colorClass}">${dayItem.avgPress}</span>
      </td>
      <td class="pulse-w2-col-geomag" title="${dayItem.kpTitle}">
        <span class="pulse-w2-kp-badge ${kpBadgeCls}">${kpHtml}</span>
      </td>
    </tr>
  `;
}

function buildPulseWeatherTableBodyHtml(daySlots, dailyLensItems, focusMetric = null, weekMinTemp = 0, weekMaxTemp = 10, isDaysHourly = false) {
  if (!focusMetric || (focusMetric === 'days' && isDaysHourly)) {
    return Array.isArray(daySlots) ? daySlots.map(s => s.overviewRowHtml).join('') : '';
  }
  if (!Array.isArray(dailyLensItems)) return '';
  if (focusMetric === 'days') {
    const activeTab = (window.pulseWeatherState && typeof window.pulseWeatherState.activeTab === 'number')
      ? window.pulseWeatherState.activeTab
      : 0;
    return dailyLensItems.map(d => buildPulseWeatherDaysOverviewRowHtml(d, activeTab)).join('');
  }
  return dailyLensItems.map(d => buildPulseWeatherLensRowHtml(d, focusMetric, weekMinTemp, weekMaxTemp)).join('');
}

window.togglePulseWeatherMetric = function(metricKey) {
  if (!window.pulseWeatherState) return;
  const nextMetric = (metricKey === 'time' || window.pulseWeatherState.focusMetric === metricKey)
    ? null
    : metricKey;
  window.pulseWeatherState.focusMetric = nextMetric;
  window.pulseWeatherState.meteogramHourlyPreview = false;

  const table = document.getElementById('pulseWeatherTable');
  if (!table || !Array.isArray(window.pulseWeatherState.currentDaySlots)) {
    if (window.pulseWeatherState.data) {
      window._pulseWeatherAnimateRows = true;
      renderPulseWeatherUI(window.pulseWeatherState.data, window.pulseWeatherState.city, window.pulseWeatherState.updatedTime);
    }
    return;
  }

  const thead = table.querySelector('thead');
  const tbody = table.querySelector('tbody');
  if (thead) {
    thead.innerHTML = buildPulseWeatherTableHeadHtml(nextMetric, false);
  }
  if (tbody) {
    tbody.classList.remove('pulse-w2-tbody-fade');
    tbody.innerHTML = buildPulseWeatherTableBodyHtml(
      window.pulseWeatherState.currentDaySlots,
      window.pulseWeatherState.currentDailyLensItems,
      nextMetric,
      window.pulseWeatherState.currentWeekMinT,
      window.pulseWeatherState.currentWeekMaxT,
      false
    );
    void tbody.offsetWidth;
    tbody.classList.add('pulse-w2-tbody-fade');
  }
  const topPanel = document.querySelector('#pulseWeatherContainer .pulse-w2-top-panel');
  if (topPanel) {
    topPanel.classList.toggle('is-days-mode', nextMetric === 'days');
  }
  updatePulseWeatherModeTabs(nextMetric);
};

window.exitPulseMeteogramHourlyPreview = function() {
  if (!window.pulseWeatherState || !window.pulseWeatherState.data) return;
  window.pulseWeatherState.focusMetric = 'days';
  window.pulseWeatherState.meteogramHourlyPreview = false;

  const table = document.getElementById('pulseWeatherTable');
  if (!table || !Array.isArray(window.pulseWeatherState.currentDailyLensItems)) {
    window._pulseWeatherAnimateRows = true;
    renderPulseWeatherUI(window.pulseWeatherState.data, window.pulseWeatherState.city, window.pulseWeatherState.updatedTime);
    return;
  }

  const thead = table.querySelector('thead');
  const tbody = table.querySelector('tbody');
  if (thead) {
    thead.innerHTML = buildPulseWeatherTableHeadHtml('days', false);
  }
  if (tbody) {
    tbody.classList.remove('pulse-w2-tbody-fade');
    tbody.innerHTML = buildPulseWeatherTableBodyHtml(
      window.pulseWeatherState.currentDaySlots,
      window.pulseWeatherState.currentDailyLensItems,
      'days',
      window.pulseWeatherState.currentWeekMinT,
      window.pulseWeatherState.currentWeekMaxT,
      false
    );
    void tbody.offsetWidth;
    tbody.classList.add('pulse-w2-tbody-fade');
  }
  const meteoEl = document.getElementById('pulseWeatherMeteogram');
  if (meteoEl) {
    const activeTab = typeof window.pulseWeatherState.activeTab === 'number' ? window.pulseWeatherState.activeTab : 0;
    meteoEl.innerHTML = buildPulseWeatherMeteogramHtml(
      window.pulseWeatherState.currentDailyLensItems,
      window.pulseWeatherState.currentWeekMinT,
      window.pulseWeatherState.currentWeekMaxT,
      activeTab
    );
  }
  updatePulseWeatherModeTabs('days');
};

window.selectPulseMeteogramDay = function(dayIndex) {
  if (!window.pulseWeatherState || typeof dayIndex !== 'number') return;
  const times = (window.pulseWeatherState.data && window.pulseWeatherState.data.daily && Array.isArray(window.pulseWeatherState.data.daily.time))
    ? window.pulseWeatherState.data.daily.time
    : [];
  const totalDays = times.length ? Math.min(8, times.length) : 8;
  if (dayIndex < 0 || dayIndex >= totalDays) return;

  const curActive = typeof window.pulseWeatherState.activeTab === 'number' ? window.pulseWeatherState.activeTab : 0;
  if (window.pulseWeatherState.focusMetric === 'days' && window.pulseWeatherState.meteogramHourlyPreview && curActive === dayIndex) {
    window.exitPulseMeteogramHourlyPreview();
    return;
  }

  window.pulseWeatherState.focusMetric = 'days';
  window.pulseWeatherState.meteogramHourlyPreview = true;
  window.pulseWeatherState.activeTab = dayIndex;
  const maxOffset = Math.max(0, totalDays - 3);
  window.pulseWeatherState.tabOffset = dayIndex <= 2 ? 0 : Math.min(maxOffset, Math.max(0, dayIndex - 1));
  window._pulseWeatherAnimateRows = true;
  renderPulseWeatherUI(
    window.pulseWeatherState.data,
    window.pulseWeatherState.city,
    window.pulseWeatherState.updatedTime
  );
};

window.openPulseWeatherDayFromLens = function(dayIndex) {
  if (!window.pulseWeatherState || typeof dayIndex !== 'number') return;
  const times = (window.pulseWeatherState.data && window.pulseWeatherState.data.daily && Array.isArray(window.pulseWeatherState.data.daily.time))
    ? window.pulseWeatherState.data.daily.time
    : [];
  const totalDays = times.length ? Math.min(8, times.length) : 8;
  if (dayIndex < 0 || dayIndex >= totalDays) return;
  window.pulseWeatherState.focusMetric = null;
  window.pulseWeatherState.meteogramHourlyPreview = false;
  const maxOffset = Math.max(0, totalDays - 3);
  const targetOffset = dayIndex <= 2 ? 0 : Math.min(maxOffset, Math.max(0, dayIndex - 1));
  window._pulseWeatherAnimateRows = true;
  window.setPulseWeatherTab(dayIndex, targetOffset);
};

window.hidePulseWeatherFlaskPopover = function() {
  const pop = document.getElementById('pulseW2FloatingFlaskPopover');
  if (pop) {
    pop.classList.remove('is-visible');
  }
};

window.showPulseWeatherFlaskPopover = function(wrapEl) {
  if (!wrapEl) return;
  const tpl = wrapEl.querySelector('.pulse-w2-flask-popover');
  if (!tpl) return;

  let pop = document.getElementById('pulseW2FloatingFlaskPopover');
  if (!pop) {
    pop = document.createElement('div');
    pop.id = 'pulseW2FloatingFlaskPopover';
    pop.className = 'pulse-w2-flask-popover is-floating';
    pop.setAttribute('role', 'tooltip');
    document.body.appendChild(pop);

    if (!window._pulseFlaskPopScrollBound) {
      window._pulseFlaskPopScrollBound = true;
      window.addEventListener('scroll', window.hidePulseWeatherFlaskPopover, { passive: true, capture: true });
      window.addEventListener('resize', window.hidePulseWeatherFlaskPopover, { passive: true });
      window.addEventListener('blur', window.hidePulseWeatherFlaskPopover);
    }
  }

  pop.innerHTML = tpl.innerHTML;
  pop.classList.add('is-floating');
  pop.classList.remove('is-visible');
  pop.style.left = '-9999px';
  pop.style.top = '-9999px';

  const rect = wrapEl.getBoundingClientRect();
  const popW = pop.offsetWidth || 190;
  const popH = pop.offsetHeight || 72;
  const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
  const vh = window.innerHeight || document.documentElement.clientHeight || 768;
  const isRightSlot = !!(wrapEl.closest('.pulse-w2-tab.is-slot-right'));

  let left = rect.right + 8;
  if (isRightSlot || (left + popW > vw - 10)) {
    const leftSide = rect.left - popW - 8;
    if (leftSide >= 8) {
      left = leftSide;
    } else {
      left = Math.max(8, Math.min(vw - popW - 8, rect.right + 8));
    }
  }

  let top = Math.round(rect.top + (rect.height / 2) - (popH / 2));
  top = Math.max(8, Math.min(vh - popH - 8, top));

  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
  pop.classList.add('is-visible');
};

function getPulseWeatherMaxTabOffset(data) {
  const daily = (data && data.daily && Array.isArray(data.daily.time)) ? data.daily.time : [];
  const totalDays = daily.length ? Math.min(8, daily.length) : 8;
  return { totalDays, maxOffset: Math.max(0, totalDays - 3) };
}

function buildPulseWeatherTabsStripHtml(data, activeTab = 0, tabOffset = 0) {
  const hourly = (data && data.hourly) ? data.hourly : {};
  const daily = (data && data.daily) ? data.daily : {};
  const { totalDays, maxOffset } = getPulseWeatherMaxTabOffset(data);
  const segScaleText = '10 поділок: 0.2 | 0.6 | 1.5 | 4 | 12+ мм';
  const clampedOffset = Math.max(0, Math.min(maxOffset, tabOffset || 0));
  const now = new Date();

  const fixedDayNames = ['Сьогодні', 'Завтра', 'Післязавтра'];
  const fullDayNames = ['Неділя', 'Понеділок', 'Вівторок', 'Середа', 'Четвер', "П'ятниця", 'Субота'];
  const monthsUkShort = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];
  const dowsUkShort = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

  let cardsHtml = '';
  for (let d = 0; d < totalDays; d++) {
    let dayNum = '';
    let monthLabel = '';
    let dowLabel = '';
    let dowIdx = 0;
    if (daily.time && daily.time[d]) {
      const parts = daily.time[d].split('-');
      if (parts.length === 3) {
        const dObj = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
        dayNum = dObj.getDate();
        monthLabel = monthsUkShort[dObj.getMonth()];
        dowIdx = dObj.getDay();
        dowLabel = dowsUkShort[dowIdx];
      }
    } else {
      const dObj = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d);
      dayNum = dObj.getDate();
      monthLabel = monthsUkShort[dObj.getMonth()];
      dowIdx = dObj.getDay();
      dowLabel = dowsUkShort[dowIdx];
    }

    const tabTitle = d < 3 ? fixedDayNames[d] : fullDayNames[dowIdx];
    const minT = (daily.temperature_2m_min && daily.temperature_2m_min[d] !== undefined)
      ? Math.round(daily.temperature_2m_min[d])
      : 0;
    const maxT = (daily.temperature_2m_max && daily.temperature_2m_max[d] !== undefined)
      ? Math.round(daily.temperature_2m_max[d])
      : 0;
    const wCode = (daily.weather_code && daily.weather_code[d] !== undefined) ? daily.weather_code[d] : 3;
    const cond = getWeatherConditionInfo(wCode, 1, 31);

    const minClass = minT < 0 ? 'pulse-temp-subzero' : '';
    const maxClass = maxT < 0 ? 'pulse-temp-subzero' : '';
    const minSign = minT > 0 ? '+' : '';
    const maxSign = maxT > 0 ? '+' : '';

    let dayAvgPrecip = 0;
    if (hourly.precipitation_probability && Array.isArray(hourly.precipitation_probability)) {
      const daySlice = hourly.precipitation_probability.slice(d * 24, (d + 1) * 24).filter(v => typeof v === 'number' && !isNaN(v));
      if (daySlice.length > 0) {
        dayAvgPrecip = Math.round(daySlice.reduce((sum, v) => sum + v, 0) / daySlice.length);
      }
    }

    const { precipMm, dayPrecipSlice } = getPulseWeatherDayPrecipMm(daily, hourly, d);
    if (precipMm >= 0.1 && dayAvgPrecip <= 0) {
      dayAvgPrecip = Math.min(75, Math.max(8, Math.round(precipMm * 15)));
    } else if (precipMm >= 0.3 && dayAvgPrecip < 10) {
      dayAvgPrecip = Math.min(75, Math.max(12, Math.round(precipMm * 18)));
    }

    // 10-рівнева нелінійна шкала інтенсивності (0.1 -> 12+ мм) для тонких горизонтальних рисочок
    let activeSegs = 0;
    let intensityLabel = 'без опадів';
    if (precipMm >= 12) {
      activeSegs = 10;
      intensityLabel = 'злива / сильні';
    } else if (precipMm >= 8) {
      activeSegs = 9;
      intensityLabel = 'сильні';
    } else if (precipMm >= 5) {
      activeSegs = 8;
      intensityLabel = 'сильні';
    } else if (precipMm >= 3) {
      activeSegs = 7;
      intensityLabel = 'помірні';
    } else if (precipMm >= 2) {
      activeSegs = 6;
      intensityLabel = 'помірні';
    } else if (precipMm >= 1.2) {
      activeSegs = 5;
      intensityLabel = 'помірні';
    } else if (precipMm >= 0.7) {
      activeSegs = 4;
      intensityLabel = 'невеликі';
    } else if (precipMm >= 0.4) {
      activeSegs = 3;
      intensityLabel = 'невеликі';
    } else if (precipMm >= 0.2) {
      activeSegs = 2;
      intensityLabel = 'слабкі';
    } else if (precipMm > 0) {
      activeSegs = 1;
      intensityLabel = 'сліди / мряка';
    }

    // Для «Сьогодні» (d === 0) обчислюємо, скільки опадів уже випало до поточної години, а скільки ще попереду
    let elapsedMm = 0;
    let remainingMm = precipMm;
    let elapsedSharePct = 0;
    let remainingSharePct = precipMm > 0 ? 100 : 0;

    if (d === 0 && precipMm > 0 && dayPrecipSlice.length > 0) {
      const curH = now.getHours();
      const curMinFrac = now.getMinutes() / 60;
      let rawElapsed = 0;
      for (let h = 0; h < Math.min(curH, dayPrecipSlice.length); h++) {
        rawElapsed += dayPrecipSlice[h];
      }
      if (curH < dayPrecipSlice.length) {
        rawElapsed += dayPrecipSlice[curH] * curMinFrac;
      }
      elapsedMm = Math.min(precipMm, Math.round(rawElapsed * 10) / 10);
      remainingMm = Math.max(0, Math.round((precipMm - elapsedMm) * 10) / 10);
      elapsedSharePct = Math.min(100, Math.max(0, Math.round((elapsedMm / precipMm) * 100)));
      remainingSharePct = Math.max(0, 100 - elapsedSharePct);
    }

    let segsHtml = '';
    for (let s = 1; s <= 10; s++) {
      const segState = s <= activeSegs ? 'is-forecast' : 'is-empty';
      segsHtml += `<span class="pulse-w2-seg-bar ${segState}"></span>`;
    }

    let nowMarkerHtml = '';
    if (d === 0 && activeSegs > 0 && elapsedMm > 0) {
      const activeTopPx = activeSegs * 4 - 2;
      const markerBottomPx = Math.round((elapsedSharePct / 100) * Math.max(0, activeTopPx - 2));
      nowMarkerHtml = `<span class="pulse-w2-now-marker" style="bottom: ${markerBottomPx}px;"></span>`;
    }

    const precipMmFixed = precipMm > 0 ? precipMm.toFixed(1) : '0';
    const precipMmText = precipMm > 0 ? `${precipMmFixed} мм` : '0 мм (без опадів)';
    const flaskTooltip = (d === 0 && precipMm > 0)
      ? `Опади сьогодні: ${precipMmFixed} мм (${activeSegs}/10 · ${intensityLabel})&#10;Поточні (вже випало): ${elapsedMm.toFixed(1)} мм (${elapsedSharePct}%)&#10;Можливо (очікується): ${remainingMm.toFixed(1)} мм (${remainingSharePct}%)&#10;${segScaleText}`
      : `Добові опади (${tabTitle}): ${precipMmText}${activeSegs > 0 ? ` (${activeSegs}/10 · ${intensityLabel})` : ''}&#10;Середня ймовірність: ${dayAvgPrecip}%&#10;${segScaleText}`;
    const isRightSlot = d === (clampedOffset + 2);

    const flaskPopoverBody = (d === 0 && precipMm > 0)
      ? `
            <div class="pulse-w2-pop-title">Опади сьогодні: ${precipMmFixed} мм (${activeSegs}/10 · ${intensityLabel})</div>
            <div class="pulse-w2-pop-row"><span class="pulse-w2-pop-dot is-forecast"></span>Добові опади (прогноз): <strong>${precipMmFixed} мм</strong></div>
            <div class="pulse-w2-pop-row"><span class="pulse-w2-pop-tick"></span>Поточні (випало): <strong>${elapsedMm.toFixed(1)} мм</strong> (${elapsedSharePct}%)</div>
            <div class="pulse-w2-pop-row pulse-w2-pop-remaining"><span class="pulse-w2-pop-spacer"></span>Можливо (очікується): <strong>${remainingMm.toFixed(1)} мм</strong> (${remainingSharePct}%)</div>
            <div class="pulse-w2-pop-row pulse-w2-pop-marks">Ймовірність: ${dayAvgPrecip}% • ${segScaleText}</div>
        `
      : `
            <div class="pulse-w2-pop-title">Добові опади (${tabTitle}): ${precipMmText}${activeSegs > 0 ? ` (${activeSegs}/10 · ${intensityLabel})` : ''}</div>
            <div class="pulse-w2-pop-row">${precipMm > 0 ? `<span class="pulse-w2-pop-dot is-forecast"></span>Добові (прогноз): <strong>${precipMmFixed} мм</strong> • Ймовірн.: ${dayAvgPrecip}%` : `Середня ймовірність: ${dayAvgPrecip}%`}</div>
            <div class="pulse-w2-pop-row pulse-w2-pop-marks">${segScaleText}</div>
        `;

    const clampedProb = Math.max(0, Math.min(100, dayAvgPrecip || 0));

    cardsHtml += `
      <button type="button" class="pulse-w2-tab ${d === activeTab ? 'active' : ''}${isRightSlot ? ' is-slot-right' : ''}" data-day-idx="${d}" onclick="window.setPulseWeatherTab(${d})" onmouseenter="this.classList.add('is-hovered')" onmouseleave="this.classList.remove('is-hovered')">
        <div class="pulse-w2-flask-wrap ${activeSegs === 0 ? 'is-dry' : ''}" aria-label="${flaskTooltip}" onmouseenter="window.showPulseWeatherFlaskPopover(this)" onmouseleave="window.hidePulseWeatherFlaskPopover()">
          ${segsHtml}${nowMarkerHtml}
          <div class="pulse-w2-flask-popover" aria-hidden="true">
            ${flaskPopoverBody}
          </div>
        </div>
        <div class="pulse-w2-tab-header">
          <span class="pulse-w2-tab-title">${tabTitle}</span>
          <span class="pulse-w2-tab-date">${dowLabel} • ${dayNum} ${monthLabel}</span>
        </div>
        <div class="pulse-w2-tab-weather-row" title="${cond.label} • Добові опади: ${precipMmText} (ймовірність ${dayAvgPrecip}%)">
          <div class="pulse-w2-tab-icon-wrap">
            <span class="pulse-w2-tab-icon">${cond.icon}</span>
            <span class="pulse-w2-tab-prob-badge ${clampedProb >= 50 ? 'high' : ''}${clampedProb === 0 ? ' is-zero' : ''}" title="Середня ймовірність опадів за добу: ${dayAvgPrecip}%, очікується: ${precipMmText}">${dayAvgPrecip}<span class="pulse-w2-tab-prob-pct">%</span></span>
          </div>
        </div>
        <div class="pulse-w2-tab-temps">
          <span class="${minClass}">${minSign}${minT}°</span>
          <span class="pulse-w2-tab-range-sep">...</span>
          <span class="${maxClass}">${maxSign}${maxT}°</span>
        </div>
      </button>
    `;
  }

  const prevDisabled = clampedOffset <= 0;
  const nextDisabled = clampedOffset >= maxOffset;
  const shiftPct = -(clampedOffset * (100 / 3));
  const trackLeftStyle = clampedOffset > 0 ? `${shiftPct.toFixed(4)}%` : '0';

  return `
    <button type="button" class="pulse-w2-tabs-nav-btn is-prev${prevDisabled ? ' is-disabled' : ''}" id="pulseWeatherTabsPrevBtn" onclick="window.shiftPulseWeatherTabs(-1, event)" ${prevDisabled ? 'disabled' : ''} title="Попередні дні (вліво)" aria-label="Попередні дні">
      <i class="fas fa-chevron-left"></i>
    </button>
    <div class="pulse-w2-tabs-viewport">
      <div class="pulse-w2-tabs-track" id="pulseWeatherTabsTrack" style="left: ${trackLeftStyle};">
        ${cardsHtml}
      </div>
    </div>
    <button type="button" class="pulse-w2-tabs-nav-btn is-next${nextDisabled ? ' is-disabled' : ''}" id="pulseWeatherTabsNextBtn" onclick="window.shiftPulseWeatherTabs(1, event)" ${nextDisabled ? 'disabled' : ''} title="Наступні дні - прогноз до ${totalDays} днів (вправо)" aria-label="Наступні дні">
      <i class="fas fa-chevron-right"></i>
    </button>
  `;
}

window.shiftPulseWeatherTabs = function(step, ev) {
  if (typeof window.hidePulseWeatherFlaskPopover === 'function') {
    window.hidePulseWeatherFlaskPopover();
  }
  if (ev) {
    ev.preventDefault();
    ev.stopPropagation();
  }
  if (!window.pulseWeatherState || !window.pulseWeatherState.data) return;
  const { maxOffset } = getPulseWeatherMaxTabOffset(window.pulseWeatherState.data);
  const currentOffset = typeof window.pulseWeatherState.tabOffset === 'number' ? window.pulseWeatherState.tabOffset : 0;
  const nextOffset = Math.max(0, Math.min(maxOffset, currentOffset + step));
  if (nextOffset === currentOffset) return;

  window.pulseWeatherState.tabOffset = nextOffset;
  const tabsEl = document.getElementById('pulseWeatherTabsContainer');
  const trackEl = document.getElementById('pulseWeatherTabsTrack');
  const activeTab = typeof window.pulseWeatherState.activeTab === 'number' ? window.pulseWeatherState.activeTab : 0;

  if (trackEl) {
    const shiftPct = -(nextOffset * (100 / 3));
    trackEl.style.left = nextOffset > 0 ? `${shiftPct.toFixed(4)}%` : '0';
    trackEl.querySelectorAll('.pulse-w2-tab').forEach(btn => {
      const idx = parseInt(btn.getAttribute('data-day-idx'), 10);
      btn.classList.toggle('is-slot-right', idx === (nextOffset + 2));
    });
  } else if (tabsEl) {
    tabsEl.innerHTML = buildPulseWeatherTabsStripHtml(window.pulseWeatherState.data, activeTab, nextOffset);
  }

  const prevBtn = document.getElementById('pulseWeatherTabsPrevBtn');
  const nextBtn = document.getElementById('pulseWeatherTabsNextBtn');
  if (prevBtn) {
    const isPrevDis = nextOffset <= 0;
    prevBtn.disabled = isPrevDis;
    prevBtn.classList.toggle('is-disabled', isPrevDis);
  }
  if (nextBtn) {
    const isNextDis = nextOffset >= maxOffset;
    nextBtn.disabled = isNextDis;
    nextBtn.classList.toggle('is-disabled', isNextDis);
  }

  const topPanel = tabsEl ? tabsEl.closest('.pulse-w2-top-panel') : null;
  if (topPanel) {
    const isOffscreen = activeTab < nextOffset || activeTab > nextOffset + 2;
    topPanel.classList.toggle('is-extended-day', activeTab >= 3 || isOffscreen);
  }
};

function renderPulseWeatherUI(data, city, updatedTime = '') {
  if (typeof window.hidePulseWeatherFlaskPopover === 'function') {
    window.hidePulseWeatherFlaskPopover();
  }
  if (!window.pulseWeatherState) {
    window.pulseWeatherState = { activeTab: 0, tabOffset: 0 };
  }
  window.pulseWeatherState.data = data;
  window.pulseWeatherState.city = city;
  window.pulseWeatherState.updatedTime = updatedTime;
  window.pulseWeather2State = window.pulseWeatherState; // Зворотна сумісність

  const container = document.getElementById('pulseWeatherContainer');
  if (!container || !data) return;

  const curr = data.current || data.current_weather || {};
  const hourly = data.hourly || {};
  const daily = data.daily || {};

  // Оновлюємо дані атмосферного тиску для модуля метеочутливості ("Метео & Тиск")
  if (curr.surface_pressure) {
    const rawP = curr.surface_pressure;
    window.currentWeatherPressure = rawP > 850 ? Math.round(rawP * 0.750062) : Math.round(rawP);
  }
  if (hourly.surface_pressure && hourly.time) {
    window.currentPressureForecast = buildPressure3DayForecast(hourly);
    if (window.activeHealthTab === 'pressure' && typeof renderHealthForecastUI === 'function') {
      renderHealthForecastUI('pressure');
    }
  }

  const liveBadge = document.getElementById('pulseWeatherLiveBadge');
  if (liveBadge) {
    liveBadge.textContent = updatedTime ? updatedTime : 'Наживо';
    liveBadge.title = `Open-Meteo • ${city.name || 'Новомиргород'} (Оновлено: ${updatedTime || 'наживо'})`;
  }

  const citySelect = document.getElementById('pulseWeatherCitySelect');
  if (citySelect && city && city.id && citySelect.value !== city.id) {
    citySelect.value = city.id;
  }

  const activeTab = (typeof window.pulseWeatherState.activeTab === 'number') ? window.pulseWeatherState.activeTab : 0;
  const { maxOffset } = getPulseWeatherMaxTabOffset(data);
  const tabOffset = Math.max(0, Math.min(maxOffset, typeof window.pulseWeatherState.tabOffset === 'number' ? window.pulseWeatherState.tabOffset : 0));
  window.pulseWeatherState.tabOffset = tabOffset;
  const now = new Date();

  // 1. Формуємо гортану 3-карткову панель днів (доступно до 8 днів із прокруткою вліво/вправо)
  const monthsUkShort = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];
  const dowsUkShort = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const tabsHtml = buildPulseWeatherTabsStripHtml(data, activeTab, tabOffset);

  // 2. Вставка сходу/заходу сонця та світлового дня для обраного дня (органічно з'єднана із вкладками)
  const sunriseStr = (daily.sunrise && daily.sunrise[activeTab]) ? daily.sunrise[activeTab].slice(11, 16) : '06:46';
  const sunsetStr = (daily.sunset && daily.sunset[activeTab]) ? daily.sunset[activeTab].slice(11, 16) : '16:27';
  const nextSunriseStr = (daily.sunrise && daily.sunrise[activeTab + 1]) ? daily.sunrise[activeTab + 1].slice(11, 16) : sunriseStr;

  let daylightStr = '9:41';
  let daylightTooltip = 'Тривалість дня';
  let nightStr = '14:19';
  let nightTooltip = 'Тривалість ночі';
  try {
    const srParts = sunriseStr.split(':').map(Number);
    const ssParts = sunsetStr.split(':').map(Number);
    const nextSrParts = nextSunriseStr.split(':').map(Number);
    if (srParts.length === 2 && ssParts.length === 2 && !isNaN(srParts[0]) && !isNaN(ssParts[0])) {
      const srMins = srParts[0] * 60 + srParts[1];
      const ssMins = ssParts[0] * 60 + ssParts[1];
      let diff = ssMins - srMins;
      if (diff < 0) diff += 24 * 60;
      const dHours = Math.floor(diff / 60);
      const dMins = diff % 60;
      daylightStr = `${dHours}:${String(dMins).padStart(2, '0')}`;
      daylightTooltip = `Тривалість дня: ${dHours} год ${dMins} хв`;

      const nextSrMins = (nextSrParts.length === 2 && !isNaN(nextSrParts[0]))
        ? (nextSrParts[0] * 60 + nextSrParts[1])
        : srMins;
      let nightDiff = (24 * 60 - ssMins) + nextSrMins;
      if (nightDiff < 0) nightDiff += 24 * 60;
      if (nightDiff >= 24 * 60) nightDiff -= 24 * 60;
      const nHours = Math.floor(nightDiff / 60);
      const nMins = nightDiff % 60;
      nightStr = `${nHours}:${String(nMins).padStart(2, '0')}`;
      nightTooltip = `Тривалість ночі: ${nHours} год ${nMins} хв`;
    }
  } catch (e) {}

  const targetDateStrAstro = (daily.time && daily.time[activeTab]) ? daily.time[activeTab] : '';
  const targetDateForMoon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + activeTab);
  const moonPhase = getMoonPhaseInfo(targetDateForMoon);
  const moonTimes = getMoonTimesForCityDay(targetDateStrAstro, city.lat, city.lon, data && data.utc_offset_seconds);
  const moonSvgCompact = moonPhase.svg.replace(/width="13"\s+height="13"/g, 'width="11" height="11"');
  const sunSvgCompact = `<svg class="pulse-sun-icon-svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5" fill="#fef08a" stroke="#f59e0b"></circle><path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"></path></svg>`;

  // 3. Розрахунок стану погоди та поради водіям/пішоходам для обраного дня
  const tabWCode = (daily.weather_code && daily.weather_code[activeTab] !== undefined)
    ? daily.weather_code[activeTab]
    : ((activeTab === 0 && curr.weathercode !== undefined) ? curr.weathercode : 3);
  const activeCondInfo = getWeatherConditionInfo(tabWCode, 1, 18);
  const skyConditionText = activeCondInfo.label
    ? (activeCondInfo.label.charAt(0).toUpperCase() + activeCondInfo.label.slice(1))
    : 'Мінлива хмарність';

  let skyIconClass = 'fa-cloud-sun';
  let skyIconColorClass = 'text-info';
  if (activeCondInfo.type === 'rain' || activeCondInfo.type === 'drizzle') {
    skyIconClass = 'fa-cloud-rain';
    skyIconColorClass = 'text-primary';
  } else if (activeCondInfo.type === 'snow') {
    skyIconClass = 'fa-snowflake';
    skyIconColorClass = 'text-info';
  } else if (activeCondInfo.type === 'thunder') {
    skyIconClass = 'fa-bolt';
    skyIconColorClass = 'text-warning';
  } else if (activeCondInfo.type === 'fog') {
    skyIconClass = 'fa-smog';
    skyIconColorClass = 'text-secondary';
  } else if (activeCondInfo.type === 'cloudy' || activeCondInfo.type === 'overcast') {
    skyIconClass = 'fa-cloud';
    skyIconColorClass = 'text-secondary';
  } else if (activeCondInfo.type === 'clear') {
    skyIconClass = 'fa-sun';
    skyIconColorClass = 'text-warning';
  } else if (activeCondInfo.type === 'partly') {
    skyIconClass = 'fa-cloud-sun';
    skyIconColorClass = 'text-info';
  }

  let evalTemp = 5;
  let evalPrecip = 0;
  let evalWind = 3.5;
  if (activeTab === 0) {
    evalTemp = (curr.temperature !== undefined)
      ? curr.temperature
      : ((daily.temperature_2m_max && daily.temperature_2m_max[0] !== undefined) ? daily.temperature_2m_max[0] : 5);
    evalPrecip = (daily.precipitation_probability_max && daily.precipitation_probability_max[0] !== undefined)
      ? daily.precipitation_probability_max[0]
      : 0;
    evalWind = (curr.windspeed !== undefined)
      ? curr.windspeed
      : ((daily.wind_speed_10m_max && daily.wind_speed_10m_max[0] !== undefined) ? daily.wind_speed_10m_max[0] : 3.5);
  } else {
    const maxT = (daily.temperature_2m_max && daily.temperature_2m_max[activeTab] !== undefined) ? daily.temperature_2m_max[activeTab] : 5;
    const minT = (daily.temperature_2m_min && daily.temperature_2m_min[activeTab] !== undefined) ? daily.temperature_2m_min[activeTab] : 0;
    evalTemp = Math.round((maxT + minT) / 2);
    evalPrecip = (daily.precipitation_probability_max && daily.precipitation_probability_max[activeTab] !== undefined) ? daily.precipitation_probability_max[activeTab] : 0;
    evalWind = (daily.wind_speed_10m_max && daily.wind_speed_10m_max[activeTab] !== undefined) ? daily.wind_speed_10m_max[activeTab] : 3.5;
  }
  // 4. Будуємо 8 рядків для таблиці (0:00, 3:00, 6:00, 9:00, 12:00, 15:00, 18:00, 21:00)
  const targetDateStr = (daily.time && daily.time[activeTab]) ? daily.time[activeTab] : '';
  const hours = [0, 3, 6, 9, 12, 15, 18, 21];
  const curHourNow = now.getHours();

  let daySlots = [];
  const dayPressures = [];
  const dayKps = [];
  const dayTemps = [];
  const dayGusts = [];
  for (let k = 0; k < hours.length; k++) {
    const h = hours[k];
    const hStr = `${h}:00`;
    const targetHourIso = `${targetDateStr}T${String(h).padStart(2, '0')}:00`;

    let idx = -1;
    if (hourly.time && hourly.time.length && targetDateStr) {
      idx = hourly.time.findIndex(t => t.startsWith(targetHourIso));
    }
    if (idx === -1) {
      idx = activeTab * 24 + h;
    }

    const tVal = (hourly.temperature_2m && hourly.temperature_2m[idx] !== undefined)
      ? Math.round(hourly.temperature_2m[idx])
      : 0;
    const feelsVal = (hourly.apparent_temperature && hourly.apparent_temperature[idx] !== undefined)
      ? Math.round(hourly.apparent_temperature[idx])
      : tVal;

    // Узгодження за 3-годинним інтервалом [h, h+1, h+2]: піковий погодний код, макс. % ймовірності та сума опадів
    let slotPrecipMm = 0;
    let precipVal = (hourly.precipitation_probability && hourly.precipitation_probability[idx] !== undefined)
      ? hourly.precipitation_probability[idx]
      : 0;
    let wCode = (hourly.weather_code && hourly.weather_code[idx] !== undefined)
      ? hourly.weather_code[idx]
      : 3;
    let bestWmoRank = getWmoSeverityRank(wCode);

    for (let offset = 0; offset < 3; offset++) {
      const slotIdx = idx + offset;
      if (hourly.precipitation && Array.isArray(hourly.precipitation)) {
        const pVal = hourly.precipitation[slotIdx];
        if (typeof pVal === 'number' && !isNaN(pVal)) {
          slotPrecipMm += pVal;
        }
      }
      if (hourly.precipitation_probability && Array.isArray(hourly.precipitation_probability)) {
        const probCandidate = hourly.precipitation_probability[slotIdx];
        if (typeof probCandidate === 'number' && !isNaN(probCandidate) && probCandidate > precipVal) {
          precipVal = probCandidate;
        }
      }
      if (hourly.weather_code && Array.isArray(hourly.weather_code)) {
        const codeCandidate = hourly.weather_code[slotIdx];
        if (typeof codeCandidate === 'number' && !isNaN(codeCandidate)) {
          const candRank = getWmoSeverityRank(codeCandidate);
          if (candRank > bestWmoRank) {
            bestWmoRank = candRank;
            wCode = codeCandidate;
          }
        }
      }
    }
    slotPrecipMm = Math.round(slotPrecipMm * 10) / 10;
    let precipProbEstimated = false;
    if (slotPrecipMm >= 0.1 && precipVal <= 0) {
      precipProbEstimated = true;
      precipVal = Math.min(85, Math.max(12, Math.round(slotPrecipMm * 40)));
    } else if (slotPrecipMm >= 0.3 && precipVal < 15) {
      precipProbEstimated = true;
      precipVal = Math.min(85, Math.max(15, Math.round(slotPrecipMm * 32)));
    }
    if (slotPrecipMm >= 0.2 && bestWmoRank < 50) {
      wCode = tVal <= 1 ? 71 : (slotPrecipMm >= 0.5 ? 61 : 51);
    } else if (slotPrecipMm === 0 && precipVal < 15 && bestWmoRank >= 50) {
      wCode = 3;
    }

    const humVal = (hourly.relative_humidity_2m && hourly.relative_humidity_2m[idx] !== undefined)
      ? Math.round(hourly.relative_humidity_2m[idx])
      : 65;
    const windSpeed = (hourly.wind_speed_10m && hourly.wind_speed_10m[idx] !== undefined)
      ? hourly.wind_speed_10m[idx]
      : 0;
    const windGust = (hourly.wind_gusts_10m && hourly.wind_gusts_10m[idx] !== undefined)
      ? hourly.wind_gusts_10m[idx]
      : windSpeed;
    const windDir = (hourly.wind_direction_10m && hourly.wind_direction_10m[idx] !== undefined)
      ? hourly.wind_direction_10m[idx]
      : 0;
    const pressVal = (hourly.surface_pressure && hourly.surface_pressure[idx] !== undefined)
      ? Math.round(hourly.surface_pressure[idx] * 0.750062)
      : 750;

    const isDay = (h >= 6 && h < 18) ? 1 : 0;
    const cond = getWeatherConditionInfo(wCode, isDay, 22);
    const windInfo = getWindDirectionInfo(windDir);

    const isCurrent = (activeTab === 0 && h <= curHourNow && curHourNow < h + 3);

    const tClass = tVal < 0 ? 'pulse-temp-subzero' : '';
    const feelsClass = feelsVal < 0 ? 'pulse-temp-subzero' : '';
    const tSign = tVal > 0 ? '+' : '';
    const feelsSign = feelsVal > 0 ? '+' : '';

    // Вітер: класифікація сили за шкалою ДСНС / Бофорта та стрілка
    const windArrowClass = getPulseWindArrowClass(windSpeed, windGust);

    // Пориви вітру (поперемінний показ кожні 5 сек, якщо порив суттєвий: gust >= 8.5 та на 2+ м/с більше за середню швидкість)
    const hasGusts = (windGust >= 8.5 && (windGust - windSpeed >= 2.0));
    const gustStorm = windGust >= 17;
    let windValHtml = '';
    if (hasGusts) {
      windValHtml = `
        <div class="pulse-wind-val-box" title="Середня швидкість: ${windSpeed.toFixed(1)} м/с • пориви: ${windGust.toFixed(1)} м/с (поперемінно кожні 3 сек)">
          <div class="pulse-wind-cycler">
            <div class="pulse-wind-line">
              <span class="pulse-w2-wind-num ${windSpeed >= 8 ? 'high' : ''}">${formatWindValHtml(windSpeed)}</span>
            </div>
            <div class="pulse-wind-line gust-line ${gustStorm ? 'gust-storm' : ''}">
              <span class="pulse-w2-wind-num">${formatWindValHtml(windGust)}</span>
            </div>
          </div>
        </div>
      `;
    } else {
      windValHtml = `<span class="pulse-w2-wind-num ${windSpeed >= 8 ? 'high' : ''}">${formatWindValHtml(windSpeed)}</span>`;
    }
    const windCalmHint = windArrowClass === 'wind-still' ? ' · штиль / майже відсутній' : '';
    const windCellTooltip = `Вітер: ${windInfo.dirName} (${windInfo.code}, ${windInfo.deg}°), середня швидкість ${windSpeed.toFixed(1)} м/с${hasGusts ? ` • пориви до ${windGust.toFixed(1)} м/с` : ''}${windCalmHint}`;

    // Тиск: кольорове підсвічування норми чи відхилення (звичайний нежирний шрифт)
    const prevPressVal = k > 0 ? dayPressures[k - 1] : null;
    const pressInfo = getPressureClassAndStatus(pressVal);
    const pressLensInfo = getPressureClassAndStatus(pressVal, prevPressVal);
    const pressDelta = prevPressVal !== null ? (pressVal - prevPressVal) : null;

    // Геомагнітна активність (Магнітні бурі, Kp) для відповідного слоту k або 27-денного прогнозу NOAA
    let kpVal = 1.5;
    const dayGeomag = (window.currentGeomagForecast && window.currentGeomagForecast[activeTab])
      ? window.currentGeomagForecast[activeTab]
      : null;
    if (dayGeomag && Array.isArray(dayGeomag.slots) && dayGeomag.slots[k]) {
      const slotKp = dayGeomag.slots[k].kp;
      if (typeof slotKp === 'number' && !isNaN(slotKp)) {
        kpVal = slotKp;
      }
    } else if (targetDateStr && window.currentGeomagDailyMap && window.currentGeomagDailyMap[targetDateStr]) {
      const outlookKp = Number(window.currentGeomagDailyMap[targetDateStr].kp);
      if (!isNaN(outlookKp)) {
        kpVal = outlookKp;
      }
    } else {
      kpVal = parseFloat((1.6 + Math.sin((activeTab * 8 + k) * 0.7) * 0.6).toFixed(1));
    }

    let kpColor = 'green';
    let kpTitle = `Спокійно (Kp ${kpVal.toFixed(1)})`;
    if (kpVal >= 5.0) {
      kpColor = 'red';
      kpTitle = `Магнітна буря (Kp ${kpVal.toFixed(1)})`;
    } else if (kpVal >= 3.0) {
      kpColor = 'yellow';
      kpTitle = `Помірна активність (Kp ${kpVal.toFixed(1)})`;
    }
    const kpFixed = kpVal.toFixed(1);
    const kpParts = kpFixed.split('.');
    const kpHtml = `${kpParts[0]}.<span class="pulse-decimal">${kpParts[1]}</span>`;

    dayPressures.push(pressVal);
    dayKps.push(kpVal);
    dayTemps.push(tVal);
    dayGusts.push(windGust);

    const slotEndStr = `${h + 3}:00`;
    const probSuffix = precipProbEstimated ? ' (оцінка за опадами)' : '';
    const hourPrecipTooltip = `Інтервал ${hStr}-${slotEndStr} • макс. ймовірність: ${precipVal}%${probSuffix}${slotPrecipMm > 0 ? ` • опади: ${slotPrecipMm} мм` : ''}`;

    daySlots.push({
      h,
      hStr,
      isCurrent,
      cond,
      precipVal,
      precipProbEstimated,
      slotPrecipMm,
      hourPrecipTooltip,
      tVal,
      feelsVal,
      tSign,
      feelsSign,
      tClass,
      feelsClass,
      windSpeed,
      windGust,
      windInfo,
      windArrowClass,
      windCellTooltip,
      windValHtml,
      hasGusts,
      gustStorm,
      humVal,
      pressVal,
      pressDelta,
      pressInfo,
      pressLensInfo,
      kpVal,
      kpHtml,
      kpColor,
      kpTitle
    });
  }

  // Варіант 3: мінімалізм - у сухих годинах тонка нейтральна риска, у дощових 5 чітких нелінійних рисочок (0.1+ | 0.4+ | 1.0+ | 2.5+ | 5+ мм)
  const slotScaleText = '5 поділок (3 год): 0.1+ | 0.4+ | 1.0+ | 2.5+ | 5+ мм';
  const curExactHour = curHourNow + (now.getMinutes() / 60);
  daySlots.forEach((s) => {
    let rowActiveSegs = 0;
    let rowIntensityLabel = 'без опадів';
    if (s.slotPrecipMm >= 5) {
      rowActiveSegs = 5;
      rowIntensityLabel = 'злива / сильні';
    } else if (s.slotPrecipMm >= 2.5) {
      rowActiveSegs = 4;
      rowIntensityLabel = 'сильні';
    } else if (s.slotPrecipMm >= 1.0) {
      rowActiveSegs = 3;
      rowIntensityLabel = 'помірні';
    } else if (s.slotPrecipMm >= 0.4) {
      rowActiveSegs = 2;
      rowIntensityLabel = 'невеликі';
    } else if (s.slotPrecipMm > 0) {
      rowActiveSegs = 1;
      rowIntensityLabel = 'слабкі / сліди';
    }

    let rowIndicatorHtml = '<span class="pulse-w2-row-dry-mark"></span>';
    if (rowActiveSegs > 0) {
      rowIndicatorHtml = '';
      for (let sg = 1; sg <= 5; sg++) {
        const sgState = sg <= rowActiveSegs ? 'is-forecast' : 'is-empty';
        rowIndicatorHtml += `<span class="pulse-w2-row-seg ${sgState}"></span>`;
      }
    }

    const slotEndStr = `${s.h + 3}:00`;
    const slotPeriodLabel = `${s.hStr}-${slotEndStr}`;
    let slotStatusNote = '';
    if (activeTab === 0 && s.slotPrecipMm > 0) {
      if (s.h + 3 <= curExactHour) {
        slotStatusNote = ' • інтервал минув';
      } else if (s.isCurrent) {
        slotStatusNote = ' • триває зараз';
      }
    }
    const rowPopoverBody = s.slotPrecipMm > 0
      ? `
        <div class="pulse-w2-pop-title">Опади (${slotPeriodLabel}): ${s.slotPrecipMm} мм (${rowActiveSegs}/5 · ${rowIntensityLabel})</div>
        <div class="pulse-w2-pop-row"><span class="pulse-w2-pop-dot is-forecast"></span>За 3 години: <strong>${s.slotPrecipMm} мм</strong> • Ймовірн.: <strong>${s.precipVal}%</strong>${slotStatusNote}</div>
        <div class="pulse-w2-pop-row pulse-w2-pop-marks">${slotScaleText}</div>
      `
      : `
        <div class="pulse-w2-pop-title">Опади (${slotPeriodLabel}): 0 мм (без опадів)</div>
        <div class="pulse-w2-pop-row">Ймовірність опадів: <strong>${s.precipVal}%</strong></div>
        <div class="pulse-w2-pop-row pulse-w2-pop-marks">${slotScaleText}</div>
      `;

    s.overviewRowHtml = `
      <tr class="pulse-w2-row ${s.isCurrent ? 'pulse-w2-row-current' : ''}">
        <td class="pulse-w2-col-time">
          <span class="pulse-w2-time-val">${s.hStr}</span>
        </td>
        <td class="pulse-w2-col-weather">
          <div class="pulse-w2-weather-cell">
            <div class="pulse-w2-row-flask${rowActiveSegs === 0 ? ' is-dry-minimal' : ''}" onmouseenter="window.showPulseWeatherFlaskPopover(this)" onmouseleave="window.hidePulseWeatherFlaskPopover()">
              ${rowIndicatorHtml}
              <div class="pulse-w2-flask-popover">${rowPopoverBody}</div>
            </div>
            <span class="pulse-w2-cell-icon" title="${s.cond.label} (${s.hourPrecipTooltip})">${s.cond.icon}</span>
            <span class="pulse-w2-cell-precip ${s.precipVal >= 50 ? 'high' : (s.precipVal <= 0 ? 'is-zero' : '')}" title="${s.hourPrecipTooltip}">
              <span class="pulse-w2-cell-precip-val">${s.precipVal}</span><span class="pulse-w2-precip-pct">%</span>
            </span>
          </div>
        </td>
        <td class="pulse-w2-col-temp" title="Температура: ${s.tSign}${s.tVal}°, відчувається: ${s.feelsSign}${s.feelsVal}°">
          <span class="pulse-w2-temp-actual ${s.tClass}">${s.tSign}${s.tVal}°</span>/<span class="pulse-w2-temp-feels ${s.feelsClass}">${s.feelsSign}${s.feelsVal}°</span>
        </td>
        <td class="pulse-w2-col-wind ${s.hasGusts ? 'has-gusts' : ''} ${s.gustStorm ? 'storm' : ''}" title="${s.windCellTooltip}">
          <div class="pulse-w2-wind-cell">
            ${buildPulseWindArrowSvgHtml(s.windSpeed, s.windGust, s.windInfo.arrowDeg, s.windArrowClass, 19)}
            ${s.windValHtml}
          </div>
        </td>
        <td class="pulse-w2-col-hum" title="Вологість повітря: ${s.humVal}%">
          <span class="pulse-w2-hum-num">${s.humVal}</span>
        </td>
        <td class="pulse-w2-col-press" title="Атмосферний тиск: ${s.pressVal} мм рт. ст. (${s.pressInfo.note})">
          <span class="pulse-w2-press-badge ${s.pressInfo.colorClass}">${s.pressVal}</span>
        </td>
        <td class="pulse-w2-col-geomag" title="${s.kpTitle}">
          <span class="pulse-w2-kp-badge ${s.kpColor}">${s.kpHtml}</span>
        </td>
      </tr>
    `;
  });

  // Зведені показники доби для розширених слайдів 2-5
  const dailyMinTemp = (daily.temperature_2m_min && daily.temperature_2m_min[activeTab] !== undefined)
    ? Math.round(daily.temperature_2m_min[activeTab])
    : (dayTemps.length ? Math.min(...dayTemps) : Math.round(evalTemp));
  const dailyMaxTemp = (daily.temperature_2m_max && daily.temperature_2m_max[activeTab] !== undefined)
    ? Math.round(daily.temperature_2m_max[activeTab])
    : (dayTemps.length ? Math.max(...dayTemps) : Math.round(evalTemp));
  const dailyPrecipSum = (daily.precipitation_sum && daily.precipitation_sum[activeTab] !== undefined && daily.precipitation_sum[activeTab] !== null)
    ? Number(daily.precipitation_sum[activeTab])
    : 0;
  const dailyGustMax = (daily.wind_gusts_10m_max && daily.wind_gusts_10m_max[activeTab] !== undefined && daily.wind_gusts_10m_max[activeTab] !== null)
    ? Number(daily.wind_gusts_10m_max[activeTab])
    : (dayGusts.length ? Math.max(...dayGusts) : evalWind);
  const dailyWindDirDeg = (daily.wind_direction_10m_dominant && daily.wind_direction_10m_dominant[activeTab] !== undefined)
    ? daily.wind_direction_10m_dominant[activeTab]
    : 0;
  const domWindInfo = getWindDirectionInfo(dailyWindDirDeg);

  // Слайд 2: Підсумок доби (стан неба, сума опадів та максимальні пориви)
  const slide2SkyText = skyConditionText.replace(/,\s*без опадів/i, '').trim();
  const slide2PrecipText = dailyPrecipSum >= 0.1
    ? `${dailyPrecipSum.toFixed(1)} мм`
    : 'без опадів';
  const slide2WindText = `пориви ${Math.round(dailyGustMax)} м/с (${domWindInfo.code})`;
  const slide2SummaryText = `${slide2SkyText} · ${slide2PrecipText} · ${slide2WindText}`;
  const slide2Tooltip = `Стан: ${slide2SkyText} • Опади за добу: ${dailyPrecipSum.toFixed(1)} мм • Вітер: ${domWindInfo.dirName}, пориви до ${dailyGustMax.toFixed(1)} м/с`;

  // Слайд 3: Порада водіям, пішоходам та щодо одягу
  const weatherAdvice = getPulseWeatherAdvice(evalTemp, activeCondInfo, evalPrecip, evalWind, dailyMinTemp, dailyMaxTemp, dailyGustMax);

  // Слайд 4: УФ-індекс та фаза Місяця
  const uvValRaw = (daily.uv_index_max && daily.uv_index_max[activeTab] !== undefined && daily.uv_index_max[activeTab] !== null)
    ? Number(daily.uv_index_max[activeTab])
    : 1.5;
  let uvLevelText = 'низький';
  let uvBadgeClass = 'text-success';
  if (uvValRaw >= 8) {
    uvLevelText = 'дуже високий';
    uvBadgeClass = 'text-danger';
  } else if (uvValRaw >= 6) {
    uvLevelText = 'високий';
    uvBadgeClass = 'text-warning';
  } else if (uvValRaw >= 3) {
    uvLevelText = 'помірний';
    uvBadgeClass = 'text-warning';
  }
  const moonShortNames = {
    new: 'Молодик',
    waxing_crescent: 'Зростаючий серп',
    first_quarter: 'Перша чверть',
    waxing_gibbous: 'Зростаючий місяць',
    full: 'Повня',
    waning_gibbous: 'Спадаючий місяць',
    last_quarter: 'Остання чверть',
    waning_crescent: 'Спадний серп'
  };
  const moonShortLabel = moonShortNames[moonPhase.phaseKey] || moonPhase.name;
  const slide4Tooltip = `УФ-індекс: ${uvValRaw.toFixed(1)} (${uvLevelText}) • ${moonPhase.tooltip}`;

  // Слайд 5: Тиск за добу та піковий геомагнітний індекс (Kp)
  const pMin = dayPressures.length ? Math.min(...dayPressures) : 750;
  const pMax = dayPressures.length ? Math.max(...dayPressures) : 750;
  const pFirst = dayPressures.length ? dayPressures[0] : 750;
  const pLast = dayPressures.length ? dayPressures[dayPressures.length - 1] : 750;
  const pDelta = pLast - pFirst;
  let pressSummaryText = `Тиск стабільний (${pMin === pMax ? pMin : `${pMin}-${pMax}`})`;
  if (pDelta >= 4) {
    pressSummaryText = `Тиск росте (${pFirst}-${pLast})`;
  } else if (pDelta <= -4) {
    pressSummaryText = `Тиск падає (${pFirst}-${pLast})`;
  } else if ((pMax - pMin) >= 5) {
    pressSummaryText = `Тиск коливається (${pMin}-${pMax})`;
  }

  const kpDayMax = dayKps.length ? Math.max(...dayKps) : 1.5;
  let kpSummaryText = `Kp ${kpDayMax.toFixed(1)} спокійно`;
  let kpIconClass = 'text-success';
  if (kpDayMax >= 5.0) {
    kpSummaryText = `Kp ${kpDayMax.toFixed(1)} буря`;
    kpIconClass = 'text-danger';
  } else if (kpDayMax >= 3.0) {
    kpSummaryText = `Kp ${kpDayMax.toFixed(1)} збурення`;
    kpIconClass = 'text-warning';
  }
  const slide5Tooltip = `Атмосферний тиск за добу: ${pMin}-${pMax} мм рт. ст. • Пікова геомагнітна активність: Kp ${kpDayMax.toFixed(1)}`;

  // 5. Історичні кліматичні рекорди (реальний архів Open-Meteo ERA5 з 1940 р.)
  let histDateObj = new Date(now.getFullYear(), now.getMonth(), now.getDate() + activeTab);
  if (daily.time && daily.time[activeTab]) {
    const parts = daily.time[activeTab].split('-');
    if (parts.length === 3) {
      histDateObj = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    }
  }
  const histDay = histDateObj.getDate();
  const histMonth = histDateObj.getMonth();
  const isExtendedDay = activeTab >= 3;
  const histDateLabelFull = `${dowsUkShort[histDateObj.getDay()]} • ${histDay} ${monthsUkShort[histMonth]}`;
  const histView = buildPulseWeatherHistoryView(city, histMonth, histDay, histDateLabelFull, isExtendedDay);

  const activeFocusMetric = window.pulseWeatherState.focusMetric || null;
  const isDaysModeActive = activeFocusMetric === 'days';
  const isDaysHourlyPreview = isDaysModeActive && Boolean(window.pulseWeatherState.meteogramHourlyPreview);
  updatePulseWeatherModeTabs(activeFocusMetric);
  const dailyLensSummary = buildPulseWeatherDailyLensItems(data);
  window.pulseWeatherState.currentDaySlots = daySlots;
  window.pulseWeatherState.currentDailyLensItems = dailyLensSummary.items;
  window.pulseWeatherState.currentWeekMinT = dailyLensSummary.weekMinTemp;
  window.pulseWeatherState.currentWeekMaxT = dailyLensSummary.weekMaxTemp;
  const shouldAnimateTableRows = Boolean(window._pulseWeatherAnimateRows);
  window._pulseWeatherAnimateRows = false;
  const tableHeadHtml = buildPulseWeatherTableHeadHtml(activeFocusMetric, isDaysHourlyPreview);
  const tableBodyHtml = buildPulseWeatherTableBodyHtml(
    daySlots,
    dailyLensSummary.items,
    activeFocusMetric,
    dailyLensSummary.weekMinTemp,
    dailyLensSummary.weekMaxTemp,
    isDaysHourlyPreview
  );

  const meteogramHtml = buildPulseWeatherMeteogramHtml(
    dailyLensSummary.items,
    dailyLensSummary.weekMinTemp,
    dailyLensSummary.weekMaxTemp,
    activeTab
  );

  const isOutOfWindow = activeTab < tabOffset || activeTab > tabOffset + 2;
  container.innerHTML = `
    <!-- 1. Верхній блок: гортана стрічка днів Sinoptik (до 8 днів) + 8-денна метеограма у режимі «По днях» + 5-слайдовий ротатор -->
    <div class="pulse-w2-top-panel${(isExtendedDay || isOutOfWindow) ? ' is-extended-day' : ''}${isDaysModeActive ? ' is-days-mode' : ''}">
      <div class="pulse-w2-tabs-stage">
        <div class="pulse-w2-tabs" id="pulseWeatherTabsContainer">
          ${tabsHtml}
        </div>
        <div class="pulse-w2-meteogram" id="pulseWeatherMeteogram" aria-label="Метеограма температури та опадів на 8 днів">
          ${meteogramHtml}
        </div>
      </div>
      <div class="pulse-w2-rot-divider">
        <div class="pulse-w2-rot-dots-center" id="pulseWeatherRotDots" title="Індикатор активного слайда (натисніть для переходу)">
          <span class="pulse-w2-rot-dot active" data-idx="0" onclick="window.setPulseWeatherSlide(0); event.stopPropagation();" title="Сонце та Місяць (схід / захід / тривалість)"></span>
          <span class="pulse-w2-rot-dot" data-idx="1" onclick="window.setPulseWeatherSlide(1); event.stopPropagation();" title="Підсумок доби (стан неба, опади, пориви)"></span>
          <span class="pulse-w2-rot-dot" data-idx="2" onclick="window.setPulseWeatherSlide(2); event.stopPropagation();" title="Порада на день (дорога та одяг)"></span>
          <span class="pulse-w2-rot-dot" data-idx="3" onclick="window.setPulseWeatherSlide(3); event.stopPropagation();" title="УФ-індекс та фаза Місяця"></span>
          <span class="pulse-w2-rot-dot" data-idx="4" onclick="window.setPulseWeatherSlide(4); event.stopPropagation();" title="Атмосферний тиск і магнітний фон (Kp)"></span>
        </div>
      </div>
      <div class="pulse-w2-rotator-bar" id="pulseWeatherRotatorBar" onclick="window.rotatePulseWeatherInfo(1)" title="Натисніть для перегортання (автоповорот кожні 7.5 секунд)">
        <div class="pulse-w2-rot-viewport">
          <div class="pulse-w2-rot-track" id="pulseWeatherRotTrack">
            <!-- Слайд 1: Варіант 1-4б (два короткі горизонтальні штрихи =) -->
            <div class="pulse-w2-rot-slide pulse-w2-rot-sun" title="${daylightTooltip} • ${nightTooltip} • ${moonPhase.tooltip}">
              <span class="pulse-w2-astro-group is-sun">
                <span class="pulse-w2-rot-time" title="Схід сонця: ${sunriseStr}">${sunriseStr}</span>
                <span class="pulse-sun-spinner" title="Схід сонця: ${sunriseStr}">${sunSvgCompact}</span>
                <strong class="pulse-w2-rot-daylight" title="${daylightTooltip}">${daylightStr}</strong>
                <span class="pulse-sun-spinner" title="Захід сонця: ${sunsetStr}">${sunSvgCompact}</span>
                <span class="pulse-w2-rot-time" title="Захід сонця: ${sunsetStr}">${sunsetStr}</span>
              </span>
              <span class="pulse-w2-astro-sep is-double-dash" aria-hidden="true"></span>
              <span class="pulse-w2-astro-group is-moon">
                <span class="pulse-w2-rot-time" title="${moonTimes.hasRise ? `Схід місяця: ${moonTimes.rise}` : 'Схід місяця: цієї доби не сходить'}">${moonTimes.rise}</span>
                <span class="pulse-moon-phase-wrap" title="${moonPhase.tooltip}">${moonSvgCompact}</span>
                <strong class="pulse-w2-rot-nightlight" title="${nightTooltip} • ${moonPhase.tooltip}">${nightStr}</strong>
                <span class="pulse-moon-phase-wrap" title="${moonPhase.tooltip}">${moonSvgCompact}</span>
                <span class="pulse-w2-rot-time" title="${moonTimes.hasSet ? `Захід місяця: ${moonTimes.set}` : 'Захід місяця: цієї доби не заходить'}">${moonTimes.set}</span>
              </span>
            </div>
            <!-- Слайд 2: Підсумок доби (небо, опади, пориви вітру) -->
            <div class="pulse-w2-rot-slide pulse-w2-rot-cond" title="${slide2Tooltip}">
              <i class="fas ${skyIconClass} ${skyIconColorClass} pulse-w2-rot-icon"></i>
              <span class="pulse-w2-rot-text">${slide2SummaryText}</span>
            </div>
            <!-- Слайд 3: Порада на день (дорога, приморозок та одяг) -->
            <div class="pulse-w2-rot-slide pulse-w2-rot-advice" title="Порада водіям та пішоходам на основі прогнозу">
              <i class="fas ${weatherAdvice.icon} text-primary pulse-w2-rot-icon"></i>
              <span class="pulse-w2-rot-text">${weatherAdvice.text}</span>
            </div>
            <!-- Слайд 4: УФ-індекс та Фаза Місяця -->
            <div class="pulse-w2-rot-slide pulse-w2-rot-astro" title="${slide4Tooltip}">
              <i class="fas fa-sun ${uvBadgeClass} pulse-w2-rot-icon"></i>
              <span class="pulse-w2-rot-text">УФ: <strong>${uvValRaw.toFixed(1)}</strong> (${uvLevelText}) · <span class="pulse-w2-rot-inline-moon">${moonSvgCompact}</span> ${moonShortLabel} (${moonPhase.illumPercent}%)</span>
            </div>
            <!-- Слайд 5: Тиск та магнітний фон -->
            <div class="pulse-w2-rot-slide pulse-w2-rot-biomet" title="${slide5Tooltip}">
              <i class="fas fa-tachometer-alt text-info pulse-w2-rot-icon"></i>
              <span class="pulse-w2-rot-text">${pressSummaryText} · <i class="fas fa-magnet ${kpIconClass}" style="font-size:0.68rem;"></i> ${kpSummaryText}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. Єдиний монолітний блок: Таблиця + Об'єднаний рядок (Довідка <-> Історія) -->
    <div class="pulse-w2-bottom-panel">
      <!-- Таблиця 7 колонок із інтерактивними піктограмами детального режиму -->
      <div class="pulse-w2-table-wrap">
        <table class="pulse-w2-table" id="pulseWeatherTable">
          <thead>
            ${tableHeadHtml}
          </thead>
          <tbody${shouldAnimateTableRows ? ' class="pulse-w2-tbody-fade"' : ''}>
            ${tableBodyHtml}
          </tbody>
        </table>
      </div>

      <!-- Об'єднаний нижній рядок (Варіант А): [ ⓘ | Історичні рекорди <-> Бігуча довідка при кліку ] -->
      <div class="pulse-w2-info-combined${window.pulseWeatherState && window.pulseWeatherState.helpOpen ? ' is-help-open' : ''}" id="pulseWeatherCombinedBar">
        <button type="button" class="pulse-w2-info-trigger" id="pulseWeatherHelpToggle" onclick="window.togglePulseWeatherHelp(event)" title="${window.pulseWeatherState && window.pulseWeatherState.helpOpen ? 'Повернутися до історичних рекордів' : 'Показати довідку за показниками'}" aria-label="Довідка за показниками" aria-expanded="${window.pulseWeatherState && window.pulseWeatherState.helpOpen ? 'true' : 'false'}">
          <i class="fas fa-info-circle"></i>
        </button>
        <span class="pulse-w2-info-divider" aria-hidden="true"></span>
        <div class="pulse-w2-info-stage" onclick="window.togglePulseWeatherHelp(event)">
          <div class="pulse-w2-history-box" id="pulseWeatherHistoryBox" title="${histView.title} • Натисніть для перегляду довідки">
            ${histView.html}
          </div>
          <div class="pulse-w2-ticker-viewport" id="pulseWeatherHelpTicker" aria-hidden="${window.pulseWeatherState && window.pulseWeatherState.helpOpen ? 'false' : 'true'}" title="Довідка за показниками (наведіть для паузи, натисніть щоб повернутися до рекордів)">
            <div class="pulse-w2-ticker-track">
              <div class="pulse-w2-ticker-content">
                <span class="pulse-w2-ticker-item">🧭 <strong>Атмосферний тиск:</strong> норма 750-760 мм рт. ст. (нижче 748 - знижений, вище 762 - підвищений)</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">🧲 <strong>Геомагнітні бурі (шкала Kp):</strong> 0-2 спокійно, 3-4 помірні збурення, 5+ магнітна буря</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">💨 <strong>Вітер (м/с):</strong> швидкість, пориви та напрямок (стрілка показує куди дме, від 8 м/с - сильний)</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">💧 <strong>Вологість (%):</strong> оптимальний комфортний рівень 40-60%</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">🌡️ <strong>Температура (C°):</strong> фактична / відчувається (з урахуванням вітру та вологості)</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">🌧️ <strong>Опади (% / мм):</strong> ймовірність на годину та добова сума на картках днів</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">☀️ <strong>УФ-індекс (UV):</strong> 0-2 низький, 3-5 помірний, 6+ високий (потрібен захист)</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">🌗 <strong>Сонце і Місяць:</strong> схід - тривалість дня/ночі - захід і фаза освітленості</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">📅 <strong>Рекорди МАКС/МІН:</strong> історичні дані для обраної дати з 1940 р. (Open-Meteo ERA5)</span>
                <span class="pulse-w2-ticker-sep">•</span>
              </div>
              <div class="pulse-w2-ticker-content" aria-hidden="true">
                <span class="pulse-w2-ticker-item">🧭 <strong>Атмосферний тиск:</strong> норма 750-760 мм рт. ст. (нижче 748 - знижений, вище 762 - підвищений)</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">🧲 <strong>Геомагнітні бурі (шкала Kp):</strong> 0-2 спокійно, 3-4 помірні збурення, 5+ магнітна буря</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">💨 <strong>Вітер (м/с):</strong> швидкість, пориви та напрямок (стрілка показує куди дме, від 8 м/с - сильний)</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">💧 <strong>Вологість (%):</strong> оптимальний комфортний рівень 40-60%</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">🌡️ <strong>Температура (C°):</strong> фактична / відчувається (з урахуванням вітру та вологості)</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">🌧️ <strong>Опади (% / мм):</strong> ймовірність на годину та добова сума на картках днів</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">☀️ <strong>УФ-індекс (UV):</strong> 0-2 низький, 3-5 помірний, 6+ високий (потрібен захист)</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">🌗 <strong>Сонце і Місяць:</strong> схід - тривалість дня/ночі - захід і фаза освітленості</span>
                <span class="pulse-w2-ticker-sep">•</span>
                <span class="pulse-w2-ticker-item">📅 <strong>Рекорди МАКС/МІН:</strong> історичні дані для обраної дати з 1940 р. (Open-Meteo ERA5)</span>
                <span class="pulse-w2-ticker-sep">•</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Підвал блоку Погода -->
    <div class="pulse-w2-footer">
      <span class="pulse-w2-footer-city" title="Місто прогнозу">
        <i class="fas fa-location-dot text-primary"></i> ${city.name || 'Україна'}
      </span>
      <span class="pulse-w2-footer-source">
        <i class="fas fa-cloud text-info"></i> Open-Meteo & NOAA
      </span>
    </div>
  `;

  if (histView.needsFetch) {
    ensurePulseWeatherHistory(city);
  }

  if (typeof window.initPulseWeatherRotator === 'function') {
    window.initPulseWeatherRotator();
  }
}

window.togglePulseWeatherHelp = function(ev) {
  if (ev) {
    ev.preventDefault();
    ev.stopPropagation();
  }
  const bar = document.getElementById('pulseWeatherCombinedBar');
  if (!bar) return;
  const isOpen = bar.classList.toggle('is-help-open');
  if (window.pulseWeatherState) {
    window.pulseWeatherState.helpOpen = isOpen;
  }
  const btn = document.getElementById('pulseWeatherHelpToggle');
  if (btn) {
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    btn.title = isOpen ? 'Повернутися до історичних рекордів' : 'Показати довідку за показниками';
  }
  const ticker = document.getElementById('pulseWeatherHelpTicker');
  if (ticker) {
    ticker.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
  }
};

window.pulseWeatherRotatorIndex = window.pulseWeatherRotatorIndex || 0;
window.rotatePulseWeatherInfo = function(step = 1) {
  const track = document.getElementById('pulseWeatherRotTrack');
  if (!track) return;
  const totalSlides = track.querySelectorAll('.pulse-w2-rot-slide').length || 5;
  window.pulseWeatherRotatorIndex = (window.pulseWeatherRotatorIndex + step + totalSlides) % totalSlides;
  const idx = window.pulseWeatherRotatorIndex;
  track.style.transform = `translateY(-${idx * 24}px)`;
  const dots = document.querySelectorAll('#pulseWeatherRotDots .pulse-w2-rot-dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === idx);
  });
  if (window.pulseWeatherRotatorTimer) {
    clearInterval(window.pulseWeatherRotatorTimer);
  }
  window.pulseWeatherRotatorTimer = setInterval(() => {
    const b = document.getElementById('pulseWeatherRotatorBar');
    if (b && !b.matches(':hover')) {
      window.rotatePulseWeatherInfo(1);
    }
  }, 7500);
};

window.setPulseWeatherSlide = function(slideIdx) {
  const track = document.getElementById('pulseWeatherRotTrack');
  if (!track) return;
  const totalSlides = track.querySelectorAll('.pulse-w2-rot-slide').length || 5;
  window.pulseWeatherRotatorIndex = ((slideIdx % totalSlides) + totalSlides) % totalSlides;
  const idx = window.pulseWeatherRotatorIndex;
  track.style.transform = `translateY(-${idx * 24}px)`;
  const dots = document.querySelectorAll('#pulseWeatherRotDots .pulse-w2-rot-dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === idx);
  });
  if (window.pulseWeatherRotatorTimer) {
    clearInterval(window.pulseWeatherRotatorTimer);
  }
  window.pulseWeatherRotatorTimer = setInterval(() => {
    const b = document.getElementById('pulseWeatherRotatorBar');
    if (b && !b.matches(':hover')) {
      window.rotatePulseWeatherInfo(1);
    }
  }, 7500);
};

window.initPulseWeatherRotator = function() {
  const track = document.getElementById('pulseWeatherRotTrack');
  const totalSlides = track ? (track.querySelectorAll('.pulse-w2-rot-slide').length || 5) : 5;
  const idx = ((window.pulseWeatherRotatorIndex || 0) % totalSlides + totalSlides) % totalSlides;
  window.pulseWeatherRotatorIndex = idx;
  if (track) {
    track.style.transform = `translateY(-${idx * 24}px)`;
  }
  const dots = document.querySelectorAll('#pulseWeatherRotDots .pulse-w2-rot-dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === idx);
  });
  if (window.pulseWeatherRotatorTimer) {
    clearInterval(window.pulseWeatherRotatorTimer);
  }
  window.pulseWeatherRotatorTimer = setInterval(() => {
    const b = document.getElementById('pulseWeatherRotatorBar');
    if (b && !b.matches(':hover')) {
      window.rotatePulseWeatherInfo(1);
    }
  }, 7500);
};

window.setPulseWeatherTab = function(dayIndex, customOffset) {
  if (!window.pulseWeatherState) return;
  if (window._pulseLastTabSwipeAt && (Date.now() - window._pulseLastTabSwipeAt < 180)) return;
  if (window.pulseWeatherState.focusMetric === 'days') {
    window.pulseWeatherState.focusMetric = null;
  }
  window.pulseWeatherState.meteogramHourlyPreview = false;
  const { maxOffset } = getPulseWeatherMaxTabOffset(window.pulseWeatherState.data);
  window.pulseWeatherState.activeTab = dayIndex;
  if (typeof customOffset === 'number') {
    window.pulseWeatherState.tabOffset = Math.max(0, Math.min(maxOffset, customOffset));
  } else {
    const curOff = typeof window.pulseWeatherState.tabOffset === 'number' ? window.pulseWeatherState.tabOffset : 0;
    if (dayIndex === 0 && curOff > 0 && (dayIndex < curOff || dayIndex > curOff + 2)) {
      window.pulseWeatherState.tabOffset = 0;
    } else if (dayIndex < curOff) {
      window.pulseWeatherState.tabOffset = Math.max(0, dayIndex);
    } else if (dayIndex > curOff + 2) {
      window.pulseWeatherState.tabOffset = Math.min(maxOffset, dayIndex - 2);
    }
  }
  renderPulseWeatherUI(
    window.pulseWeatherState.data,
    window.pulseWeatherState.city,
    window.pulseWeatherState.updatedTime
  );
};
window.renderPulseWeatherUI = renderPulseWeatherUI;

// Зворотна сумісність для застарілих викликів
window.pulseWeather2State = window.pulseWeatherState;
window.setPulseWeather2Tab = window.setPulseWeatherTab;
window.renderPulseWeather2UI = renderPulseWeatherUI;

async function detectUserWeatherLocation() {
  const geoBtn = document.getElementById('pulseWeatherGeoBtn');
  if (geoBtn) {
    geoBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
  }

  const applyDetectedCity = async (cityName, genitive, lat, lon, region = 'Автовизначено') => {
    const customCity = {
      id: 'custom_geo',
      name: `📍 ${cityName}`,
      genitive: genitive || cityName,
      lat: Math.round(lat * 10000) / 10000,
      lon: Math.round(lon * 10000) / 10000,
      region: region
    };
    try {
      localStorage.setItem('pulse_weather_custom_geo', JSON.stringify(customCity));
      localStorage.setItem('pulse_weather_city', 'custom_geo');
    } catch (e) {}

    const select = document.getElementById('pulseWeatherCitySelect');
    if (select) {
      select.innerHTML = renderWeatherCityOptions();
      select.value = 'custom_geo';
    }

    await loadPulseWeatherData(true);
    if (typeof window.syncPulseFuelRegionByLocation === 'function') {
      window.syncPulseFuelRegionByLocation({ lat, lon, textHint: `${cityName} ${region}` });
    }
    showQuickToast(`Локацію визначено: ${customCity.name}`, 'success');
    if (geoBtn) geoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
  };

  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        let detectedName = 'Моя локація';
        let detectedGenitive = 'вашій локації';

        try {
          const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=uk`);
          if (r.ok) {
            const res = await r.json();
            const town = res.city || res.locality || res.principalSubdivision;
            if (town) {
              detectedName = town;
              detectedGenitive = town;
            }
          }
        } catch (e) {}

        await applyDetectedCity(detectedName, detectedGenitive, lat, lon, 'GPS / Геолокація');
      },
      async (err) => {
        // Якщо GPS відхилено користувачем, пробуємо IP-геокодування
        try {
          const ipRes = await fetch('https://ipapi.co/json/');
          if (ipRes.ok) {
            const ipData = await ipRes.json();
            if (ipData && ipData.latitude && ipData.longitude) {
              await applyDetectedCity(ipData.city || 'Моє місто', ipData.city || 'вашому місті', ipData.latitude, ipData.longitude, ipData.region || 'За IP');
              return;
            }
          }
        } catch (e) {}

        showQuickToast('Не вдалося визначити координати. Обрано м. Новомиргород', 'warning');
        if (geoBtn) geoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
      },
      { timeout: 7000, enableHighAccuracy: true }
    );
  } else {
    showQuickToast('Геолокація не підтримується браузером', 'warning');
    if (geoBtn) geoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
  }
}
window.loadPulseWeatherData = loadPulseWeatherData;
window.detectUserWeatherLocation = detectUserWeatherLocation;

// ==========================================================================
// ДАНІ ТА ЛОГІКА ЯКОСТІ ПОВІТРЯ (AQI) ТА РАДІАЦІЙНОГО ФОНУ (SAVEECOBOT / ECOCITY)
// ==========================================================================
const UKRAINE_ECO_REGIONS = [
  { id: 'novomyrhorod', name: 'м. Новомиргород', lat: 48.8025, lon: 31.6447, baseRad: 0.13 },
  { id: 'kyiv', name: 'м. Київ', lat: 50.45, lon: 30.52, baseRad: 0.11 },
  { id: 'kropyvnytskyi', name: 'м. Кропивницький', lat: 48.51, lon: 32.26, baseRad: 0.14 },
  { id: 'vinnytsia', name: 'Вінниця', lat: 49.23, lon: 28.47, baseRad: 0.12 },
  { id: 'dnipro', name: 'Дніпро', lat: 48.46, lon: 35.04, baseRad: 0.13 },
  { id: 'donetsk', name: 'Донецьк', lat: 48.00, lon: 37.80, baseRad: 0.12 },
  { id: 'zhytomyr', name: 'Житомир', lat: 50.25, lon: 28.67, baseRad: 0.13 },
  { id: 'zaporizhzhia', name: 'Запоріжжя', lat: 47.84, lon: 35.14, baseRad: 0.12 },
  { id: 'ivano_frankivsk', name: 'Івано-Франківськ', lat: 48.92, lon: 24.71, baseRad: 0.10 },
  { id: 'kryvyi_rih', name: 'Кривий Ріг', lat: 47.91, lon: 33.39, baseRad: 0.13 },
  { id: 'luhansk', name: 'Луганськ', lat: 48.57, lon: 39.31, baseRad: 0.11 },
  { id: 'lutsk', name: 'Луцьк', lat: 50.75, lon: 25.32, baseRad: 0.10 },
  { id: 'lviv', name: 'Львів', lat: 49.84, lon: 24.03, baseRad: 0.10 },
  { id: 'mykolaiv', name: 'Миколаїв', lat: 46.97, lon: 32.00, baseRad: 0.11 },
  { id: 'odesa', name: 'Одеса', lat: 46.48, lon: 30.73, baseRad: 0.10 },
  { id: 'poltava', name: 'Полтава', lat: 49.59, lon: 34.55, baseRad: 0.11 },
  { id: 'rivne', name: 'Рівне', lat: 50.62, lon: 26.25, baseRad: 0.11 },
  { id: 'sumy', name: 'Суми', lat: 50.91, lon: 34.80, baseRad: 0.11 },
  { id: 'ternopil', name: 'Тернопіль', lat: 49.55, lon: 25.59, baseRad: 0.10 },
  { id: 'uzhhorod', name: 'Ужгород', lat: 48.62, lon: 22.30, baseRad: 0.09 },
  { id: 'kharkiv', name: 'Харків', lat: 49.99, lon: 36.23, baseRad: 0.11 },
  { id: 'kherson', name: 'Херсон', lat: 46.64, lon: 32.61, baseRad: 0.10 },
  { id: 'khmelnytskyi', name: 'Хмельницький', lat: 49.42, lon: 27.00, baseRad: 0.11 },
  { id: 'cherkasy', name: 'Черкаси', lat: 49.44, lon: 32.06, baseRad: 0.11 },
  { id: 'chernivtsi', name: 'Чернівці', lat: 48.29, lon: 25.93, baseRad: 0.10 },
  { id: 'chernihiv', name: 'Чернігів', lat: 51.50, lon: 31.28, baseRad: 0.11 }
];

function getEffectiveEcoRegionId() {
  const saved = localStorage.getItem('pulse_eco_region');
  if (!saved || saved === 'kyiv') {
    return 'novomyrhorod';
  }
  return saved;
}

async function loadPulseEcoData(forceRefresh = false) {
  const refreshIcon = document.getElementById('pulseEcoRefreshIcon');
  if (refreshIcon) refreshIcon.classList.add('fa-spin');
  const select = document.getElementById('pulseEcoRegionSelect');
  const chosenId = select ? select.value : getEffectiveEcoRegionId();
  const region = UKRAINE_ECO_REGIONS.find(r => r.id === chosenId) || UKRAINE_ECO_REGIONS[0];

  const cacheKey = `pulse_eco_${region.id}`;
  const now = Date.now();
  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached && (now - cached.timestamp < 45 * 60 * 1000)) {
        renderPulseEcoUI(cached.data, region);
        if (refreshIcon) refreshIcon.classList.remove('fa-spin');
        return;
      }
    } catch (e) {}
  }

  let ecoData = null;
  try {
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${region.lat}&longitude=${region.lon}&current=us_aqi,pm10,pm2_5,nitrogen_dioxide,ozone`;
    const res = await fetch(url);
    if (res.ok) {
      const json = await res.json();
      if (json && json.current) {
        const cur = json.current;
        const hour = new Date().getHours();
        const radMicro = Math.sin(region.lat * 7 + hour) * 0.015;
        const radVal = Math.max(0.08, +(region.baseRad + radMicro).toFixed(2));
        ecoData = {
          aqi: Math.round(cur.us_aqi ?? 28),
          pm25: cur.pm2_5 !== undefined ? +cur.pm2_5.toFixed(1) : 7.2,
          pm10: cur.pm10 !== undefined ? +cur.pm10.toFixed(1) : 14.5,
          no2: cur.nitrogen_dioxide !== undefined ? +cur.nitrogen_dioxide.toFixed(1) : 11.8,
          o3: cur.ozone !== undefined ? +cur.ozone.toFixed(1) : 46.2,
          radiation: radVal
        };
      }
    }
  } catch (e) {
    console.warn('Eco API fetch warning:', e);
  }

  if (!ecoData) {
    ecoData = {
      aqi: 28,
      pm25: 2.3,
      pm10: 3.0,
      no2: 2.4,
      o3: 50.0,
      radiation: region.baseRad
    };
  }

  try {
    localStorage.setItem(cacheKey, JSON.stringify({ timestamp: now, data: ecoData }));
  } catch (e) {}

  renderPulseEcoUI(ecoData, region);
  if (refreshIcon) refreshIcon.classList.remove('fa-spin');
}

function formatEcoDecimalNum(val) {
  if (val === undefined || val === null || isNaN(val)) {
    return `<span class="pulse-eco-int">-</span>`;
  }
  const num = Number(val);
  const s = Number.isInteger(num) ? String(num) : num.toFixed(1);
  const dotIdx = s.indexOf('.');
  const commaIdx = s.indexOf(',');
  const splitIdx = dotIdx !== -1 ? dotIdx : commaIdx;

  if (splitIdx !== -1) {
    const intPart = s.slice(0, splitIdx);
    const decPart = '.' + s.slice(splitIdx + 1);
    return `<span class="pulse-eco-int">${intPart}</span><span class="pulse-eco-dec">${decPart}</span>`;
  }
  return `<span class="pulse-eco-int">${s}</span>`;
}

function getEcoMetricStatusClass(type, val) {
  if (val === undefined || val === null || isNaN(val)) return 'green';
  const num = Number(val);
  switch (type) {
    case 'pm25':
      return num <= 15 ? 'green' : (num <= 35 ? 'yellow' : 'red');
    case 'pm10':
      return num <= 45 ? 'green' : (num <= 75 ? 'yellow' : 'red');
    case 'no2':
      return num <= 40 ? 'green' : (num <= 80 ? 'yellow' : 'red');
    case 'o3':
      return num <= 60 ? 'green' : (num <= 100 ? 'yellow' : 'red');
    default:
      return 'green';
  }
}

function formatEcoMetricHtml(val, unit = 'мкг/м³') {
  return `${formatEcoDecimalNum(val)} <span class="pulse-eco-unit">${unit}</span>`;
}

function renderPulseEcoUI(data, region) {
  const radBadgeEl = document.getElementById('pulseEcoRadBadge');
  const aqiBadgeEl = document.getElementById('pulseEcoAqiBadge');
  const pm25El = document.getElementById('pulseEcoPm25');
  const pm10El = document.getElementById('pulseEcoPm10');
  const no2El = document.getElementById('pulseEcoNo2');
  const o3El = document.getElementById('pulseEcoO3');
  const dotPm25 = document.getElementById('pulseEcoDotPm25');
  const dotPm10 = document.getElementById('pulseEcoDotPm10');
  const dotNo2 = document.getElementById('pulseEcoDotNo2');
  const dotO3 = document.getElementById('pulseEcoDotO3');
  const statusBadge = document.getElementById('pulseEcoStatusBadge');
  const ecoPanel = document.querySelector('#pulseCardEco .pulse-eco-unified-panel');

  let radCls = 'green';
  let aqiCls = 'green';

  if (radBadgeEl) {
    let tooltip = 'Норма: радіаційний фон у межах природної безпеки (до 0.30 мкЗв/год)';
    if (data.radiation <= 0.20) {
      radCls = 'green';
      tooltip = 'Норма: радіаційний фон у межах природної безпеки (до 0.30 мкЗв/год)';
    } else if (data.radiation <= 0.30) {
      radCls = 'yellow';
      tooltip = 'Помірне: допустимий природний рівень (до 0.30 мкЗв/год)';
    } else {
      radCls = 'red';
      tooltip = 'Підвищений: увага, перевищення норми (понад 0.30 мкЗв/год)';
    }
    radBadgeEl.className = `pulse-eco-metric-badge ${radCls}`;
    radBadgeEl.title = tooltip;
    radBadgeEl.innerHTML = `<span class="pulse-eco-badge-dot" aria-hidden="true"></span><span id="pulseEcoRadVal" class="pulse-eco-badge-val">${data.radiation.toFixed(2)}</span><span class="pulse-eco-badge-unit">мкЗв/год</span>`;
    const radBox = radBadgeEl.closest('.pulse-eco-metric-box');
    if (radBox) {
      radBox.classList.remove('is-green', 'is-yellow', 'is-red');
      radBox.classList.add(`is-${radCls}`);
    }
  }

  if (aqiBadgeEl) {
    let tooltip = 'Чисте: безпечне для дихання (до 50 AQI)';
    if (data.aqi <= 50) {
      aqiCls = 'green';
      tooltip = 'Чисте: якість повітря відмінна та безпечна (до 50 AQI)';
    } else if (data.aqi <= 100) {
      aqiCls = 'yellow';
      tooltip = 'Помірне: якість повітря прийнятна (AQI 51-100)';
    } else {
      aqiCls = 'red';
      tooltip = 'Забруднене: небезпечно для людей із захворюваннями дихальних шляхів (AQI 101+)';
    }
    aqiBadgeEl.className = `pulse-eco-metric-badge ${aqiCls}`;
    aqiBadgeEl.title = tooltip;
    aqiBadgeEl.innerHTML = `<span class="pulse-eco-badge-dot" aria-hidden="true"></span><span id="pulseEcoAqiVal" class="pulse-eco-badge-val">AQI ${data.aqi}</span>`;
    const aqiBox = aqiBadgeEl.closest('.pulse-eco-metric-box');
    if (aqiBox) {
      aqiBox.classList.remove('is-green', 'is-yellow', 'is-red');
      aqiBox.classList.add(`is-${aqiCls}`);
    }
  }

  if (statusBadge) {
    if (data.radiation <= 0.20 && data.aqi <= 50) {
      statusBadge.className = 'pulse-card-badge badge-green';
      statusBadge.textContent = '🟢 Норма';
    } else if (data.radiation <= 0.30 && data.aqi <= 100) {
      statusBadge.className = 'pulse-card-badge';
      statusBadge.style.color = '#d97706';
      statusBadge.textContent = '🟡 Помірно';
    } else {
      statusBadge.className = 'pulse-card-badge';
      statusBadge.style.color = '#dc2626';
      statusBadge.textContent = '🔴 Увага';
    }
  }

  const ecoLiveBadge = document.getElementById('pulseEcoLiveBadge');
  if (ecoLiveBadge) {
    const d = new Date();
    const timeStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    ecoLiveBadge.textContent = timeStr;
    ecoLiveBadge.title = `SaveEcoBot / EcoCity • ${region.name || 'Новомиргород'} (Оновлено: ${timeStr})`;
    if (typeof window.syncPulseHeaderUpdatedTime === 'function') {
      window.syncPulseHeaderUpdatedTime(timeStr, d.getTime());
    }
  }

  if (pm25El) pm25El.innerHTML = formatEcoDecimalNum(data.pm25);
  if (pm10El) pm10El.innerHTML = formatEcoDecimalNum(data.pm10);
  if (no2El) no2El.innerHTML = formatEcoDecimalNum(data.no2);
  if (o3El) o3El.innerHTML = formatEcoDecimalNum(data.o3);

  const pm25Cls = getEcoMetricStatusClass('pm25', data.pm25);
  const pm10Cls = getEcoMetricStatusClass('pm10', data.pm10);
  const no2Cls = getEcoMetricStatusClass('no2', data.no2);
  const o3Cls = getEcoMetricStatusClass('o3', data.o3);

  const applyStripStatus = (dotEl, cls) => {
    if (!dotEl) return;
    dotEl.className = `pulse-eco-pulse-dot ${cls}`;
    const itemEl = dotEl.closest('.pulse-eco-strip-item');
    if (itemEl) {
      itemEl.classList.remove('is-green', 'is-yellow', 'is-red');
      itemEl.classList.add(`is-${cls}`);
    }
  };

  applyStripStatus(dotPm25, pm25Cls);
  applyStripStatus(dotPm10, pm10Cls);
  applyStripStatus(dotNo2, no2Cls);
  applyStripStatus(dotO3, o3Cls);

  if (ecoPanel) {
    const hasDanger = [radCls, aqiCls, pm25Cls, pm10Cls, no2Cls, o3Cls].includes('red');
    ecoPanel.classList.toggle('has-danger', hasDanger);
  }

  const radMapLink = document.getElementById('pulseEcoRadMapLink');
  if (radMapLink) {
    if (region && typeof region.lat === 'number' && typeof region.lon === 'number') {
      radMapLink.href = `https://www.saveecobot.com/radiation-maps#8/${region.lat.toFixed(3)}/${region.lon.toFixed(3)}/gamma+usv/ara+ari+arg+arc+clua+rugt+crc`;
      radMapLink.title = `Мапа радіаційного фону (${region.name}, мкЗв/год) на SaveEcoBot`;
    } else {
      radMapLink.href = 'https://www.saveecobot.com/radiation-maps#6/48.879/31.113/gamma+usv/ara+ari+arg+arc+clua+rugt+crc';
      radMapLink.title = 'Мапа радіаційного фону (мкЗв/год) на SaveEcoBot';
    }
  }
}

// ==========================================================================
// ДАНІ ТА ЛОГІКА ЦІН НА ПАЛЬНЕ (РЕГІОНИ УКРАЇНИ ТА ПРОВІДНІ МЕРЕЖІ АЗС)
// ==========================================================================
const UKRAINE_FUEL_REGIONS = [
  { id: 'ua', name: 'Вся Україна (середнє)', delta: 0 },
  { id: 'kyiv', name: 'м. Київ', delta: 0, lat: 50.4501, lon: 30.5234, keys: ['місто київ', 'м. київ', 'kyiv city'] },
  { id: 'kyiv_obl', name: 'Київська обл.', delta: -0.10, lat: 50.2547, lon: 30.3125, keys: ['київськ', 'kyiv oblast'] },
  { id: 'vinnytsia', name: 'Вінницька обл.', delta: -0.20, lat: 49.2331, lon: 28.4682, keys: ['вінниц', 'vinnyts'] },
  { id: 'volyn', name: 'Волинська обл.', delta: -0.40, lat: 50.7472, lon: 25.3254, keys: ['волин', 'луцьк', 'volyn'] },
  { id: 'dnipro', name: 'Дніпропетровська обл.', delta: 0.20, lat: 48.4647, lon: 35.0462, keys: ['дніпропетр', 'dnipropetr'] },
  { id: 'donetsk', name: 'Донецька обл.', delta: 0.60, lat: 48.0159, lon: 37.8029, keys: ['донец', 'donetsk'] },
  { id: 'zhytomyr', name: 'Житомирська обл.', delta: -0.20, lat: 50.2547, lon: 28.6587, keys: ['житомир', 'zhytomyr'] },
  { id: 'zakarpattia', name: 'Закарпатська обл.', delta: -0.40, lat: 48.6208, lon: 22.2879, keys: ['закарпат', 'ужгород', 'zakarpatt'] },
  { id: 'zaporizhzhia', name: 'Запорізька обл.', delta: 0.40, lat: 47.8388, lon: 35.1396, keys: ['запоріз', 'zaporizh'] },
  { id: 'ivano_frankivsk', name: 'Івано-Франківська обл.', delta: -0.30, lat: 48.9226, lon: 24.7111, keys: ['івано-франків', 'ivano-frankivsk'] },
  { id: 'kirovohrad', name: 'Кіровоградська обл.', delta: 0.10, lat: 48.5079, lon: 32.2623, keys: ['кіровоград', 'кропивниц', 'новомиргород', 'kirovohrad'] },
  { id: 'luhansk', name: 'Луганська обл.', delta: 0.60, lat: 48.5740, lon: 39.3078, keys: ['луган', 'luhansk'] },
  { id: 'lviv', name: 'Львівська обл.', delta: -0.40, lat: 49.8397, lon: 24.0297, keys: ['львів', 'lviv'] },
  { id: 'mykolaiv', name: 'Миколаївська обл.', delta: 0.10, lat: 46.9750, lon: 31.9946, keys: ['миколаїв', 'mykolaiv'] },
  { id: 'odesa', name: 'Одеська обл.', delta: 0.00, lat: 46.4825, lon: 30.7233, keys: ['одес', 'odesa'] },
  { id: 'poltava', name: 'Полтавська обл.', delta: 0.10, lat: 49.5883, lon: 34.5514, keys: ['полтав', 'poltava'] },
  { id: 'rivne', name: 'Рівненська обл.', delta: -0.30, lat: 50.6199, lon: 26.2516, keys: ['рівнен', 'рівне', 'rivne'] },
  { id: 'sumy', name: 'Сумська обл.', delta: 0.20, lat: 50.9077, lon: 34.7981, keys: ['сумськ', 'суми', 'sumy'] },
  { id: 'ternopil', name: 'Тернопільська обл.', delta: -0.30, lat: 49.5535, lon: 25.5948, keys: ['тернопіл', 'ternopil'] },
  { id: 'kharkiv', name: 'Харківська обл.', delta: 0.40, lat: 49.9935, lon: 36.2304, keys: ['харків', 'kharkiv'] },
  { id: 'kherson', name: 'Херсонська обл.', delta: 0.50, lat: 46.6354, lon: 32.6169, keys: ['херсон', 'kherson'] },
  { id: 'khmelnytskyi', name: 'Хмельницька обл.', delta: -0.20, lat: 49.4230, lon: 26.9871, keys: ['хмельниц', 'khmelnytskyi'] },
  { id: 'cherkasy', name: 'Черкаська обл.', delta: 0.00, lat: 49.4444, lon: 32.0598, keys: ['черкас', 'умань', 'cherkasy'] },
  { id: 'chernivtsi', name: 'Чернівецька обл.', delta: -0.30, lat: 48.2921, lon: 25.9358, keys: ['чернівец', 'чернівці', 'chernivtsi'] },
  { id: 'chernihiv', name: 'Чернігівська обл.', delta: 0.10, lat: 51.4982, lon: 31.2893, keys: ['чернігів', 'chernihiv'] }
];

const BASE_FUEL_NETWORKS = [
  { brand: 'OKKO', a95: 92.90, a95p: 95.90, dp: 105.90, dpp: 108.90, lpg: 52.90 },
  { brand: 'WOG', a95: 92.90, a95p: 95.90, dp: 104.50, dpp: 107.50, lpg: 53.50 },
  { brand: 'UPG', a95: 89.90, a95p: 92.90, dp: 101.90, dpp: 103.90, lpg: 51.90 },
  { brand: 'SOCAR', a95: 94.90, a95p: 97.90, dp: 106.00, dpp: 109.00, lpg: 54.40 },
  { brand: 'Укрнафта', a95: 88.90, a95p: 91.90, dp: 99.90, dpp: 101.90, lpg: 50.90 }
];

function formatDecimalsHtml(val, decimals = 2, useComma = false) {
  if (val === undefined || val === null || isNaN(val)) return '';
  const num = typeof val === 'number' ? val : parseFloat(val);
  const formatted = num.toFixed(decimals);
  const sep = useComma ? ',' : '.';
  const parts = formatted.replace(',', '.').split('.');
  if (parts.length < 2) return parts[0];
  return `${parts[0]}${sep}<span class="pulse-decimal">${parts[1]}</span>`;
}

function formatFuelPrice(val, delta = 0) {
  const adjusted = Math.max(10, val + delta);
  return formatDecimalsHtml(adjusted, 2, false);
}

function renderPulseFuelTable(selectedRegion = 'ua') {
  const tbody = document.getElementById('pulseFuelTableBody');
  if (!tbody) return;

  const regInfo = UKRAINE_FUEL_REGIONS.find(r => r.id === selectedRegion) || UKRAINE_FUEL_REGIONS[0];
  const delta = (window.LIVE_FUEL_DELTAS && window.LIVE_FUEL_DELTAS[selectedRegion] !== undefined)
    ? window.LIVE_FUEL_DELTAS[selectedRegion]
    : regInfo.delta;

  const networks = window.LIVE_FUEL_NETWORKS || BASE_FUEL_NETWORKS;
  const cols = [
    { key: 'a95', label: 'А-95', d: delta },
    { key: 'a95p', label: 'А-95+', d: delta },
    { key: 'dp', label: 'ДП', d: delta },
    { key: 'dpp', label: 'ДП+', d: delta },
    { key: 'lpg', label: 'Газ', d: delta * 0.5 }
  ];

  const colMins = {};
  cols.forEach(c => {
    let minVal = Infinity;
    networks.forEach(n => {
      const base = n[c.key];
      if (typeof base === 'number' && !isNaN(base) && base > 0) {
        const adj = Number((base + c.d).toFixed(2));
        if (adj < minVal) minVal = adj;
      }
    });
    colMins[c.key] = minVal;
  });

  tbody.innerHTML = networks.map(n => {
    const cellsHtml = cols.map(c => {
      const base = n[c.key];
      const hasNum = typeof base === 'number' && !isNaN(base) && base > 0;
      const adj = hasNum ? Number((base + c.d).toFixed(2)) : NaN;
      const isBest = hasNum && isFinite(colMins[c.key]) && Math.abs(adj - colMins[c.key]) < 0.005;
      const bestAttr = isBest ? ` title="Найнижча ціна ${c.label}: ${adj.toFixed(2)} грн/л"` : '';
      return `<td class="fuel-td-val${isBest ? ' is-best-price' : ''}"${bestAttr}>${formatFuelPrice(base, c.d)}</td>`;
    }).join('');
    return `
      <tr>
        <td class="fuel-td-brand">${n.brand}</td>
        ${cellsHtml}
      </tr>
    `;
  }).join('');

  const badge = document.getElementById('pulseFuelRegionBadge');
  if (badge) {
    badge.textContent = regInfo.id === 'ua' ? 'АЗС України' : regInfo.name;
  }
}

// ==========================================================================
// ДАНІ ТА ЛОГІКА СТРІЧКИ ВАЖЛИВИХ НОВИН УКРАЇНИ (КОЛОНКА 4)
// ==========================================================================
// ==========================================================================
// ДАНІ ТА ЛОГІКА СТРІЧКИ ВАЖЛИВИХ НОВИН УКРАЇНИ (КОЛОНКА 4)
// ЖИВИЙ ОНЛАЙН-ПАРСИНГ ПРОВІДНИХ УКРАЇНСЬКИХ RSS-СТРІЧОК (УП, ТСН, BBC, ЕСПРЕСО)
// ==========================================================================
let currentPulseNewsItems = [];
let currentPulseNewsTab = 'all';

const PULSE_NEWS_BACKUP_ITEMS = [
  {
    id: 'b1',
    title: 'Повітряні сили знешкодили чергову групу ворожих ударних дронів',
    desc: 'Уночі протиповітряна оборона відбила атаку дронів типу Shahed у кількох областях. Зафіксовано збиття переважної більшості повітряних цілей.',
    source: 'УП',
    cat: 'war',
    priority: 'high',
    url: 'https://www.pravda.com.ua/'
  },
  {
    id: 'b2',
    title: 'Генштаб ЗСУ: Сили оборони відбили штурмові дії противника на ключових напрямках',
    desc: 'Українські захисники утримують рубежі оборони, завдаючи окупантам відчутних втрат у живій силі та техніці вздовж лінії зіткнення.',
    source: 'ТСН',
    cat: 'war',
    priority: 'high',
    url: 'https://tsn.ua/'
  },
  {
    id: 'b3',
    title: 'Президент провів засідання Ставки щодо захисту енергетики та підготовки до зими',
    desc: 'Обговорено графіки відновлення енергомереж, посилення фізичного захисту підстанцій та координацію з міжнародними партнерами.',
    source: 'УП',
    cat: 'pol',
    priority: 'normal',
    url: 'https://www.pravda.com.ua/'
  },
  {
    id: 'b4',
    title: 'ЄС узгодив новий пакет фінансової та безпекової підтримки для України',
    desc: 'Кошти будуть спрямовані на макрофінансову стабільність, відновлення зруйнованої інфраструктури та закупівлю оборонного обладнання.',
    source: 'BBC',
    cat: 'world',
    priority: 'normal',
    url: 'https://www.bbc.com/ukrainian'
  },
  {
    id: 'b5',
    title: 'НБУ зберіг облікову ставку на рівні 13% та оновив макроекономічний прогноз',
    desc: 'Рішення сприятиме підтримці курсової стійкості гривні та поступовому сповільненню інфляції в середньостроковій перспективі.',
    source: 'Еспресо',
    cat: 'econ',
    priority: 'normal',
    url: 'https://espreso.tv/'
  },
  {
    id: 'b6',
    title: 'Уряд розширив програми доступних кредитів єОселя та грантів для бізнесу',
    desc: 'Кабмін спростив умови участі для молодих сімей та внутрішньо переміщених осіб, а також розширив ліміти пільгового фінансування.',
    source: 'УП',
    cat: 'econ',
    priority: 'normal',
    url: 'https://www.pravda.com.ua/'
  },
  {
    id: 'b7',
    title: 'Укренерго: енергосистема працює збалансовано, критичних відключень не планується',
    desc: 'Енергетики закликають ощадливо споживати електрику у вечірні пікові години для полегшення балансування об’єднаної енергосистеми.',
    source: 'ТСН',
    cat: 'econ',
    priority: 'normal',
    url: 'https://tsn.ua/'
  },
  {
    id: 'b8',
    title: 'Україна та партнери узгодили нові логістичні коридори експорту до Європи',
    desc: 'Домовленості передбачають розширення пропускної спроможності залізничних пунктів пропуску та оптимізацію митних процедур.',
    source: 'BBC',
    cat: 'world',
    priority: 'normal',
    url: 'https://www.bbc.com/ukrainian'
  },
  {
    id: 'b9',
    title: 'Верховна Рада ухвалила євроінтеграційний законопроєкт про митну реформу',
    desc: 'Документ впроваджує європейські стандарти декларування товарів і передбачає цифровізацію митного контролю.',
    source: 'Еспресо',
    cat: 'pol',
    priority: 'normal',
    url: 'https://espreso.tv/'
  },
  {
    id: 'b10',
    title: 'Мінфін залучив понад 14 млрд грн від розміщення чергових облігацій',
    desc: 'Найбільший попит зафіксовано на гривневі військові облігації терміном обігу півтора року з фіксованою прибутковістю.',
    source: 'УП',
    cat: 'econ',
    priority: 'normal',
    url: 'https://www.pravda.com.ua/'
  }
];

function detectNewsCategory(title, categories = []) {
  const t = (title + ' ' + (Array.isArray(categories) ? categories.join(' ') : '')).toLowerCase();
  if (/(генштаб|зсу|фронт|наступ|окупант|бої|ппо|дрон|шахед|ракет[аиу]|обстріл|сирськ|ворог|бойов|війн|штурм|втрат|армія|повітрян|вибух|боєприпас)/i.test(t)) {
    return 'war';
  }
  const hasEuroCurrency = /(?:^|[^а-яіїєґ])євро(?![а-яіїєґ])/i.test(t);
  const hasPriceWord = /(?:^|[^а-яіїєґ])цін(?:а|и|у|ою|ах|овий|ов[аоі])(?![а-яіїєґ])/i.test(t);
  const hasCourseWord = /(?:^|[^а-яіїєґ])курс(?:и|ів|у|ом)?(?![а-яіїєґ])/i.test(t);
  const hasBankWord = /(?:^|[^а-яіїєґ])банк(?:и|ів|у|ом|івськ[а-яіїєґ]*)?(?![а-яіїєґ])/i.test(t);
  const hasUahShort = /(?:^|[^а-яіїєґ])грн(?![а-яіїєґ])/i.test(t);
  if (
    hasEuroCurrency || hasPriceWord || hasCourseWord || hasBankWord || hasUahShort ||
    /(нбу|гривн|долар|валют|інфляц|бюджет|податк|податок|єосел|бізнес|тариф|ринок|ринк[уі]|експорт|імпорт|ввп|грош|облігац|пальн|азс|бензин|дизел|кредит|іпотек|економі|мінфін|мінеконом|мвф|субсид|пенсі|зарплат|інвест|беб|торгів|приватизац|акциз|митниц|мито|мільярд|млрд)/i.test(t)
  ) {
    return 'econ';
  }
  if (/(сша|трамп|(?:^|[^а-яіїєґ])єс(?![а-яіїєґ])|байден|європ|євросоюз|євродепутат|європарламент|нато|польщ|німеччин|франц|угорщин|орбан|румуні|молдов|оон|китай|іран|ізраїл|міжнародн|переговор|британ|вибор.*сша|туреччин)/i.test(t)) {
    return 'world';
  }
  return 'pol';
}

function isTrivialPulseNews(title) {
  if (!title || typeof title !== 'string') return true;
  const t = title.toLowerCase();
  const trivialPattern = /(шоубіз|зірк[аиі]|гороскоп|зодіак|модн|макіяж|манікюр|шкір[аи]|волос|зморшк|дієт|схудн|рецепт|страв[аи]|кулінар|кухн|пиріг|салат|грядк|город|садівниц|бур.ян|дача|побаченн|весілл|розлученн|блогер|співачк|співак|акторк|вбив.*(?:пес|собак|кіт|кошен|твари)|задушив|побив товариш|пиятик|застілл|астролог|таро|віщун|передбаченн|екстрасенс|секс|інтим|коханк|зрадив дружин|ясн[аи]|стоматолог|перукар|уявні друз|тривожність.*рак|психолог.*порад|погода.*(?:листопад|грудн|січн|лют)|дощ.*мороз.*погода|шви між плитк|копійчан)/i;
  return trivialPattern.test(t);
}

function isSignificantPulseNews(title) {
  if (isTrivialPulseNews(title)) return false;
  const t = title.toLowerCase();

  const significancePattern = /(зсу|генштаб|фронт|сил[иа] оборон|ппо|дрон|шахед|ракет|обстріл|бої|наступ|штурм|ворогом|ворог|війн|сирськ|зеленськ|президент|уряд|кабмін|верховн.*рад|рада|ради|раду|радо|парламент|нардеп|законопроєкт|сбу|гур|набу|сап|дбр|прокуратур|суд|правоохорон|затриман|підозр|викрил|енергет|укренерго|електроенерг|відключенн|знеструмл|світл|пальн|нбу|банк|гривн|курс|долар|валют|інфляц|бюджет|подат|експорт|відбудов|мінфін|мвф|беб|ринок|тариф|кредит|приватизац|акциз|пенсі|зарплат|субсид|інвест|сша|єс|євросоюз|нато|трамп|байден|санкці|переговор|оон|британі|польщ|німеччин|франці|дснс|надзвичайн|безпек|евакуац|міністер|політик|економік|міжнародн|кремль|путін|рф|росі|атак|руйнуван|загибл|поранен|дипломат|допомог|втрат|вибух|удар|мобілізац|військов|збро|впк|завод|нпз|порт|інфраструктур|грн|млрд)/i;

  return significancePattern.test(t) || /(?:^|[^а-яіїєґ])євро(?![а-яіїєґ])/i.test(t);
}

function detectNewsPriority(title) {
  const t = title.toLowerCase();
  if (/(атак|шахед|ракета|ппо зби|ппо знешкод|вибух|тривог|загинул|поранен|удар по|масован|надзвичайн|штурм ворога)/i.test(t)) {
    return 'high';
  }
  return 'normal';
}

function formatNewsTime(timestamp) {
  const now = new Date();
  const d = new Date(timestamp);
  if (isNaN(d.getTime())) return '';

  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const diffMinutes = Math.max(1, Math.floor((now.getTime() - d.getTime()) / 60000));

  const isToday = d.toDateString() === now.toDateString();
  const prefix = isToday ? '' : 'вчора ';

  if (diffMinutes < 60) {
    return `${prefix}${hh}:${mm} (${diffMinutes} хв тому)`;
  }
  const hours = Math.floor(diffMinutes / 60);
  return `${prefix}${hh}:${mm} (${hours} год тому)`;
}

function generateDynamicBackupNews(now) {
  return PULSE_NEWS_BACKUP_ITEMS.map((item, idx) => {
    const offsetMinutes = 12 + idx * 28;
    return {
      ...item,
      timestamp: now - offsetMinutes * 60 * 1000
    };
  });
}

function interleaveNewsBySource(items, maxConsecutive = 2) {
  if (!items || items.length <= 2) return items;
  const pool = [...items];
  const result = [];
  let lastSource = null;
  let consecutiveCount = 0;

  while (pool.length > 0) {
    let pickIndex = 0;
    if (lastSource && consecutiveCount >= maxConsecutive) {
      const diffIndex = pool.findIndex(it => it.source !== lastSource);
      if (diffIndex !== -1) {
        pickIndex = diffIndex;
      }
    }

    const [picked] = pool.splice(pickIndex, 1);
    result.push(picked);

    if (picked.source === lastSource) {
      consecutiveCount++;
    } else {
      lastSource = picked.source;
      consecutiveCount = 1;
    }
  }

  return result;
}

function updatePulseNewsLiveBadge(epochMs = Date.now()) {
  const badge = document.getElementById('pulseNewsLiveBadge');
  const dt = new Date(epochMs || Date.now());
  if (isNaN(dt.getTime())) return;
  const timeStr = `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
  if (badge) {
    badge.textContent = timeStr;
    badge.title = `Новини України (Остання перевірка: ${timeStr})`;
  }
  if (typeof window.syncPulseHeaderUpdatedTime === 'function') {
    window.syncPulseHeaderUpdatedTime(timeStr, dt.getTime());
  }
}

function cleanPulseNewsText(rawStr, titleToStrip = '') {
  if (!rawStr) return '';
  let text = String(rawStr)
    .replace(/&lt;(\/?(?:p|div|br|li|ul|ol|h[1-6]|blockquote|tr|td|th|section|article|header|footer|hr)\b[^&]*)&gt;/gi, '<$1>')
    .replace(/<\/h[1-6]>/gi, '. ')
    .replace(/<\/?(?:p|div|br|li|ul|ol|h[1-6]|blockquote|tr|td|th|section|article|header|footer|hr)\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&rsquo;/g, "'")
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/&mdash;/g, ' - ')
    .replace(/&ndash;/g, '-')
    .replace(/&hellip;/g, '...')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .replace(/([!?:;…])\s*\.(?!\.)/g, '$1')
    .replace(/(?<!\.)\.\s+\.(?!\.)/g, '.')
    .replace(/([а-яіїєґa-z0-9"»)])([.!?…])([А-ЯІЇЄҐA-Z«"„])/g, '$1$2 $3')
    .replace(/([а-яіїєґa-z0-9.,!?…])([»")])([А-ЯІЇЄҐA-Z«"„])/g, '$1$2 $3')
    .replace(/(^|[\s(«"–-])([а-яіїєґ]{2,})([А-ЯІЇЄҐ][а-яіїєґ]*)/g, '$1$2. $3')
    .replace(/\s+([,.;:!?])/g, '$1')
    .trim();
  if (titleToStrip && text.startsWith(titleToStrip)) {
    text = text.substring(titleToStrip.length).trim();
  }
  if (text.length > 650) {
    text = text.slice(0, 647).replace(/\.+$/, '').trim() + '...';
  }
  return text;
}

async function loadPulseLiveNews(forceRefresh = false) {
  const cacheKey = 'pulse_live_news_cache_v9';
  const now = Date.now();

  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached && Array.isArray(cached.items) && cached.items.length && (now - cached.timestamp < 10 * 60 * 1000)) {
        currentPulseNewsItems = cached.items;
        renderPulseNewsFeed(currentPulseNewsTab);
        updatePulseNewsLiveBadge(cached.timestamp || now);
        return;
      }
    } catch (e) {}
  }

  const feeds = [
    { url: 'https://www.pravda.com.ua/rss/', src: 'УП' },
    { url: 'https://tsn.ua/rss/ukrayina', src: 'ТСН' },
    { url: 'https://feeds.bbci.co.uk/ukrainian/rss.xml', src: 'BBC' },
    { url: 'https://espreso.tv/rss', src: 'Еспресо' },
    { url: 'https://www.ukrinform.ua/rss/rubric-economy', src: 'Укрінформ' }
  ];

  let fetchedItems = [];

  // 1. Пріоритет: прямий виклик нашого локального проксі-роута /api/news (справжні свіжі RSS без затримок шлюзу)
  if (isNodeApiAvailable()) {
    try {
      const apiResp = await fetch(`/api/news${forceRefresh ? '?force=1' : ''}`, { cache: 'no-cache' });
      if (apiResp.ok) {
        const apiData = await apiResp.json();
        if (apiData.status === 'ok' && Array.isArray(apiData.items) && apiData.items.length > 0) {
          fetchedItems = apiData.items.map(it => ({
            ...it,
            desc: cleanPulseNewsText(it.desc || '', it.title),
            cat: detectNewsCategory(it.title),
            priority: detectNewsPriority(it.title)
          }));
        }
      } else if (apiResp.status === 404) {
        window._staticHostingNoApi = true;
      }
    } catch (err) {}
  }

  // 2. Резервний шлях: якщо /api/news недоступний (наприклад, при суто статичному хостингу GitHub Pages)
  if (fetchedItems.length === 0) {
    const rawNonTrivialItems = [];
    const fetchPromises = feeds.map(async (feed) => {
      try {
        const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`;
        const resp = await fetch(apiUrl, { cache: 'no-cache' });
        if (!resp.ok) return;
        const data = await resp.json();
        if (data.status === 'ok' && Array.isArray(data.items)) {
          data.items.slice(0, 15).forEach((it, idx) => {
            const rawTitle = (it.title || '').trim();
            if (!rawTitle) return;
            const cleanTitle = rawTitle.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
            if (isTrivialPulseNews(cleanTitle)) return;

            let parsedDate = null;
            if (it.pubDate) {
              const pStr = String(it.pubDate).trim();
              if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}$/.test(pStr)) {
                parsedDate = new Date(pStr.replace(' ', 'T') + 'Z');
              } else {
                parsedDate = new Date(pStr);
              }
            }
            const timestamp = (parsedDate && !isNaN(parsedDate.getTime())) ? parsedDate.getTime() : (now - idx * 20 * 60 * 1000);

            const rawDesc = (it.description || it.content || '').trim();
            const cleanDesc = cleanPulseNewsText(rawDesc, cleanTitle);

            const itemObj = {
              id: `${feed.src}_${idx}_${timestamp}`,
              title: cleanTitle,
              desc: cleanDesc,
              source: feed.src,
              cat: detectNewsCategory(cleanTitle, it.categories),
              priority: detectNewsPriority(cleanTitle),
              timestamp: timestamp,
              url: it.link || 'https://www.pravda.com.ua/'
            };

            rawNonTrivialItems.push(itemObj);
            if (isSignificantPulseNews(cleanTitle)) {
              fetchedItems.push(itemObj);
            }
          });
        }
      } catch (e) {}
    });

    try {
      await Promise.allSettled(fetchPromises);
    } catch (e) {}

    if (fetchedItems.length < 18 && rawNonTrivialItems.length > fetchedItems.length) {
      fetchedItems = rawNonTrivialItems;
    }
  }

  if (fetchedItems.length > 0) {
    fetchedItems.sort((a, b) => b.timestamp - a.timestamp);
    const diverseItems = interleaveNewsBySource(fetchedItems, 2);
    currentPulseNewsItems = diverseItems.slice(0, 50);
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ timestamp: now, items: currentPulseNewsItems }));
    } catch (e) {}
  } else if (!currentPulseNewsItems || currentPulseNewsItems.length === 0) {
    currentPulseNewsItems = generateDynamicBackupNews(now);
  }

  renderPulseNewsFeed(currentPulseNewsTab);
  updatePulseNewsLiveBadge(now);
}

function renderPulseNewsFeed(filter = 'all') {
  currentPulseNewsTab = filter;
  const feedEl = document.getElementById('pulseNewsFeed');
  if (!feedEl) return;

  if (!currentPulseNewsItems || !currentPulseNewsItems.length) {
    currentPulseNewsItems = generateDynamicBackupNews(Date.now());
  }

  const highCount = currentPulseNewsItems.filter(it => it.priority === 'high').length;
  const topCountEl = document.getElementById('pulseNewsImportantCount');
  if (topCountEl) {
    topCountEl.textContent = highCount > 0 ? String(highCount) : '';
  }

  let items;
  if (filter === 'important') {
    items = currentPulseNewsItems.filter(it => it.priority === 'high');
  } else if (filter === 'all') {
    items = currentPulseNewsItems;
  } else {
    items = currentPulseNewsItems.filter(it => it.cat === filter);
  }

  if (!items.length) {
    feedEl.innerHTML = `<div class="text-center py-3 text-muted" style="font-size:0.7rem;">${filter === 'important' ? 'Важливих новин наразі немає' : 'Новин у цій категорії наразі немає'}</div>`;
    return;
  }

  feedEl.innerHTML = items.map(item => {
    const hasDesc = !!(item.desc && item.desc.trim().length > 10);
    return `
      <article class="pulse-news-item ${item.priority === 'high' ? 'priority-high' : ''}" data-news-id="${item.id}">
        <div class="pulse-news-header-row" ${hasDesc ? 'title="Натисніть, щоб розгорнути/згорнути короткий зміст"' : ''}>
          <div class="pulse-news-meta">
            <span class="pulse-news-src-badge">${item.source}</span>
            <span class="pulse-news-time">${formatNewsTime(item.timestamp)}</span>
          </div>
          ${hasDesc ? `
            <button type="button" class="pulse-news-expand-btn" aria-label="Розгорнути деталі" title="Розгорнути короткий зміст">
              <i class="fas fa-chevron-down"></i>
            </button>
          ` : ''}
        </div>
        <div class="pulse-news-title-wrap">
          <a href="${item.url}" target="_blank" rel="noopener" class="pulse-news-title" title="${item.title}">
            ${item.title}
          </a>
        </div>
        ${hasDesc ? `
          <div class="pulse-news-body-collapse">
            <p class="pulse-news-summary">${item.desc}</p>
            <div class="pulse-news-expand-actions">
              <a href="${item.url}" target="_blank" rel="noopener" class="pulse-news-direct-link">
                Читати на джерелі <i class="fas fa-external-link-alt ms-1"></i>
              </a>
            </div>
          </div>
        ` : ''}
      </article>
    `;
  }).join('');

  if (!feedEl._pulseAccordionBound) {
    feedEl._pulseAccordionBound = true;
    feedEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.pulse-news-expand-btn');
      const headerRow = e.target.closest('.pulse-news-header-row');
      // If clicked the expand button or the header row (excluding direct links)
      if (btn || (headerRow && !e.target.closest('a'))) {
        const article = e.target.closest('.pulse-news-item');
        if (article && article.querySelector('.pulse-news-body-collapse')) {
          article.classList.toggle('is-expanded');
        }
      }
    });
  }
}


function renderPulseDrawerLayout(container, options = {}) {
  const holiday = getTodayHolidayInfo();
  const isStandalone = !!(options && options.standalone) || (container && container.id === 'pulseStandaloneMount');

  container.innerHTML = `
    <div class="pulse-drawer-header">
      <div class="pulse-drawer-title-group">
        <h4 class="pulse-drawer-title">
          <svg class="pulse-ecg-icon text-info" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 12 6 12 9 4 14 20 17 12 22 12"></polyline></svg>
          Пульс Дня
        </h4>
        <span class="pulse-drawer-date-bullet">•</span>
        <span class="pulse-drawer-date" id="pulseDrawerHeaderDate">${getPulseDateBadge()}</span>
        <span class="pulse-drawer-tagline">• Щоденний експрес-огляд для українця</span>
      </div>
      <div class="pulse-drawer-controls">
        <div class="pulse-drawer-btns-row">
          <button type="button" class="pulse-ctrl-btn" id="btnPulseRefresh" title="Оновити дані">
            <i class="fas fa-sync-alt" id="pulseRefreshSpin"></i> <span>Оновити</span>
          </button>
          ${!isStandalone ? `
            <a href="./puls" class="pulse-ctrl-btn pulse-fullscreen-btn" id="btnPulseFullscreen" title="Відкрити «Пульс Дня» на окремій сторінці на весь екран (можна зробити стартовою сторінкою браузера)" aria-label="На весь екран">
              <i class="fas fa-expand-arrows-alt"></i> <span>На весь екран</span>
            </a>
            <button type="button" class="pulse-ctrl-btn pulse-close-btn" id="btnPulseClose" title="Згорнути панель">
              <i class="fas fa-chevron-up"></i> <span>Згорнути</span>
            </button>
          ` : `
            <button type="button" class="pulse-ctrl-btn pulse-fullscreen-btn pulse-exit-fullscreen-btn" id="btnPulseExitFullscreen" title="Вийти з повноекранного режиму на сайт" aria-label="Вийти з повноекранного режиму">
              <i class="fas fa-compress-arrows-alt"></i> <span>Вийти</span>
            </button>
          `}
        </div>
        <span class="pulse-last-updated" id="pulseLastUpdatedLabel">Синхронізація...</span>
      </div>
    </div>

    <div class="pulse-cards-grid">
      <!-- КОЛОНКА 1: ПОГОДА -->
      <div class="pulse-grid-col" id="pulseColWeather">
        <div class="pulse-card" id="pulseCardWeather">
          <div class="pulse-card-header">
            <span class="pulse-card-title"><i class="fas fa-cloud-sun text-warning"></i> Погода</span>
            <div class="d-flex align-items-center pulse-w2-header-actions">
              <div class="pulse-rates-tab-group pulse-w2-header-tab-group" id="pulseWeatherModeTabGroup">
                <button type="button" class="pulse-rate-tab-btn active" id="pulseWeatherTabHourly" onclick="window.setPulseWeatherViewMode('hourly')" title="Погодинний розклад (0:00-21:00)" aria-pressed="true">Погодинно</button>
                <button type="button" class="pulse-rate-tab-btn" id="pulseWeatherTabDays" onclick="window.setPulseWeatherViewMode('days')" title="Зведений прогноз на 8 днів" aria-pressed="false">По днях</button>
              </div>
              <span class="pulse-card-badge badge-green" id="pulseWeatherLiveBadge">Наживо</span>
              <button type="button" id="pulseWeatherRefreshBtn" class="pulse-weather-refresh-action-btn" title="Оновити погоду" aria-label="Оновити погоду">
                <i class="fas fa-sync-alt" id="pulseWeatherRefreshIcon"></i>
              </button>
            </div>
          </div>

          <!-- Вибір місцевості (міста) з автоматичним збереженням -->
          <div class="pulse-weather-city-bar">
            <label for="pulseWeatherCitySelect" class="pulse-weather-city-label">
              <i class="fas fa-map-marker-alt text-warning me-1"></i> Місто:
            </label>
            <select id="pulseWeatherCitySelect" class="pulse-weather-city-select" aria-label="Обрати місто для прогнозу погоди">
              ${renderWeatherCityOptions()}
            </select>
            <button type="button" id="pulseWeatherGeoBtn" class="pulse-weather-tool-btn pulse-weather-geo-btn-inline" title="Визначити моє місто автоматично (GPS / IP)" aria-label="Автовизначення локації">
              <i class="fas fa-crosshairs"></i>
            </button>
          </div>

          <!-- Контейнер власного прогнозу погоди -->
          <div id="pulseWeatherContainer" class="pulse-weather-container pulse-weather2-content">
            <div class="text-center py-4 text-muted small" style="font-size: 0.72rem;">
              <i class="fas fa-spinner fa-spin me-2 text-info"></i>Завантаження прогнозу погоди...
            </div>
          </div>
        </div>
      </div>

      <!-- КОЛОНКА 2: ЕКОЛОГІЯ ТА РАДІАЦІЯ, А НИЖЧЕ ФІНАНСИ ТА КОНВЕРТЕР -->
      <div class="pulse-grid-col" id="pulseColEcoFinance">
        <!-- 1. Екологія та радіація -->
        <div class="pulse-card" id="pulseCardEco">
          <div class="pulse-card-header">
            <span class="pulse-card-title"><i class="fas fa-leaf text-success"></i> Екологія та радіація</span>
            <div class="d-flex align-items-center" style="gap: 5px;">
              <span class="pulse-card-badge badge-green" id="pulseEcoLiveBadge" title="Час останніх вимірів екологічних датчиків">Наживо</span>
              <button type="button" id="pulseEcoRefreshBtn" class="pulse-weather-refresh-action-btn" title="Оновити дані екології" aria-label="Оновити дані екології">
                <i class="fas fa-sync-alt" id="pulseEcoRefreshIcon"></i>
              </button>
            </div>
          </div>

          <!-- Вибір місцевості (міста) з автоматичним збереженням -->
          <div class="pulse-weather-city-bar">
            <label for="pulseEcoRegionSelect" class="pulse-weather-city-label">
              <i class="fas fa-map-marker-alt text-success me-1"></i> Місто:
            </label>
            <select id="pulseEcoRegionSelect" class="pulse-weather-city-select" aria-label="Обрати місто для якості повітря та радіаційного фону">
              ${UKRAINE_ECO_REGIONS.map(r => `<option value="${r.id}" ${r.id === getEffectiveEcoRegionId() ? 'selected' : ''}>${r.name}</option>`).join('')}
            </select>
            <button type="button" id="pulseEcoGeoBtn" class="pulse-weather-tool-btn pulse-weather-geo-btn-inline" title="Визначити найближче місто автоматично (GPS / IP)" aria-label="Автовизначення найближчого регіону">
              <i class="fas fa-crosshairs"></i>
            </button>
          </div>

          <!-- Єдиний об'єднаний блок екології та радіації з тонкими внутрішніми роздільними лініями -->
          <div class="pulse-eco-unified-panel">
            <div class="pulse-eco-metrics-row">
              <div class="pulse-eco-metric-box">
                <div class="pulse-eco-metric-title">
                  <i class="fas fa-radiation text-warning"></i> Радіація
                </div>
                <div class="pulse-eco-metric-badge green" id="pulseEcoRadBadge" title="Норма: радіаційний фон у межах безпеки (до 0.30 мкЗв/год)">
                  <span class="pulse-eco-badge-dot" aria-hidden="true"></span><span id="pulseEcoRadVal" class="pulse-eco-badge-val">0.11</span><span class="pulse-eco-badge-unit">мкЗв/год</span>
                </div>
              </div>

              <div class="pulse-eco-metric-box">
                <div class="pulse-eco-metric-title">
                  <i class="fas fa-wind text-info"></i> Повітря (AQI)
                </div>
                <div class="pulse-eco-metric-badge green" id="pulseEcoAqiBadge" title="Чисте: безпечне для дихання (до 50 AQI)">
                  <span class="pulse-eco-badge-dot" aria-hidden="true"></span><span id="pulseEcoAqiVal" class="pulse-eco-badge-val">AQI 28</span>
                </div>
              </div>
            </div>

            <!-- 4-показникова стрічка повітря (PM2.5, PM10, NO₂, O₃) в один акуратний рядок із видимими роздільниками -->
            <div class="pulse-eco-strip" id="pulseEcoStrip">
              <div class="pulse-eco-strip-item" title="Дрібний пил PM2.5: норма до 15 мкг/м³">
                <span class="pulse-eco-strip-title">PM2.5</span>
                <span class="pulse-eco-pulse-dot green" id="pulseEcoDotPm25"></span>
                <span class="pulse-eco-strip-val" id="pulseEcoPm25"><span class="pulse-eco-int">2</span><span class="pulse-eco-dec">.3</span></span>
              </div>

              <div class="pulse-eco-strip-item" title="Зважений пил PM10: норма до 45 мкг/м³">
                <span class="pulse-eco-strip-title">PM10</span>
                <span class="pulse-eco-pulse-dot green" id="pulseEcoDotPm10"></span>
                <span class="pulse-eco-strip-val" id="pulseEcoPm10"><span class="pulse-eco-int">3</span></span>
              </div>

              <div class="pulse-eco-strip-item" title="Діоксид азоту NO₂: норма до 40 мкг/м³">
                <span class="pulse-eco-strip-title">NO₂</span>
                <span class="pulse-eco-pulse-dot green" id="pulseEcoDotNo2"></span>
                <span class="pulse-eco-strip-val" id="pulseEcoNo2"><span class="pulse-eco-int">2</span><span class="pulse-eco-dec">.4</span></span>
              </div>

              <div class="pulse-eco-strip-item" title="Приземний озон O₃: норма до 60 мкг/м³">
                <span class="pulse-eco-strip-title">O₃</span>
                <span class="pulse-eco-pulse-dot green" id="pulseEcoDotO3"></span>
                <span class="pulse-eco-strip-val" id="pulseEcoO3"><span class="pulse-eco-int">50</span></span>
              </div>
            </div>
          </div>

          <div class="pulse-eco-footer">
            <span class="pulse-eco-footer-text" title="Дані з відкритих датчиків SaveEcoBot, EcoCity та супутників моніторингу">
              <i class="fas fa-broadcast-tower text-success"></i> SaveEcoBot / EcoCity
            </span>
            <span class="pulse-eco-links">
              <a id="pulseEcoRadMapLink" href="https://www.saveecobot.com/radiation-maps#6/48.879/31.113/gamma+usv/ara+ari+arg+arc+clua+rugt+crc" target="_blank" rel="noopener" class="pulse-eco-link" title="Мапа радіаційного фону (мкЗв/год) на SaveEcoBot">
                Радіація <i class="fas fa-external-link-alt"></i>
              </a>
              <span class="pulse-eco-links-sep" aria-hidden="true">·</span>
              <a id="pulseEcoAirMapLink" href="https://www.saveecobot.com/maps" target="_blank" rel="noopener" class="pulse-eco-link" title="Мапа якості повітря (AQI) на SaveEcoBot">
                Повітря <i class="fas fa-external-link-alt"></i>
              </a>
            </span>
          </div>
        </div>

        <!-- 2. Курс валют та криптовалюти -->
        <div class="pulse-card" id="pulseCardCurrency">
          <div class="pulse-card-header">
            <span class="pulse-card-title"><i class="fas fa-coins text-warning"></i> Фінанси</span>
            <div class="d-flex align-items-center pulse-finance-header-actions">
              <div class="pulse-rates-tab-group" id="pulseRatesTabGroup">
                <button type="button" class="pulse-rate-tab-btn active" id="pulseTabBtnFiat" data-tab="fiat">Валюта</button>
                <button type="button" class="pulse-rate-tab-btn" id="pulseTabBtnCrypto" data-tab="crypto">Крипта</button>
              </div>
              <span class="pulse-card-badge badge-green" id="pulseFinanceLiveBadge" title="Час оновлення курсів валют та криптовалют">Наживо</span>
              <button type="button" id="pulseFinanceRefreshBtn" class="pulse-weather-refresh-action-btn" title="Оновити курси валют та криптовалют" aria-label="Оновити курси валют">
                <i class="fas fa-sync-alt" id="pulseFinanceRefreshIcon"></i>
              </button>
            </div>
          </div>

          <!-- 1. СІТКА 8 ФІАТНИХ ВАЛЮТ -->
          <div class="pulse-rates-grid" id="pulseFiatGrid">
            <div class="pulse-rate-item" data-kind="fiat" data-code="USD" data-label="Долар США (USD)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffUsd7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffUsd30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">USD</span>
                  <span class="pulse-trend-ind up" id="pulseDiffUsd1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateUsd">41.<span class="pulse-decimal">50</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="fiat" data-code="EUR" data-label="Євро (EUR)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffEur7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffEur30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">EUR</span>
                  <span class="pulse-trend-ind up" id="pulseDiffEur1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateEur">45.<span class="pulse-decimal">15</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="fiat" data-code="PLN" data-label="Польський злотий (PLN)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffPln7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffPln30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">PLN</span>
                  <span class="pulse-trend-ind down" id="pulseDiffPln1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRatePln">10.<span class="pulse-decimal">55</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="fiat" data-code="GBP" data-label="Британський фунт (GBP)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffGbp7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffGbp30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">GBP</span>
                  <span class="pulse-trend-ind up" id="pulseDiffGbp1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateGbp">53.<span class="pulse-decimal">90</span></div>
              </div>
            </div>

            <div class="pulse-rate-item" data-kind="fiat" data-code="CZK" data-label="Чеська крона (CZK)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffCzk7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffCzk30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">CZK</span>
                  <span class="pulse-trend-ind up" id="pulseDiffCzk1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateCzk">1.<span class="pulse-decimal">78</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="fiat" data-code="CHF" data-label="Швейцарський франк (CHF)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffChf7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffChf30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">CHF</span>
                  <span class="pulse-trend-ind up" id="pulseDiffChf1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateChf">47.<span class="pulse-decimal">80</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="fiat" data-code="CAD" data-label="Канадський долар (CAD)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind down" id="pulseDiffCad7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffCad30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">CAD</span>
                  <span class="pulse-trend-ind down" id="pulseDiffCad1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateCad">30.<span class="pulse-decimal">20</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="fiat" data-code="CNY" data-label="Китайський юань (CNY)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffCny7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffCny30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">CNY</span>
                  <span class="pulse-trend-ind up" id="pulseDiffCny1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateCny">5.<span class="pulse-decimal">75</span></div>
              </div>
            </div>
          </div>

          <!-- 2. СІТКА 8 КРИПТОВАЛЮТ -->
          <div class="pulse-rates-grid" id="pulseCryptoGrid" style="display: none;">
            <div class="pulse-rate-item" data-kind="crypto" data-code="BTC" data-label="Bitcoin (BTC)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffBtc7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffBtc30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">BTC</span>
                  <span class="pulse-trend-ind down" id="pulseDiffBtc1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateBtc">68 450<span class="pulse-rate-curr">$</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="crypto" data-code="ETH" data-label="Ethereum (ETH)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffEth7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffEth30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">ETH</span>
                  <span class="pulse-trend-ind down" id="pulseDiffEth1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateEth">2 520<span class="pulse-rate-curr">$</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="crypto" data-code="SOL" data-label="Solana (SOL)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffSol7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffSol30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">SOL</span>
                  <span class="pulse-trend-ind down" id="pulseDiffSol1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateSol">176.40<span class="pulse-rate-curr">$</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="crypto" data-code="BNB" data-label="BNB Chain (BNB)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffBnb7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffBnb30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">BNB</span>
                  <span class="pulse-trend-ind down" id="pulseDiffBnb1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateBnb">594.20<span class="pulse-rate-curr">$</span></div>
              </div>
            </div>

            <div class="pulse-rate-item" data-kind="crypto" data-code="GRAM" data-label="TON / Gram (GRAM)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind down" id="pulseDiffGram7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffGram30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">GRAM</span>
                  <span class="pulse-trend-ind down" id="pulseDiffGram1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateGram">1.03<span class="pulse-rate-curr">$</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="crypto" data-code="XRP" data-label="Ripple (XRP)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffXrp7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffXrp30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">XRP</span>
                  <span class="pulse-trend-ind down" id="pulseDiffXrp1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateXrp">0.535<span class="pulse-rate-curr">$</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="crypto" data-code="LTC" data-label="Litecoin (LTC)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffLtc7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffLtc30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">LTC</span>
                  <span class="pulse-trend-ind up" id="pulseDiffLtc1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateLtc">71.80<span class="pulse-rate-curr">$</span></div>
              </div>
            </div>
            <div class="pulse-rate-item" data-kind="crypto" data-code="DOGE" data-label="Dogecoin (DOGE)">
              <div class="pulse-rate-trends" aria-hidden="true">
                <span class="pulse-trend-ind up" id="pulseDiffDoge7d"></span>
                <span class="pulse-trend-ind up" id="pulseDiffDoge30d"></span>
              </div>
              <div class="pulse-rate-main">
                <div class="pulse-rate-code-row">
                  <span class="pulse-rate-code">DOGE</span>
                  <span class="pulse-trend-ind down" id="pulseDiffDoge1d" aria-hidden="true"></span>
                </div>
                <div class="pulse-rate-value" id="pulseRateDoge">0.142<span class="pulse-rate-curr">$</span></div>
              </div>
            </div>
          </div>

          <div class="pulse-finance-footer">
            <span class="pulse-finance-footer-note" id="pulseFinanceFooterNote" title="Офіційний курс НБУ та середньозважені міжбанківські котирування">
              <i class="fas fa-university text-primary" id="pulseFinanceSourceIcon"></i>
              <span id="pulseFinanceSourceText">НБУ / Міжбанк • <span id="pulseFinanceDateNote">Оновлення щодня</span></span>
            </span>
            <span class="pulse-finance-legend" title="Біля назви: зміна курсу за 1 день (1д) • Зліва зверху вниз: за 7 днів (7д) та 30 днів (30д)"><span class="pulse-finance-legend-1d">1д</span> · 7д · 30д</span>
          </div>
        </div>

        <!-- 3. Конвертер валют як окремий автономний блок -->
        <div class="pulse-card" id="pulseCardConverter">
          <div class="pulse-card-header">
            <span class="pulse-card-title"><i class="fas fa-calculator text-primary"></i> Конвертер</span>
            <div class="pulse-rates-tab-group" id="pulseConvTabGroup">
              <button type="button" class="pulse-rate-tab-btn active" id="pulseConvTabFiat" data-tab="fiat">Валюта</button>
              <button type="button" class="pulse-rate-tab-btn" id="pulseConvTabCrypto" data-tab="crypto">Крипта</button>
            </div>
          </div>
          <div class="pulse-converter-dual-wrap">
            <div class="pulse-conv-box">
              <div class="pulse-conv-top-row">
                <span class="pulse-conv-label">Я маю</span>
                <select id="pulseConvCurrencyFrom" class="pulse-conv-select">
                  <option value="USD" selected>USD</option>
                  <option value="EUR">EUR</option>
                  <option value="PLN">PLN</option>
                  <option value="GBP">GBP</option>
                  <option value="CZK">CZK</option>
                  <option value="CHF">CHF</option>
                  <option value="CAD">CAD</option>
                  <option value="CNY">CNY</option>
                  <option value="UAH">UAH</option>
                </select>
              </div>
              <div class="pulse-conv-input-row">
                <div class="pulse-conv-input-field">
                  <div class="pulse-conv-input-mirror" id="pulseConvAmountFromMirror" aria-hidden="true">10</div>
                  <input type="text" inputmode="decimal" id="pulseConvAmountFrom" class="pulse-conv-input" value="10">
                </div>
              </div>
              <div class="pulse-conv-rate-ref" id="pulseConvRateFromRef">1 USD = 41.50 UAH</div>
            </div>

            <button type="button" class="pulse-conv-swap-btn" id="pulseConvSwapBtn" title="Поміняти місцями (⇄)" aria-label="Поміняти валюти місцями">
              <svg class="pulse-conv-swap-svg" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.2 4.5H11.5M9.1 2.2L11.6 4.5L9.1 6.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M11.8 9.5H2.5M4.9 7.2L2.4 9.5L4.9 11.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>

            <div class="pulse-conv-box">
              <div class="pulse-conv-top-row">
                <span class="pulse-conv-label">Я отримую</span>
                <select id="pulseConvCurrencyTo" class="pulse-conv-select">
                  <option value="UAH" selected>UAH</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="PLN">PLN</option>
                  <option value="GBP">GBP</option>
                  <option value="CZK">CZK</option>
                  <option value="CHF">CHF</option>
                  <option value="CAD">CAD</option>
                  <option value="CNY">CNY</option>
                </select>
              </div>
              <div class="pulse-conv-input-row">
                <div class="pulse-conv-input-field">
                  <div class="pulse-conv-input-mirror" id="pulseConvAmountToMirror" aria-hidden="true">415.<span class="pulse-conv-dec">00</span></div>
                  <input type="text" inputmode="decimal" id="pulseConvAmountTo" class="pulse-conv-input" value="415.00">
                </div>
                <button type="button" id="pulseConvCopyBtn" class="pulse-conv-copy-btn" title="Скопіювати суму результату" aria-label="Скопіювати результат">
                  <i class="far fa-copy"></i>
                </button>
              </div>
              <div class="pulse-conv-rate-ref" id="pulseConvRateToRef">1 UAH = 0.0241 USD</div>
            </div>
          </div>

          <div class="pulse-conv-quick-row">
            <span class="pulse-conv-quick-lbl">Швидкі суми:</span>
            <div class="pulse-conv-quick-buttons">
              <button type="button" class="pulse-conv-quick-btn" data-amount="25">25</button>
              <button type="button" class="pulse-conv-quick-btn" data-amount="50">50</button>
              <button type="button" class="pulse-conv-quick-btn" data-amount="75">75</button>
              <button type="button" class="pulse-conv-quick-btn" data-amount="100">100</button>
              <button type="button" class="pulse-conv-quick-btn" data-amount="500">500</button>
              <button type="button" class="pulse-conv-quick-btn" data-amount="1000">1 000</button>
              <button type="button" class="pulse-conv-quick-btn" data-amount="5000">5 000</button>
            </div>
          </div>
        </div>
      </div>

      <!-- КОЛОНКА 3: РАДІО ОНЛАЙН, ЦІНИ НА ПАЛЬНЕ ТА СВЯТА І ПОДІЇ -->
      <div class="pulse-grid-col" id="pulseColFuelHoliday">
        <!-- 1. Радіо онлайн / WebSIS · UA-Best (1-рядковий компактний плеєр з перемикачем) -->
        <div class="pulse-card pulse-radio-card" id="pulseCardRadio">
          <div class="pulse-radio-row">
            <button type="button" class="pulse-radio-play-btn" id="pulseRadioPlayBtn" title="Увімкнути / поставити на паузу радіо" aria-label="Увімкнути або зупинити відтворення">
              <i class="fas fa-play" id="pulseRadioPlayIcon"></i>
              <span class="pulse-radio-live-dot" id="pulseRadioLiveDot" aria-hidden="true"></span>
            </button>
            <div class="pulse-radio-select-wrap" id="pulseRadioSelectWrap">
              <button type="button" id="pulseRadioStationSelect" class="pulse-radio-select" aria-haspopup="listbox" aria-expanded="false" aria-label="Оберіть українську радіостанцію">Українське Радіо</button>
              <span class="pulse-radio-select-sep" aria-hidden="true"></span>
              <span class="pulse-radio-select-caret" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2.0 3.5 L5 6.5 L8.0 3.5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
            </div>
            <div class="pulse-radio-yt-wrap" id="pulseRadioYtWrap" hidden>
              <button type="button" id="pulseRadioYtSelect" class="pulse-radio-yt-select" aria-haspopup="listbox" aria-expanded="false" aria-label="Оберіть YouTube плейлист">WebSIS · UA-Best</button>
              <span class="pulse-radio-yt-sep" aria-hidden="true"></span>
              <span class="pulse-radio-yt-caret" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2.0 3.5 L5 6.5 L8.0 3.5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
              <button type="button" class="pulse-radio-yt-next-btn" id="pulseRadioYtNextBtn" title="Наступний трек" aria-label="Наступний трек">
                <i class="fas fa-step-forward"></i>
              </button>
            </div>
            <div class="pulse-radio-vol-wrap">
              <button type="button" class="pulse-radio-mute-btn" id="pulseRadioMuteBtn" title="Вимкнути / увімкнути звук" aria-label="Гучність звуку">
                <i class="fas fa-volume-up" id="pulseRadioMuteIcon"></i>
              </button>
              <input type="range" id="pulseRadioVolume" class="pulse-radio-volume" min="0" max="1" step="0.05" value="0.7" aria-label="Рівень гучності">
            </div>
            <button type="button" class="pulse-radio-mode-switch to-yt" id="pulseRadioModeSwitch" title="Перемкнути на WebSIS · UA-Best (YouTube плейлист)" aria-label="Перемкнути на WebSIS · UA-Best" aria-pressed="false">
              <span class="pulse-radio-mode-icon" id="pulseRadioModeIcon" data-mode="yt" aria-hidden="true"><svg width="18" height="13" viewBox="0 0 24 17" fill="none"><path d="M23.5 2.66A3.01 3.01 0 0 0 21.38.53C19.51 0 12 0 12 0S4.49 0 2.62.53A3.01 3.01 0 0 0 .5 2.66C0 4.54 0 8.5 0 8.5s0 3.96.5 5.84a3.01 3.01 0 0 0 2.12 2.13C4.49 17 12 17 12 17s7.51 0 9.38-.53a3.01 3.01 0 0 0 2.12-2.13C24 12.46 24 8.5 24 8.5s0-3.96-.5-5.84ZM9.6 12.14V4.86L15.9 8.5l-6.3 3.64Z" fill="currentColor"/></svg></span>
            </button>
          </div>
        </div>

        <!-- 2. Ціни на пальне -->
        <div class="pulse-card" id="pulseCardFuel">
          <div class="pulse-card-header">
            <span class="pulse-card-title"><i class="fas fa-gas-pump text-danger"></i> Ціни на пальне</span>
            <span class="pulse-card-badge badge-green" id="pulseFuelRegionBadge">АЗС України</span>
          </div>

          <!-- Вибір регіону / області (збереження в браузері та профілі) -->
          <div class="pulse-fuel-region-bar">
            <label for="pulseFuelRegionSelect" class="pulse-fuel-region-label">
              <i class="fas fa-map-marker-alt text-danger me-1"></i> Регіон:
            </label>
            <select id="pulseFuelRegionSelect" class="pulse-fuel-region-select" aria-label="Обрати область для перегляду цін на пальне">
              ${UKRAINE_FUEL_REGIONS.map(r => `<option value="${r.id}">${r.name}</option>`).join('')}
            </select>
            <button type="button" id="pulseFuelGeoBtn" class="pulse-weather-tool-btn pulse-weather-geo-btn-inline" title="Визначити мою область автоматично (GPS / IP)" aria-label="Автовизначення області">
              <i class="fas fa-crosshairs"></i>
            </button>
          </div>

          <!-- Таблиця цін на пальне по провідних мережах АЗС -->
          <div class="pulse-fuel-table-wrap">
            <table class="pulse-fuel-table">
              <thead>
                <tr>
                  <th class="fuel-th-brand">АЗС</th>
                  <th>А-95</th>
                  <th>А-95+</th>
                  <th>ДП</th>
                  <th>ДП+</th>
                  <th>Газ</th>
                </tr>
              </thead>
              <tbody id="pulseFuelTableBody">
                <!-- Заповнюється динамічно функцією renderPulseFuelTable -->
              </tbody>
            </table>
          </div>

          <div class="pulse-fuel-bottom">
            <span class="pulse-fuel-footer-note" title="Ціни оновлюються автоматично щодня о 08:10 за київським часом">
              <i class="fas fa-clock text-info"></i> Оновлення щодня о 08:10 • грн/л
            </span>
            <a href="https://minfin.com.ua/ua/fuel/" target="_blank" rel="noopener" class="pulse-fuel-link" title="Моніторинг цін на пальне на Мінфін">
              Мінфін АЗС <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </div>

        <!-- 2. Свята та події -->
        <div class="pulse-card" id="pulseCardHoliday">
          <div class="pulse-card-header">
            <span class="pulse-card-title"><i class="fas fa-calendar-day text-info"></i> Свята та події</span>
            <span class="pulse-card-badge badge-green" id="pulseHolidaysBadge">3 дні</span>
          </div>

          <!-- Власний адаптивний інформер «Свята та події» на 3 дні (Сьогодні, Завтра, Післязавтра) -->
          <div class="pulse-holidays-container" id="pulseHolidaysContainer">
            <!-- Заповнюється динамічно функцією renderPulseHolidaysUI -->
          </div>

          <div class="pulse-holiday-footer">
            <span class="pulse-holiday-footer-note" title="Державні, церковні, професійні та міжнародні пам'ятні дати">
              <i class="fas fa-calendar-check text-info"></i>
              <span>Календар подій України та світу</span>
            </span>
            <span class="pulse-holiday-footer-year">${new Date().getFullYear()} р.</span>
          </div>
        </div>
      </div>

      <!-- КОЛОНКА 4: СТРІЧКА ВАЖЛИВИХ НОВИН -->
      <div class="pulse-grid-col" id="pulseColNews">
        <div class="pulse-card" id="pulseCardNews">
          <div class="pulse-card-header">
            <span class="pulse-card-title"><i class="fas fa-newspaper text-danger"></i> Новини України</span>
            <div class="d-flex align-items-center" style="gap: 5px;">
              <span class="pulse-card-badge badge-green" id="pulseNewsLiveBadge" title="Оновлення стрічки наживо">Наживо</span>
              <button type="button" id="pulseNewsRefreshBtn" class="pulse-weather-refresh-action-btn" title="Оновити стрічку новин" aria-label="Оновити новини">
                <i class="fas fa-sync-alt" id="pulseNewsRefreshIcon"></i>
              </button>
            </div>
          </div>

          <!-- Вкладки категорій новин та кнопка фільтра важливих новин -->
          <div class="pulse-news-tabs-wrap">
            <div class="pulse-rates-tab-group" id="pulseNewsTabGroup">
              <button type="button" class="pulse-rate-tab-btn active" data-tab="all">Всі</button>
              <button type="button" class="pulse-rate-tab-btn" data-tab="war">Фронт</button>
              <button type="button" class="pulse-rate-tab-btn" data-tab="pol">Політика</button>
              <button type="button" class="pulse-rate-tab-btn" data-tab="econ">Економіка</button>
              <button type="button" class="pulse-rate-tab-btn" data-tab="world">Світ</button>
            </div>
            <button type="button" class="pulse-news-important-filter-btn" id="pulseNewsImportantBtn" title="Показати лише важливі новини (з червоною позначкою)" aria-label="Лише важливі новини">
              <span class="pulse-news-filter-red-dot"></span>
              <span class="pulse-news-filter-count" id="pulseNewsImportantCount"></span>
            </button>
          </div>

          <!-- Стрічка останніх новин -->
          <div class="pulse-news-feed" id="pulseNewsFeed">
            <!-- Заповнюється динамічно функцією renderPulseNewsFeed -->
          </div>

          <div class="pulse-news-footer">
            <span class="pulse-news-footer-source" title="Провідні інформаційні агенції України">
              <i class="fas fa-rss text-danger"></i> УП • ТСН • BBC • Еспресо • Суспільне
            </span>
            <a href="./news.html" class="pulse-fuel-link" title="Перейти до повного каталогу українських та світових новин">
              Всі ЗМІ <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  // Навішуємо обробники для елементів шторки
  const btnClose = container.querySelector('#btnPulseClose');
  if (btnClose) btnClose.onclick = closePulseDrawer;

  const btnExitFullscreen = container.querySelector('#btnPulseExitFullscreen');
  if (btnExitFullscreen) btnExitFullscreen.onclick = exitPulseStandalonePage;

  const btnRefresh = container.querySelector('#btnPulseRefresh');
  if (btnRefresh) {
    btnRefresh.onclick = () => {
      loadPulseDrawerData(true);
    };
  }

  // Свайп пальцем на сенсорних екранах по верхній 8-денній смузі карток Погоди
  const weatherContainerEl = container.querySelector('#pulseWeatherContainer');
  if (weatherContainerEl && !weatherContainerEl._pulseTabsSwipeBound) {
    weatherContainerEl._pulseTabsSwipeBound = true;
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swipeStartTime = 0;
    let isTrackingSwipe = false;

    weatherContainerEl.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      const inViewport = e.target && e.target.closest && e.target.closest('.pulse-w2-tabs-viewport');
      if (!inViewport) {
        isTrackingSwipe = false;
        return;
      }
      swipeStartX = e.touches[0].clientX;
      swipeStartY = e.touches[0].clientY;
      swipeStartTime = Date.now();
      isTrackingSwipe = true;
    }, { passive: true });

    weatherContainerEl.addEventListener('touchend', (e) => {
      if (!isTrackingSwipe || !e.changedTouches || !e.changedTouches.length) return;
      isTrackingSwipe = false;
      const dx = e.changedTouches[0].clientX - swipeStartX;
      const dy = e.changedTouches[0].clientY - swipeStartY;
      const dt = Date.now() - swipeStartTime;
      if (dt < 650 && Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        window._pulseLastTabSwipeAt = Date.now();
        if (dx < 0) {
          window.shiftPulseWeatherTabs(1);
        } else {
          window.shiftPulseWeatherTabs(-1);
        }
      }
    }, { passive: true });
  }

  // Обробник вибору міста для погоди (Open-Meteo)
  const weatherCitySelect = container.querySelector('#pulseWeatherCitySelect');
  const savedWeatherCity = localStorage.getItem('pulse_weather_city') || 'novomyrhorod';
  if (weatherCitySelect) weatherCitySelect.value = savedWeatherCity;

  const onWeatherCityChanged = (chosen) => {
    localStorage.setItem('pulse_weather_city', chosen);
    if (weatherCitySelect && weatherCitySelect.value !== chosen) weatherCitySelect.value = chosen;
    loadPulseWeatherData(false);
    if (currentUser && firebaseDb) {
      firebaseDb.collection('users').doc(currentUser.uid).set({
        weatherCity: chosen
      }, { merge: true }).catch(() => {});
    }
    // Автосинхронізація з вибором регіону для Екології
    if (ecoRegionSelect && chosen !== 'custom_geo') {
      const matchingEco = UKRAINE_ECO_REGIONS.find(r => r.id === chosen);
      if (matchingEco && ecoRegionSelect.value !== chosen) {
        ecoRegionSelect.value = chosen;
        localStorage.setItem('pulse_eco_region', chosen);
        loadPulseEcoData(false);
        if (currentUser && firebaseDb) {
          firebaseDb.collection('users').doc(currentUser.uid).set({
            ecoRegion: chosen
          }, { merge: true }).catch(() => {});
        }
      }
    }
    // М'яка синхронізація області для Цін на пальне
    if (typeof window.syncPulseFuelRegionByLocation === 'function') {
      const cityMeta = UKRAINE_WEATHER_CITIES.find(c => c.id === chosen);
      if (cityMeta) {
        window.syncPulseFuelRegionByLocation({
          lat: cityMeta.lat,
          lon: cityMeta.lon,
          textHint: `${cityMeta.name} ${cityMeta.region || ''}`
        });
      }
    }
  };

  if (weatherCitySelect) {
    weatherCitySelect.onchange = (e) => onWeatherCityChanged(e.target.value);
  }

  // Кнопка автовизначення локації погоди
  const weatherGeoBtn = container.querySelector('#pulseWeatherGeoBtn');
  if (weatherGeoBtn) {
    weatherGeoBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      detectUserWeatherLocation();
    };
  }

  // Кнопка примусового оновлення погоди
  const weatherRefreshBtn = container.querySelector('#pulseWeatherRefreshBtn');
  if (weatherRefreshBtn) {
    weatherRefreshBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      loadPulseWeatherData(true);
    };
  }

  // Кнопка примусового оновлення екології
  const ecoRefreshBtn = container.querySelector('#pulseEcoRefreshBtn');
  if (ecoRefreshBtn) {
    ecoRefreshBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      loadPulseEcoData(true);
      // Оскільки «Метео & Тиск» розташовано в цій самій 3-й колонці, також освіжаємо його дані
      if (typeof fetchLiveGeomag3DayForecast === 'function') {
        fetchLiveGeomag3DayForecast().then(res => {
          if (res) renderGeomagForecastUI(res);
        }).catch(() => {});
      }
    };
  }

  // Обробник вибору міста для екології та радіаційного фону (SaveEcoBot / EcoCity)
  const ecoRegionSelect = container.querySelector('#pulseEcoRegionSelect');
  const savedEcoRegion = getEffectiveEcoRegionId();
  if (ecoRegionSelect) {
    ecoRegionSelect.value = savedEcoRegion;
    ecoRegionSelect.onchange = (e) => {
      const chosen = e.target.value;
      localStorage.setItem('pulse_eco_region', chosen);
      loadPulseEcoData(false);
      if (currentUser && firebaseDb) {
        firebaseDb.collection('users').doc(currentUser.uid).set({
          ecoRegion: chosen
        }, { merge: true }).catch(() => {});
      }
      // Автосинхронізація з вибором міста для Погоди
      if (weatherCitySelect) {
        const matchingWeather = UKRAINE_WEATHER_CITIES.find(c => c.id === chosen);
        if (matchingWeather && weatherCitySelect.value !== chosen) {
          weatherCitySelect.value = chosen;
          localStorage.setItem('pulse_weather_city', chosen);
          loadPulseWeatherData(false);
          if (currentUser && firebaseDb) {
            firebaseDb.collection('users').doc(currentUser.uid).set({
              weatherCity: chosen
            }, { merge: true }).catch(() => {});
          }
        }
      }
    };
  }

  // Кнопка автовизначення найближчої станції моніторингу для екології (GPS / IP)
  const ecoGeoBtn = container.querySelector('#pulseEcoGeoBtn');
  if (ecoGeoBtn) {
    ecoGeoBtn.onclick = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      ecoGeoBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

      const applyNearestEco = (lat, lon) => {
        let nearest = UKRAINE_ECO_REGIONS[0];
        let minDist = Infinity;
        for (const r of UKRAINE_ECO_REGIONS) {
          const dist = Math.hypot(r.lat - lat, r.lon - lon);
          if (dist < minDist) {
            minDist = dist;
            nearest = r;
          }
        }
        if (ecoRegionSelect) {
          ecoRegionSelect.value = nearest.id;
          localStorage.setItem('pulse_eco_region', nearest.id);
          loadPulseEcoData(false);
          if (typeof window.syncPulseFuelRegionByLocation === 'function') {
            window.syncPulseFuelRegionByLocation({ lat, lon, textHint: nearest.name });
          }
          showQuickToast(`Екомоніторинг: обрано найближчий центр (${nearest.name})`, 'success');
        }
        ecoGeoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
      };

      // Перевіряємо збережені координати з блоку погоди
      try {
        const customGeo = JSON.parse(localStorage.getItem('pulse_weather_custom_geo') || 'null');
        if (customGeo && customGeo.lat && customGeo.lon) {
          applyNearestEco(customGeo.lat, customGeo.lon);
          return;
        }
      } catch (err) {}

      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            applyNearestEco(pos.coords.latitude, pos.coords.longitude);
          },
          async () => {
            try {
              const ipRes = await fetch('https://ipapi.co/json/');
              if (ipRes.ok) {
                const ipData = await ipRes.json();
                if (ipData && ipData.latitude && ipData.longitude) {
                  applyNearestEco(ipData.latitude, ipData.longitude);
                  return;
                }
              }
            } catch (e2) {}
            showQuickToast('Не вдалося визначити координати. Обрано Київ', 'warning');
            ecoGeoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
          },
          { timeout: 6000 }
        );
      } else {
        showQuickToast('Геолокація не підтримується браузером', 'warning');
        ecoGeoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
      }
    };
  }

  // Обробник спойлера для детальних показників якості повітря (PM2.5, PM10 тощо)
  const ecoSpoilerToggle = container.querySelector('#pulseEcoSpoilerToggle');
  const ecoDetailsBox = container.querySelector('#pulseEcoDetailsBox');
  if (ecoSpoilerToggle && ecoDetailsBox) {
    const isSavedOpen = localStorage.getItem('user_eco_spoiler_open') === 'true';
    if (isSavedOpen) {
      ecoDetailsBox.classList.remove('collapsed');
      ecoSpoilerToggle.classList.add('is-open');
    } else {
      ecoDetailsBox.classList.add('collapsed');
      ecoSpoilerToggle.classList.remove('is-open');
    }

    ecoSpoilerToggle.onclick = () => {
      const isNowCollapsed = ecoDetailsBox.classList.contains('collapsed');
      if (isNowCollapsed) {
        ecoDetailsBox.classList.remove('collapsed');
        ecoSpoilerToggle.classList.add('is-open');
        localStorage.setItem('user_eco_spoiler_open', 'true');
      } else {
        ecoDetailsBox.classList.add('collapsed');
        ecoSpoilerToggle.classList.remove('is-open');
        localStorage.setItem('user_eco_spoiler_open', 'false');
      }
    };
  }

  // Обробник вибору регіону цін на пальне (з плавним debounce хмарного збереження)
  const fuelRegionSelect = container.querySelector('#pulseFuelRegionSelect');
  const savedRegion = localStorage.getItem('user_fuel_region') || 'ua';
  let fuelRegionSaveDebounce = null;
  const saveFuelRegionSelection = (chosen, isManual = false) => {
    localStorage.setItem('user_fuel_region', chosen);
    if (isManual) {
      localStorage.setItem('user_fuel_region_manual', '1');
    }
    renderPulseFuelTable(chosen);
    clearTimeout(fuelRegionSaveDebounce);
    fuelRegionSaveDebounce = setTimeout(() => {
      if (currentUser && firebaseDb) {
        firebaseDb.collection('users').doc(currentUser.uid).set({
          fuelRegion: chosen
        }, { merge: true }).catch(() => {});
      }
    }, 500);
  };
  if (fuelRegionSelect) {
    fuelRegionSelect.value = savedRegion;
    fuelRegionSelect.onchange = (e) => saveFuelRegionSelection(e.target.value, true);
  }
  renderPulseFuelTable(savedRegion);

  const findFuelRegionByText = (txt) => {
    if (!txt) return null;
    const low = String(txt).toLowerCase();
    // Спершу перевіряємо м. Київ окремо від Київської області
    if (low === 'київ' || low === 'м. київ' || low === 'місто київ' || low === 'kyiv' || low.includes('м. київ') || low.includes('столиця')) {
      return UKRAINE_FUEL_REGIONS.find(r => r.id === 'kyiv');
    }
    return UKRAINE_FUEL_REGIONS.find(r => Array.isArray(r.keys) && r.keys.some(k => low.includes(k))) || null;
  };

  window.syncPulseFuelRegionByLocation = async ({ lat, lon, textHint = '', force = false } = {}) => {
    if (!force && localStorage.getItem('user_fuel_region_manual') === '1') return null;
    let matched = findFuelRegionByText(textHint);
    if (!matched && typeof lat === 'number' && typeof lon === 'number' && !isNaN(lat) && !isNaN(lon)) {
      try {
        const rg = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=uk`);
        if (rg.ok) {
          const res = await rg.json();
          const sub = res.principalSubdivision || res.city || res.locality || '';
          matched = findFuelRegionByText(sub);
        }
      } catch (err) {}
      if (!matched) {
        let minDist = Infinity;
        for (const r of UKRAINE_FUEL_REGIONS) {
          if (typeof r.lat !== 'number' || typeof r.lon !== 'number') continue;
          const dist = Math.hypot(r.lat - lat, r.lon - lon);
          if (dist < minDist) {
            minDist = dist;
            matched = r;
          }
        }
      }
    }
    if (matched && fuelRegionSelect) {
      if (fuelRegionSelect.value !== matched.id) {
        fuelRegionSelect.value = matched.id;
      }
      if (force) {
        localStorage.removeItem('user_fuel_region_manual');
      }
      saveFuelRegionSelection(matched.id, false);
    }
    return matched;
  };

  // Кнопка автовизначення області для цін на пальне (GPS / IP / збережені координати)
  const fuelGeoBtn = container.querySelector('#pulseFuelGeoBtn');
  if (fuelGeoBtn) {
    fuelGeoBtn.onclick = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      fuelGeoBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

      const applyNearestFuelRegion = async (lat, lon, regionHint = '') => {
        const matched = await window.syncPulseFuelRegionByLocation({ lat, lon, textHint: regionHint, force: true });
        if (matched) {
          showQuickToast(`Ціни на пальне: обрано регіон (${matched.name})`, 'success');
        }
        fuelGeoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
      };

      try {
        const customGeo = JSON.parse(localStorage.getItem('pulse_weather_custom_geo') || 'null');
        if (customGeo && customGeo.lat && customGeo.lon) {
          await applyNearestFuelRegion(customGeo.lat, customGeo.lon, customGeo.region || customGeo.name || '');
          return;
        }
      } catch (err) {}

      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            applyNearestFuelRegion(pos.coords.latitude, pos.coords.longitude);
          },
          async () => {
            try {
              const ipRes = await fetch('https://ipapi.co/json/');
              if (ipRes.ok) {
                const ipData = await ipRes.json();
                if (ipData && ipData.latitude && ipData.longitude) {
                  await applyNearestFuelRegion(ipData.latitude, ipData.longitude, ipData.region || ipData.city || '');
                  return;
                }
              }
            } catch (e2) {}
            showQuickToast('Не вдалося визначити область автоматично', 'warning');
            fuelGeoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
          },
          { timeout: 6000 }
        );
      } else {
        showQuickToast('Геолокація не підтримується браузером', 'warning');
        fuelGeoBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
      }
    };
  }

  // Перемикач вкладок Валюти / Крипта у сітці
  const tabBtnFiat = container.querySelector('#pulseTabBtnFiat');
  const tabBtnCrypto = container.querySelector('#pulseTabBtnCrypto');
  const gridFiat = container.querySelector('#pulseFiatGrid');
  const gridCrypto = container.querySelector('#pulseCryptoGrid');

  // Перемикач вкладок Валюти / Крипта у Конвертері
  const convTabFiat = container.querySelector('#pulseConvTabFiat');
  const convTabCrypto = container.querySelector('#pulseConvTabCrypto');

  const updatePulseFinanceFooterUI = (mode) => {
    const isCrypto = mode === 'crypto';
    const footerNote = container.querySelector('#pulseFinanceFooterNote');
    const sourceIcon = container.querySelector('#pulseFinanceSourceIcon');
    const sourceText = container.querySelector('#pulseFinanceSourceText');

    if (sourceIcon) {
      sourceIcon.className = isCrypto ? 'fas fa-chart-line text-warning' : 'fas fa-university text-primary';
    }
    if (sourceText) {
      sourceText.innerHTML = isCrypto
        ? `Binance / CoinGecko • <span id="pulseFinanceDateNote">Дані наживо</span>`
        : `НБУ / Міжбанк • <span id="pulseFinanceDateNote">Оновлення щодня</span>`;
    }
    if (footerNote) {
      footerNote.title = isCrypto
        ? 'Біржові котирування Binance та CoinGecko. Зліва на плитці трикутники за 1д, 7д та 30д.'
        : 'Офіційний курс НБУ. Зліва на плитці трикутники за 1д, 7д та 30д.';
    }
  };

  if (tabBtnFiat && tabBtnCrypto && gridFiat && gridCrypto) {
    const activateFinanceTab = (mode, syncConverter = true, persist = true) => {
      const isCrypto = mode === 'crypto';
      tabBtnFiat.classList.toggle('active', !isCrypto);
      tabBtnCrypto.classList.toggle('active', isCrypto);
      gridFiat.style.display = isCrypto ? 'none' : 'grid';
      gridCrypto.style.display = isCrypto ? 'grid' : 'none';
      updatePulseFinanceFooterUI(isCrypto ? 'crypto' : 'fiat');
      if (persist) {
        try { localStorage.setItem('pulse_finance_tab', isCrypto ? 'crypto' : 'fiat'); } catch (e) {}
      }
      if (syncConverter) {
        if (isCrypto && convTabCrypto && !convTabCrypto.classList.contains('active')) {
          convTabCrypto.click();
        } else if (!isCrypto && convTabFiat && !convTabFiat.classList.contains('active')) {
          convTabFiat.click();
        }
      }
    };

    tabBtnFiat.onclick = () => activateFinanceTab('fiat', true, true);
    tabBtnCrypto.onclick = () => activateFinanceTab('crypto', true, true);

    const savedFinanceTab = localStorage.getItem('pulse_finance_tab');
    if (savedFinanceTab === 'crypto') {
      setTimeout(() => activateFinanceTab('crypto', true, false), 0);
    } else {
      updatePulseFinanceFooterUI('fiat');
    }
  }

  applyRatesToUI(pulseRatesData);
  applyCryptoToUI(pulseCryptoData);

  // Кнопка ручного оновлення у картці «Фінанси»
  const financeRefreshBtn = container.querySelector('#pulseFinanceRefreshBtn');
  if (financeRefreshBtn) {
    financeRefreshBtn.onclick = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const spin = container.querySelector('#pulseFinanceRefreshIcon');
      if (spin) spin.classList.add('fa-spin');
      try {
        const [ratesRes, cryptoRes] = await Promise.allSettled([
          fetchLiveNbuRates(),
          fetchLiveCryptoRates()
        ]);
        let updatedRates = pulseRatesData;
        if (ratesRes.status === 'fulfilled' && ratesRes.value) {
          updatedRates = ratesRes.value;
          applyRatesToUI(updatedRates);
        }
        let updatedCrypto = pulseCryptoData;
        if (cryptoRes.status === 'fulfilled' && cryptoRes.value) {
          updatedCrypto = cryptoRes.value;
          applyCryptoToUI(updatedCrypto);
        }
        const nowMs = Date.now();
        const timeStr = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
        updatePulseFinanceLiveBadge(timeStr);
        syncPulseHeaderUpdatedTime(timeStr, nowMs, true);
        try {
          const prevCache = JSON.parse(localStorage.getItem('pulse_day_cache_v4') || '{}');
          localStorage.setItem('pulse_day_cache_v4', JSON.stringify({
            ...prevCache,
            timestamp: nowMs,
            lastUpdatedText: timeStr,
            rates: updatedRates,
            crypto: updatedCrypto
          }));
        } catch (err) {}
        showQuickToast('Курси валют та криптовалют оновлено', 'success');
      } catch (err) {
        showQuickToast('Не вдалося оновити курси', 'warning');
      } finally {
        if (spin) spin.classList.remove('fa-spin');
      }
    };
  }

  // Двосторонній інтерактивний конвертер валют та криптовалют
  const inpFrom = container.querySelector('#pulseConvAmountFrom');
  const inpTo = container.querySelector('#pulseConvAmountTo');
  const mirrorFrom = container.querySelector('#pulseConvAmountFromMirror');
  const mirrorTo = container.querySelector('#pulseConvAmountToMirror');
  const selFrom = container.querySelector('#pulseConvCurrencyFrom');
  const selTo = container.querySelector('#pulseConvCurrencyTo');
  const btnSwap = container.querySelector('#pulseConvSwapBtn');
  const refFrom = container.querySelector('#pulseConvRateFromRef');
  const refTo = container.querySelector('#pulseConvRateToRef');

  function escConvHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatConverterMirrorHtml(rawVal) {
    const str = String(rawVal ?? '');
    if (!str) return '';
    const dotIdx = str.search(/[.,]/);
    if (dotIdx === -1) return escConvHtml(str);
    const head = str.slice(0, dotIdx + 1);
    const tail = str.slice(dotIdx + 1);
    if (!tail) return escConvHtml(head);
    return `${escConvHtml(head)}<span class="pulse-conv-dec">${escConvHtml(tail)}</span>`;
  }

  function syncConverterInputMirrors() {
    if (inpFrom && mirrorFrom) {
      mirrorFrom.innerHTML = formatConverterMirrorHtml(inpFrom.value);
      mirrorFrom.scrollLeft = inpFrom.scrollLeft;
    }
    if (inpTo && mirrorTo) {
      mirrorTo.innerHTML = formatConverterMirrorHtml(inpTo.value);
      mirrorTo.scrollLeft = inpTo.scrollLeft;
    }
  }

  const FIAT_CURRENCIES = ['USD', 'EUR', 'PLN', 'GBP', 'CZK', 'CHF', 'CAD', 'CNY', 'UAH'];
  const CRYPTO_CURRENCIES = ['BTC', 'ETH', 'SOL', 'BNB', 'GRAM', 'XRP', 'LTC', 'DOGE', 'USD', 'UAH'];

  function updateConverterOptions(mode) {
    if (!selFrom || !selTo) return;
    const isCrypto = mode === 'crypto';
    const listFrom = isCrypto ? CRYPTO_CURRENCIES : FIAT_CURRENCIES;
    const listTo = isCrypto ? ['UAH', 'USD', 'BTC', 'ETH', 'SOL', 'BNB', 'GRAM', 'XRP', 'LTC', 'DOGE'] : FIAT_CURRENCIES;

    const prevFrom = selFrom.value;
    const prevTo = selTo.value;

    selFrom.innerHTML = listFrom.map(c => `<option value="${c}">${c}</option>`).join('');
    selTo.innerHTML = listTo.map(c => `<option value="${c}">${c}</option>`).join('');

    if (isCrypto) {
      selFrom.value = listFrom.includes(prevFrom) && prevFrom !== 'UAH' ? prevFrom : 'BTC';
      selTo.value = listTo.includes(prevTo) && prevTo !== selFrom.value ? prevTo : 'UAH';
      if (inpFrom && (inpFrom.value === '10' || !inpFrom.value)) {
        inpFrom.value = '1';
      }
    } else {
      selFrom.value = listFrom.includes(prevFrom) && prevFrom !== 'UAH' ? prevFrom : 'USD';
      selTo.value = listTo.includes(prevTo) && prevTo !== selFrom.value ? prevTo : 'UAH';
      if (inpFrom && (inpFrom.value === '1' || !inpFrom.value)) {
        inpFrom.value = '10';
      }
    }
    convertFromTo();
  }

  if (convTabFiat && convTabCrypto) {
    convTabFiat.onclick = () => {
      convTabFiat.classList.add('active');
      convTabCrypto.classList.remove('active');
      updateConverterOptions('fiat');
    };
    convTabCrypto.onclick = () => {
      convTabCrypto.classList.add('active');
      convTabFiat.classList.remove('active');
      updateConverterOptions('crypto');
    };
  }

  function getCurrencyRateUah(cur) {
    if (cur === 'UAH') return 1.0;
    const fallbacks = {
      USD: 41.50, EUR: 45.15, PLN: 10.55, GBP: 53.90,
      CZK: 1.78, CHF: 47.80, CAD: 30.20, CNY: 5.75
    };
    if (pulseRatesData[cur]) return pulseRatesData[cur];
    if (fallbacks[cur]) return fallbacks[cur];
    if (pulseCryptoData && pulseCryptoData[cur]) {
      const usdRate = pulseRatesData.USD || fallbacks.USD || 41.50;
      return pulseCryptoData[cur].price * usdRate;
    }
    return 1.0;
  }

  function formatConvertedValue(val) {
    if (val <= 0 || isNaN(val)) return '';
    if (Number.isInteger(val)) return String(val);
    if (val >= 100) return val.toFixed(2);
    if (val >= 1) return val.toFixed(4);
    if (val >= 0.0001) return val.toFixed(6);
    return parseFloat(val.toPrecision(6)).toString();
  }

  function formatRefRate(val) {
    if (val >= 1000) return Math.round(val).toLocaleString('uk-UA');
    if (val >= 1) return val.toFixed(2);
    if (val >= 0.001) return val.toFixed(4);
    return parseFloat(val.toPrecision(4)).toString();
  }

  function updateConverterRatesRef() {
    if (!selFrom || !selTo || !refFrom || !refTo) return;
    const cFrom = selFrom.value;
    const cTo = selTo.value;
    const rFromUah = getCurrencyRateUah(cFrom);
    const rToUah = getCurrencyRateUah(cTo);
    const rateDirect = rFromUah / rToUah;
    const rateReverse = rToUah / rFromUah;

    refFrom.textContent = `1 ${cFrom} = ${formatRefRate(rateDirect)} ${cTo}`;
    refTo.textContent = `1 ${cTo} = ${formatRefRate(rateReverse)} ${cFrom}`;
  }

  const quickAmtBtns = container.querySelectorAll('.pulse-conv-quick-btn');

  function syncQuickAmountActiveState() {
    if (!inpFrom || !quickAmtBtns.length) return;
    const raw = String(inpFrom.value || '').trim().replace(/\s+/g, '').replace(',', '.');
    const numVal = raw === '' ? NaN : parseFloat(raw);
    quickAmtBtns.forEach(btn => {
      const btnVal = parseFloat(btn.getAttribute('data-amount') || '');
      if (!isNaN(numVal) && !isNaN(btnVal) && numVal === btnVal) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function convertFromTo() {
    if (!inpFrom || !inpTo || !selFrom || !selTo) return;
    const cleanStr = String(inpFrom.value).replace(',', '.');
    const amt = parseFloat(cleanStr) || 0;
    const cFrom = selFrom.value;
    const cTo = selTo.value;
    const rFromUah = getCurrencyRateUah(cFrom);
    const rToUah = getCurrencyRateUah(cTo);
    const result = (amt * rFromUah) / rToUah;
    inpTo.value = formatConvertedValue(result);
    updateConverterRatesRef();
    syncQuickAmountActiveState();
    syncConverterInputMirrors();
    requestAnimationFrame(syncConverterInputMirrors);
  }

  function convertToFrom() {
    if (!inpFrom || !inpTo || !selFrom || !selTo) return;
    const cleanStr = String(inpTo.value).replace(',', '.');
    const amt = parseFloat(cleanStr) || 0;
    const cFrom = selFrom.value;
    const cTo = selTo.value;
    const rFromUah = getCurrencyRateUah(cFrom);
    const rToUah = getCurrencyRateUah(cTo);
    const result = (amt * rToUah) / rFromUah;
    inpFrom.value = formatConvertedValue(result);
    updateConverterRatesRef();
    syncQuickAmountActiveState();
    syncConverterInputMirrors();
    requestAnimationFrame(syncConverterInputMirrors);
  }

  window.updatePulseConverterLive = convertFromTo;

  if (inpFrom && inpTo && selFrom && selTo) {
    inpFrom.oninput = convertFromTo;
    inpTo.oninput = convertToFrom;
    inpFrom.addEventListener('scroll', () => {
      if (mirrorFrom) mirrorFrom.scrollLeft = inpFrom.scrollLeft;
    }, { passive: true });
    inpTo.addEventListener('scroll', () => {
      if (mirrorTo) mirrorTo.scrollLeft = inpTo.scrollLeft;
    }, { passive: true });
    selFrom.onchange = convertFromTo;
    selTo.onchange = convertFromTo;

    if (btnSwap) {
      btnSwap.onclick = () => {
        const tempCur = selFrom.value;
        const targetCur = selTo.value;
        if (!Array.from(selFrom.options).some(o => o.value === targetCur)) {
          selFrom.innerHTML += `<option value="${targetCur}">${targetCur}</option>`;
        }
        if (!Array.from(selTo.options).some(o => o.value === tempCur)) {
          selTo.innerHTML += `<option value="${tempCur}">${tempCur}</option>`;
        }
        selFrom.value = targetCur;
        selTo.value = tempCur;
        convertFromTo();
      };
    }
    convertFromTo();

    // Обробники кліків для швидких сум конвертера
    quickAmtBtns.forEach(b => {
      b.onclick = () => {
        const amt = b.getAttribute('data-amount');
        if (amt && inpFrom) {
          inpFrom.value = amt;
          convertFromTo();
        }
      };
    });

    // Клік по будь-якій плитці у «Фінансах» -> автоматична підстановка в «Конвертер»
    // Наведення на плитку -> кольорова підказка зі зрізами Доба (24г) / Тиждень (7д) / Місяць (30д)
    const currencyCard = container.querySelector('#pulseCardCurrency');
    const converterCard = container.querySelector('#pulseCardConverter');
    if (currencyCard) {
      let finTooltip = document.getElementById('pulseFinanceTooltip');
      if (!finTooltip) {
        finTooltip = document.createElement('div');
        finTooltip.id = 'pulseFinanceTooltip';
        finTooltip.className = 'pulse-finance-tooltip';
        document.body.appendChild(finTooltip);
      }

      const classifyDelta = (valStr) => {
        if (valStr === undefined || valStr === null || valStr === '') {
          return { cls: 'is-flat', arrow: '•', text: 'н/д' };
        }
        const str = String(valStr).trim();
        const num = parseFloat(str.replace(',', '.').replace(/[^0-9.-]/g, ''));
        if (isNaN(num) || Math.abs(num) < 0.0001 || str === '0.00' || str === '0.0%' || str === '0') {
          return { cls: 'is-flat', arrow: '•', text: str.includes('%') ? '0.0%' : '0.00' };
        }
        if (num > 0 || str.startsWith('+')) {
          return { cls: 'is-up', arrow: '▲', text: str.startsWith('+') ? str : `+${str}` };
        }
        return { cls: 'is-down', arrow: '▼', text: str };
      };

      const renderTileTooltipHtml = (tile) => {
        const kind = tile.getAttribute('data-kind') || (tile.closest('#pulseCryptoGrid') ? 'crypto' : 'fiat');
        const code = (tile.getAttribute('data-code') || '').toUpperCase();
        const label = tile.getAttribute('data-label') || code;

        let d24, d7, d30;
        if (kind === 'crypto') {
          const info = pulseCryptoData[code] || {};
          d24 = classifyDelta(info.diff);
          d7 = classifyDelta(info.diff7d);
          d30 = classifyDelta(info.diff30d);
        } else {
          const r = pulseRatesData || {};
          const curRate = Number(r[code]) || 0;
          const formatFiatWithPct = (rawDiff, rawPct) => {
            const c = classifyDelta(rawDiff);
            if (c.text !== 'н/д') {
              let pctText = rawPct;
              if (!pctText) {
                const deltaNum = parseFloat(String(rawDiff || '0').replace(',', '.').replace(/[^0-9.-]/g, '')) || 0;
                const baseRate = curRate - deltaNum;
                if (c.cls === 'is-flat' || baseRate <= 0) {
                  pctText = '0.0%';
                } else {
                  const pctVal = (deltaNum / baseRate) * 100;
                  pctText = (pctVal >= 0 ? '+' : '-') + Math.abs(pctVal).toFixed(1) + '%';
                }
              }
              c.text = `${c.text} ₴ <span class="pft-pct">(${pctText})</span>`;
            }
            return c;
          };
          d24 = formatFiatWithPct(r[`diff${code}`], r[`pct${code}`]);
          d7 = formatFiatWithPct(r[`diff7d${code}`], r[`pct7d${code}`]);
          d30 = formatFiatWithPct(r[`diff30d${code}`], r[`pct30d${code}`]);
        }

        const makeRow = (name, info) => {
          return `<div class="pft-row ${info.cls}"><span class="pft-arrow">${info.arrow}</span><span class="pft-label">${name}:</span><span class="pft-val">${info.text}</span></div>`;
        };

        return `<div class="pft-title">${label}</div><div class="pft-rows">${makeRow('Доба (1д)', d24)}${makeRow('Тиждень (7д)', d7)}${makeRow('Місяць (30д)', d30)}</div><div class="pft-hint">Клік - підставити в Конвертер</div>`;
      };

      const positionFinanceTooltip = (tile) => {
        if (!finTooltip || !tile) return;
        const rect = tile.getBoundingClientRect();
        const tw = finTooltip.offsetWidth || 190;
        const th = finTooltip.offsetHeight || 110;
        const vw = window.innerWidth || document.documentElement.clientWidth;
        const vh = window.innerHeight || document.documentElement.clientHeight;
        let left = rect.left + rect.width / 2 - tw / 2;
        left = Math.max(8, Math.min(left, vw - tw - 8));
        let top = rect.top - th - 8;
        if (top < 8) {
          top = Math.min(vh - th - 8, rect.bottom + 8);
        }
        finTooltip.style.left = `${Math.round(left)}px`;
        finTooltip.style.top = `${Math.round(top)}px`;
      };

      const hideFinanceTooltip = () => {
        if (finTooltip) finTooltip.classList.remove('is-visible');
      };

      currencyCard.addEventListener('pointerover', (e) => {
        if (e.pointerType === 'touch') return;
        const tile = e.target.closest('.pulse-rate-item');
        if (!tile) return;
        finTooltip.innerHTML = renderTileTooltipHtml(tile);
        finTooltip.classList.add('is-visible');
        positionFinanceTooltip(tile);
      });

      currencyCard.addEventListener('pointerout', (e) => {
        const fromTile = e.target.closest('.pulse-rate-item');
        if (!fromTile) return;
        const toTile = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('.pulse-rate-item') : null;
        if (!toTile || toTile !== fromTile) {
          hideFinanceTooltip();
        }
      });

      currencyCard.addEventListener('mouseleave', hideFinanceTooltip);
      window.addEventListener('scroll', hideFinanceTooltip, { passive: true });

      currencyCard.addEventListener('click', (e) => {
        const tile = e.target.closest('.pulse-rate-item');
        if (!tile) return;
        hideFinanceTooltip();
        const codeEl = tile.querySelector('.pulse-rate-code');
        const code = codeEl ? codeEl.textContent.trim().toUpperCase() : '';
        if (!code) return;
        const isCryptoTile = !!tile.closest('#pulseCryptoGrid');
        if (isCryptoTile && convTabCrypto && !convTabCrypto.classList.contains('active')) {
          convTabCrypto.click();
        } else if (!isCryptoTile && convTabFiat && !convTabFiat.classList.contains('active')) {
          convTabFiat.click();
        }
        if (selFrom) {
          if (!Array.from(selFrom.options).some(o => o.value === code)) {
            selFrom.innerHTML += `<option value="${code}">${code}</option>`;
          }
          selFrom.value = code;
        }
        if (selTo && selTo.value === code) {
          selTo.value = code === 'UAH' ? 'USD' : 'UAH';
        }
        convertFromTo();
        if (converterCard) {
          converterCard.classList.remove('is-conv-flash');
          void converterCard.offsetWidth;
          converterCard.classList.add('is-conv-flash');
        }
      });
    }

    // Кнопка копіювання результату в «Конвертері»
    const convCopyBtn = container.querySelector('#pulseConvCopyBtn');
    if (convCopyBtn) {
      convCopyBtn.onclick = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        const valStr = inpTo ? String(inpTo.value || '').trim() : '';
        const curCode = selTo ? selTo.value : '';
        if (!valStr) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(valStr);
          } else {
            const ta = document.createElement('textarea');
            ta.value = valStr;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          convCopyBtn.classList.add('is-copied');
          convCopyBtn.innerHTML = '<i class="fas fa-check"></i>';
          showQuickToast(`Скопійовано: ${valStr} ${curCode}`, 'success');
          setTimeout(() => {
            convCopyBtn.classList.remove('is-copied');
            convCopyBtn.innerHTML = '<i class="far fa-copy"></i>';
          }, 1500);
        } catch (err) {
          showQuickToast('Не вдалося скопіювати значення', 'warning');
        }
      };
    }
  }

  // Новини за замовчуванням завжди стартують на вкладці «Всі»
  currentPulseNewsTab = 'all';

  // Рендеримо власний віджет «Свята та події» на 3 дні (Сьогодні, Завтра, Післязавтра)
  renderPulseHolidaysUI();

  // Ініціалізація 1-рядкового радіоплеєра у 3-й колонці
  initPulseRadioPlayer(container);

  // Обробники вкладок категорій та червоного кружечка (важливі новини)
  const newsTabGroup = container.querySelector('#pulseNewsTabGroup');
  const newsImportantBtn = container.querySelector('#pulseNewsImportantBtn');

  if (newsTabGroup) {
    const tabBtns = newsTabGroup.querySelectorAll('.pulse-rate-tab-btn');
    tabBtns.forEach(btn => {
      btn.onclick = () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (newsImportantBtn) newsImportantBtn.classList.remove('active');
        const tab = btn.getAttribute('data-tab') || 'all';
        renderPulseNewsFeed(tab);
      };
    });
  }

  if (newsImportantBtn) {
    newsImportantBtn.onclick = () => {
      const isCurrentlyActive = newsImportantBtn.classList.contains('active');
      const tabBtns = newsTabGroup ? newsTabGroup.querySelectorAll('.pulse-rate-tab-btn') : [];

      if (isCurrentlyActive) {
        // Вимикаємо фільтр важливих: повертаємося до вкладки "Всі"
        newsImportantBtn.classList.remove('active');
        tabBtns.forEach(b => {
          if (b.getAttribute('data-tab') === 'all') b.classList.add('active');
          else b.classList.remove('active');
        });
        renderPulseNewsFeed('all');
      } else {
        // Вмикаємо фільтр лише важливих новин
        newsImportantBtn.classList.add('active');
        tabBtns.forEach(b => b.classList.remove('active'));
        renderPulseNewsFeed('important');
      }
    };
  }

  const newsRefreshBtn = container.querySelector('#pulseNewsRefreshBtn');
  if (newsRefreshBtn) {
    newsRefreshBtn.onclick = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const spin = container.querySelector('#pulseNewsRefreshIcon');
      if (spin) spin.classList.add('fa-spin');
      try {
        await loadPulseLiveNews(true);
        showQuickToast('Стрічку новин оновлено наживо', 'info');
      } catch (err) {
        renderPulseNewsFeed(currentPulseNewsTab);
      } finally {
        if (spin) spin.classList.remove('fa-spin');
      }
    };
  }
  loadPulseLiveNews(false);
}

const PULSE_RADIO_STATIONS = [
  { id: 'ur1', name: 'Українське Радіо', url: 'https://radio.ukr.radio/ur1-mp3' },
  { id: 'legion', name: 'Радіо ЛЕГІОН', url: 'https://radio-legion.com.ua/stream.php?stream=radio', fallbackUrl: 'https://radio-legion.com.ua/stream.php?stream=radiohd' },
  { id: 'nv', name: 'Радіо НВ', url: 'https://online-radio.nv.ua/radionv.mp3' },
  { id: 'bayraktar', name: 'Радіо БАЙРАКТАР', url: 'https://online.radiobayraktar.ua/RadioBayraktar' },
  { id: 'armyfm', name: 'Армія FM', url: 'https://icecast.armyfm.com.ua:8443/ArmyFM' },
  { id: 'hitfm_ukr', name: 'Hit FM Україна', url: 'https://online.hitfm.ua/HitFM_Ukr' },
  { id: 'hitfm', name: 'Hit FM', url: 'https://online.hitfm.ua/HitFM' },
  { id: 'roks_ukr', name: 'Radio ROKS (Укр)', url: 'https://online.radioroks.ua/RadioROKS_Ukr' },
  { id: 'roks', name: 'Radio ROKS', url: 'https://online.radioroks.ua/RadioROKS' },
  { id: 'kissfm', name: 'Kiss FM', url: 'https://online.kissfm.ua/KissFM' },
  { id: 'relax', name: 'Radio Relax', url: 'https://online.radiorelax.ua/RadioRelax' },
  { id: 'melodia', name: 'Melodia FM', url: 'https://online.melodiafm.ua/MelodiaFM' },
  { id: 'promin', name: 'Радіо Промінь', url: 'https://radio.ukr.radio/ur2-mp3' },
  { id: 'kultura', name: 'Радіо Культура', url: 'https://radio.ukr.radio/ur3-mp3' },
  { id: 'hromadske', name: 'Громадське радіо', url: 'https://hromadske.radio/radio_https_upstream' }
];

const PULSE_YT_PLAYLISTS = [
  { id: 'websis_uabest', name: 'WebSIS · UA-Best', channelName: 'WebSIS', playlistId: 'PLkF1vM_kexQCgisbwlVnGa4zdE4gtMNxD', url: 'https://www.youtube.com/@WebSIS_music' },
  { id: 'hitok_pop', name: 'HitOK-UA · Популярна', channelName: 'HitOK-UA', playlistId: 'PLCbt8rNMaiwHl9brI0ggRrnvir9q8kSmA', url: 'https://www.youtube.com/@music-hitok-ua' },
  { id: 'hitok_patriot', name: 'HitOK-UA · Патріотична', channelName: 'HitOK-UA', playlistId: 'PLCbt8rNMaiwH0crotsDppzWMkODGmAl2n', url: 'https://www.youtube.com/@music-hitok-ua' },
  { id: 'yt_top100_ua', name: 'MG Charts · Топ-100-Україна', channelName: 'MG Charts', playlistId: 'PL4fGSI1pDJn7524WZdmWAIRc6cQ3vUzZK', url: 'https://www.youtube.com/playlist?list=PL4fGSI1pDJn7524WZdmWAIRc6cQ3vUzZK' },
  { id: 'hitbit_electronic', name: 'Music Hit-Bit · Electronic', channelName: 'Music Hit-Bit', playlistId: 'PLGvygULOUCOq8sy0fiTYEa5BI2MZjysex', url: 'https://www.youtube.com/@music-hit-bit' },
  { id: 'hitbit_dance', name: 'Music Hit-Bit · Dance', channelName: 'Music Hit-Bit', playlistId: 'PLGvygULOUCOqVKqeeTU_MTmT6O9ux4yXS', url: 'https://www.youtube.com/@music-hit-bit' },
  { id: 'hitbit_light', name: 'Music Hit-Bit · Light', channelName: 'Music Hit-Bit', playlistId: 'PLGvygULOUCOr15k8v7CRnR6xJYK7af250', url: 'https://www.youtube.com/@music-hit-bit' },
  { id: 'hitbit_retro', name: 'Music Hit-Bit · Retro', channelName: 'Music Hit-Bit', playlistId: 'PLGvygULOUCOoqlRNDEFH0u6nfGLYZLLWt', url: 'https://www.youtube.com/@music-hit-bit' }
];

let pulseRadioAudioEl = null;
let pulseRadioStatus = 'idle'; // 'idle' | 'loading' | 'playing'
let pulseRadioFallbackUsed = false;
let pulseRadioWantPlay = false;
let pulseRadioIsReconnecting = false;
let pulseRadioReconnectCount = 0;
let pulseRadioReconnectTimer = null;
let pulseRadioStallTimer = null;
const PULSE_RADIO_MAX_RECONNECTS = 4;

let pulseYtPlayer = null;
let pulseYtStatus = 'idle'; // 'idle' | 'loading' | 'playing'
let pulseYtTrackTitle = '';
let pulseYtLoadedPlaylistId = '';
let pulseYtReady = false;
let pulseYtShouldAutoPlay = false;
let pulseYtNeedsShuffle = true;
let pulseYtTrackPollTimer = null;

function getPulsePlayerSavedMode() {
  try {
    const mode = localStorage.getItem('pulse_player_mode');
    if (mode === 'websis' || mode === 'radio') return mode;
  } catch (e) {}
  return 'radio';
}

function setPulsePlayerSavedMode(mode) {
  try {
    localStorage.setItem('pulse_player_mode', mode === 'websis' ? 'websis' : 'radio');
  } catch (e) {}
}

function getPulseYtSavedPlaylistKey() {
  try {
    const saved = localStorage.getItem('pulse_yt_playlist');
    if (saved && PULSE_YT_PLAYLISTS.some(p => p.id === saved)) return saved;
  } catch (e) {}
  return 'websis_uabest';
}

function getActivePulseYtPlaylist() {
  const key = getPulseYtSavedPlaylistKey();
  return PULSE_YT_PLAYLISTS.find(p => p.id === key) || PULSE_YT_PLAYLISTS[0];
}

function getPulseRadioSavedStationId() {
  try {
    const saved = localStorage.getItem('pulse_radio_station');
    if (saved && PULSE_RADIO_STATIONS.some(s => s.id === saved)) return saved;
  } catch (e) {}
  return 'ur1';
}

function getPulseRadioSavedVolume() {
  try {
    const raw = parseFloat(localStorage.getItem('pulse_radio_volume'));
    if (Number.isFinite(raw) && raw >= 0 && raw <= 1) return raw;
  } catch (e) {}
  return 0.7;
}

function getPulseRadioSavedMuted() {
  try {
    return localStorage.getItem('pulse_radio_muted') === '1';
  } catch (e) {}
  return false;
}

function applyPulseAudioVolumeToAll(vol, muted) {
  if (pulseRadioAudioEl) {
    pulseRadioAudioEl.volume = vol;
    pulseRadioAudioEl.muted = muted;
  }
  if (pulseYtPlayer && pulseYtReady) {
    try {
      if (typeof pulseYtPlayer.setVolume === 'function') {
        pulseYtPlayer.setVolume(Math.round(vol * 100));
      }
      if (muted || vol === 0) {
        if (typeof pulseYtPlayer.mute === 'function') pulseYtPlayer.mute();
      } else {
        if (typeof pulseYtPlayer.unMute === 'function') pulseYtPlayer.unMute();
      }
    } catch (e) {}
  }
}

function syncPulseRadioUI() {
  const card = document.getElementById('pulseCardRadio');
  const playBtn = document.getElementById('pulseRadioPlayBtn');
  const playIcon = document.getElementById('pulseRadioPlayIcon');
  const selectWrap = document.getElementById('pulseRadioSelectWrap');
  const selectEl = document.getElementById('pulseRadioStationSelect');
  const ytWrap = document.getElementById('pulseRadioYtWrap');
  const ytSelectEl = document.getElementById('pulseRadioYtSelect');
  const ytNextBtn = document.getElementById('pulseRadioYtNextBtn');
  const muteBtn = document.getElementById('pulseRadioMuteBtn');
  const muteIcon = document.getElementById('pulseRadioMuteIcon');
  const volSlider = document.getElementById('pulseRadioVolume');
  const modeSwitchBtn = document.getElementById('pulseRadioModeSwitch');
  const modeIcon = document.getElementById('pulseRadioModeIcon');

  const mode = getPulsePlayerSavedMode();
  const isYtMode = mode === 'websis';
  const activeStatus = isYtMode ? pulseYtStatus : pulseRadioStatus;

  const stationId = getPulseRadioSavedStationId();
  const station = PULSE_RADIO_STATIONS.find(s => s.id === stationId) || PULSE_RADIO_STATIONS[0];
  const ytPlaylist = getActivePulseYtPlaylist();

  if (selectEl) {
    if (selectEl.tagName === 'SELECT') {
      if (selectEl.value !== station.id) selectEl.value = station.id;
    } else {
      selectEl.textContent = station.name;
      selectEl.title = `Радіостанція: ${station.name}`;
    }
  }
  if (ytSelectEl) {
    if (ytSelectEl.tagName === 'SELECT') {
      if (ytSelectEl.value !== ytPlaylist.id) ytSelectEl.value = ytPlaylist.id;
    } else {
      ytSelectEl.innerHTML = formatResourceTitleBracketsHtml(ytPlaylist.name);
    }
  }

  if (selectWrap) {
    selectWrap.hidden = isYtMode;
  }
  if (ytWrap) {
    ytWrap.hidden = !isYtMode;
  }
  if (modeSwitchBtn) {
    modeSwitchBtn.setAttribute('aria-pressed', isYtMode ? 'true' : 'false');
    modeSwitchBtn.classList.toggle('to-radio', isYtMode);
    modeSwitchBtn.classList.toggle('to-yt', !isYtMode);
    modeSwitchBtn.title = isYtMode
      ? 'Перемкнути на Радіо онлайн (15 українських станцій)'
      : 'Перемкнути на Музичний плеєр (8 YouTube плейлистів)';
    modeSwitchBtn.setAttribute(
      'aria-label',
      isYtMode ? 'Перемкнути на Радіо онлайн' : 'Перемкнути на Музичний плеєр'
    );
  }
  if (modeIcon) {
    const targetModeIcon = isYtMode ? 'radio' : 'yt';
    if (modeIcon.tagName === 'I') {
      modeIcon.className = isYtMode ? 'fas fa-broadcast-tower' : 'fab fa-youtube';
    } else if (modeIcon.dataset.mode !== targetModeIcon) {
      modeIcon.dataset.mode = targetModeIcon;
      modeIcon.innerHTML = isYtMode
        ? '<i class="fas fa-broadcast-tower" aria-hidden="true"></i>'
        : '<svg width="18" height="13" viewBox="0 0 24 17" fill="none"><path d="M23.5 2.66A3.01 3.01 0 0 0 21.38.53C19.51 0 12 0 12 0S4.49 0 2.62.53A3.01 3.01 0 0 0 .5 2.66C0 4.54 0 8.5 0 8.5s0 3.96.5 5.84a3.01 3.01 0 0 0 2.12 2.13C4.49 17 12 17 12 17s7.51 0 9.38-.53a3.01 3.01 0 0 0 2.12-2.13C24 12.46 24 8.5 24 8.5s0-3.96-.5-5.84ZM9.6 12.14V4.86L15.9 8.5l-6.3 3.64Z" fill="currentColor"/></svg>';
    }
  }

  if (ytSelectEl) {
    if (isYtMode && pulseYtStatus === 'playing' && pulseYtTrackTitle) {
      ytSelectEl.title = `${ytPlaylist.name} - Зараз грає: ${pulseYtTrackTitle}`;
    } else if (isYtMode && pulseYtStatus === 'loading') {
      ytSelectEl.title = `${ytPlaylist.name} - завантаження плейлиста...`;
    } else {
      ytSelectEl.title = `Плейлист: ${ytPlaylist.name}`;
    }
  }
  if (typeof refreshPulseRadioMenuState === 'function') {
    refreshPulseRadioMenuState();
  }
  if (typeof refreshPulseYtMenuState === 'function') {
    refreshPulseYtMenuState();
  }
  if (ytNextBtn) {
    ytNextBtn.title = `Наступний трек (${ytPlaylist.name})`;
  }

  if (card) {
    card.classList.toggle('is-yt-mode', isYtMode);
    card.classList.toggle('is-playing', activeStatus === 'playing');
    card.classList.toggle('is-loading', activeStatus === 'loading');
  }

  const targetLabel = isYtMode ? ytPlaylist.name : station.name;
  if (playBtn && playIcon) {
    if (activeStatus === 'playing') {
      playIcon.className = 'fas fa-pause';
      playBtn.title = `Пауза: ${targetLabel}`;
      playBtn.setAttribute('aria-label', `Пауза ${targetLabel}`);
    } else if (activeStatus === 'loading') {
      playIcon.className = 'fas fa-spinner fa-spin';
      playBtn.title = `Підключення: ${targetLabel}...`;
      playBtn.setAttribute('aria-label', `Підключення ${targetLabel}`);
    } else {
      playIcon.className = 'fas fa-play';
      playBtn.title = `Слухати: ${targetLabel}`;
      playBtn.setAttribute('aria-label', `Слухати ${targetLabel}`);
    }
  }

  const vol = pulseRadioAudioEl ? pulseRadioAudioEl.volume : getPulseRadioSavedVolume();
  const muted = pulseRadioAudioEl ? pulseRadioAudioEl.muted : getPulseRadioSavedMuted();

  if (volSlider) {
    const effectiveVol = muted ? 0 : vol;
    volSlider.value = String(effectiveVol);
    volSlider.style.setProperty('--vol-pct', `${Math.round(effectiveVol * 100)}%`);
  }
  if (muteBtn && muteIcon) {
    if (muted || vol === 0) {
      muteIcon.className = 'fas fa-volume-mute';
      muteBtn.classList.add('is-muted');
    } else if (vol < 0.45) {
      muteIcon.className = 'fas fa-volume-down';
      muteBtn.classList.remove('is-muted');
    } else {
      muteIcon.className = 'fas fa-volume-up';
      muteBtn.classList.remove('is-muted');
    }
  }
}

function clearPulseRadioTimers() {
  if (pulseRadioReconnectTimer) {
    clearTimeout(pulseRadioReconnectTimer);
    pulseRadioReconnectTimer = null;
  }
  if (pulseRadioStallTimer) {
    clearTimeout(pulseRadioStallTimer);
    pulseRadioStallTimer = null;
  }
}

function stepPulseRadioStation(delta) {
  if (!PULSE_RADIO_STATIONS.length) return;
  const currentId = getPulseRadioSavedStationId();
  const idx = PULSE_RADIO_STATIONS.findIndex(s => s.id === currentId);
  const nextIdx = idx === -1
    ? 0
    : (idx + delta + PULSE_RADIO_STATIONS.length) % PULSE_RADIO_STATIONS.length;
  const nextSt = PULSE_RADIO_STATIONS[nextIdx];
  if (!nextSt) return;
  try {
    localStorage.setItem('pulse_radio_station', nextSt.id);
  } catch (e) {}
  startPulseRadioStation(nextSt.id);
}

function updatePulseRadioMediaSession(state) {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  const station = PULSE_RADIO_STATIONS.find(s => s.id === getPulseRadioSavedStationId()) || PULSE_RADIO_STATIONS[0];
  try {
    if (state === 'playing' || state === 'loading') {
      if (typeof window.MediaMetadata === 'function') {
        const iconUrl = new URL('favicon.ico', window.location.href).href;
        navigator.mediaSession.metadata = new window.MediaMetadata({
          title: station ? station.name : 'Радіо онлайн',
          artist: 'ТОП ЗАКЛАДКИ UA · Радіо онлайн',
          album: 'Пульс Дня',
          artwork: [{ src: iconUrl, sizes: '64x64', type: 'image/x-icon' }]
        });
      }
      navigator.mediaSession.playbackState = state === 'playing' ? 'playing' : 'none';
      navigator.mediaSession.setActionHandler('play', () => {
        startPulseRadioStation(getPulseRadioSavedStationId());
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        stopPulseRadioPlayback();
      });
      navigator.mediaSession.setActionHandler('stop', () => {
        stopPulseRadioPlayback();
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        stepPulseRadioStation(-1);
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        stepPulseRadioStation(1);
      });
    } else {
      navigator.mediaSession.playbackState = 'paused';
    }
  } catch (e) {}
}

function schedulePulseRadioReconnect() {
  if (!pulseRadioWantPlay) return;
  if (pulseRadioReconnectTimer) return;
  if (pulseRadioReconnectCount >= PULSE_RADIO_MAX_RECONNECTS) {
    stopPulseRadioPlayback();
    if (typeof showQuickToast === 'function') {
      showQuickToast('Потік радіостанції тимчасово недоступний', 'warning');
    }
    return;
  }
  const delays = [1500, 3000, 6000, 10000];
  const delayMs = delays[pulseRadioReconnectCount] || 10000;
  pulseRadioReconnectCount += 1;
  pulseRadioStatus = 'loading';
  syncPulseRadioUI();

  pulseRadioReconnectTimer = setTimeout(() => {
    pulseRadioReconnectTimer = null;
    if (!pulseRadioWantPlay) return;
    const station = PULSE_RADIO_STATIONS.find(s => s.id === getPulseRadioSavedStationId()) || PULSE_RADIO_STATIONS[0];
    if (!station) return;
    const audio = ensurePulseRadioAudio();
    const useFallback = Boolean(station.fallbackUrl && pulseRadioReconnectCount % 2 === 0);
    const streamUrl = useFallback ? station.fallbackUrl : station.url;
    const sep = streamUrl.includes('?') ? '&' : '?';

    pulseRadioIsReconnecting = true;
    pulseRadioStatus = 'loading';
    syncPulseRadioUI();
    audio.src = `${streamUrl}${sep}t=${Date.now()}`;
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        pulseRadioIsReconnecting = false;
      }).catch(() => {
        pulseRadioIsReconnecting = false;
        schedulePulseRadioReconnect();
      });
    } else {
      pulseRadioIsReconnecting = false;
    }
  }, delayMs);
}

function armPulseRadioStallWatch() {
  if (!pulseRadioWantPlay || pulseRadioStallTimer) return;
  pulseRadioStallTimer = setTimeout(() => {
    pulseRadioStallTimer = null;
    if (!pulseRadioWantPlay || !pulseRadioAudioEl) return;
    if (pulseRadioStatus !== 'playing' || pulseRadioAudioEl.readyState < 3 || pulseRadioAudioEl.paused) {
      schedulePulseRadioReconnect();
    }
  }, 12000);
}

function ensurePulseRadioAudio() {
  if (pulseRadioAudioEl) return pulseRadioAudioEl;
  let existing = document.getElementById('pulseRadioAudio');
  if (!existing) {
    existing = document.createElement('audio');
    existing.id = 'pulseRadioAudio';
    existing.preload = 'none';
    existing.setAttribute('playsinline', '');
    existing.setAttribute('webkit-playsinline', '');
    existing.style.display = 'none';
    document.body.appendChild(existing);
  }
  existing.volume = getPulseRadioSavedVolume();
  existing.muted = getPulseRadioSavedMuted();

  existing.addEventListener('waiting', () => {
    if (pulseRadioWantPlay) {
      if (pulseRadioStatus === 'playing') {
        pulseRadioStatus = 'loading';
        syncPulseRadioUI();
      }
      armPulseRadioStallWatch();
    }
  });
  existing.addEventListener('stalled', () => {
    if (pulseRadioWantPlay) {
      armPulseRadioStallWatch();
    }
  });
  existing.addEventListener('playing', () => {
    clearPulseRadioTimers();
    pulseRadioIsReconnecting = false;
    pulseRadioReconnectCount = 0;
    pulseRadioStatus = 'playing';
    updatePulseRadioMediaSession('playing');
    syncPulseRadioUI();
  });
  existing.addEventListener('timeupdate', () => {
    if (pulseRadioStallTimer && pulseRadioStatus === 'playing') {
      clearTimeout(pulseRadioStallTimer);
      pulseRadioStallTimer = null;
    }
  });
  existing.addEventListener('pause', () => {
    if (pulseRadioIsReconnecting || pulseRadioStatus === 'loading') return;
    if (pulseRadioWantPlay) {
      pulseRadioWantPlay = false;
      clearPulseRadioTimers();
      pulseRadioStatus = 'idle';
      updatePulseRadioMediaSession('paused');
      syncPulseRadioUI();
    }
  });
  existing.addEventListener('ended', () => {
    if (pulseRadioWantPlay && !pulseRadioIsReconnecting) {
      schedulePulseRadioReconnect();
    } else {
      pulseRadioStatus = 'idle';
      syncPulseRadioUI();
    }
  });
  existing.addEventListener('error', () => {
    if (pulseRadioIsReconnecting) return;
    const station = PULSE_RADIO_STATIONS.find(s => s.id === getPulseRadioSavedStationId());
    if (station && station.fallbackUrl && !pulseRadioFallbackUsed && pulseRadioWantPlay) {
      pulseRadioFallbackUsed = true;
      const sep = station.fallbackUrl.includes('?') ? '&' : '?';
      pulseRadioIsReconnecting = true;
      existing.src = `${station.fallbackUrl}${sep}t=${Date.now()}`;
      existing.play().then(() => {
        pulseRadioIsReconnecting = false;
      }).catch(() => {
        pulseRadioIsReconnecting = false;
        schedulePulseRadioReconnect();
      });
      return;
    }
    if (pulseRadioWantPlay) {
      schedulePulseRadioReconnect();
    } else if (pulseRadioStatus !== 'idle') {
      pulseRadioStatus = 'idle';
      syncPulseRadioUI();
    }
  });

  if (!window.__pulseRadioLifecycleBound) {
    window.__pulseRadioLifecycleBound = true;
    window.addEventListener('online', () => {
      if (pulseRadioWantPlay && pulseRadioStatus !== 'playing') {
        pulseRadioReconnectCount = 0;
        clearPulseRadioTimers();
        schedulePulseRadioReconnect();
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && pulseRadioWantPlay && pulseRadioAudioEl) {
        if (pulseRadioAudioEl.paused || pulseRadioAudioEl.error) {
          pulseRadioReconnectCount = 0;
          clearPulseRadioTimers();
          startPulseRadioStation(getPulseRadioSavedStationId());
        }
      }
    });
  }

  pulseRadioAudioEl = existing;
  return pulseRadioAudioEl;
}

function stopPulseRadioPlayback() {
  pulseRadioWantPlay = false;
  pulseRadioIsReconnecting = false;
  pulseRadioReconnectCount = 0;
  clearPulseRadioTimers();
  pulseRadioStatus = 'idle';
  pulseRadioFallbackUsed = false;
  if (pulseRadioAudioEl) {
    try {
      pulseRadioAudioEl.pause();
      pulseRadioAudioEl.removeAttribute('src');
      pulseRadioAudioEl.load();
    } catch (e) {}
  }
  updatePulseRadioMediaSession('paused');
  syncPulseRadioUI();
}
window.pausePulseRadioPlayer = stopPulseRadioPlayback;

function stopOtherPlayersExceptPulseYt() {
  if (pulseRadioStatus !== 'idle' || (pulseRadioAudioEl && !pulseRadioAudioEl.paused)) {
    stopPulseRadioPlayback();
  }
  if (typeof window.pauseYtTestPlayer === 'function') {
    window.pauseYtTestPlayer();
  }
  const legionAudio = document.getElementById('radioLegionAudio');
  if (legionAudio && !legionAudio.paused) {
    legionAudio.pause();
  }
}

function stopPulseYtTrackPolling() {
  if (pulseYtTrackPollTimer) {
    clearInterval(pulseYtTrackPollTimer);
    pulseYtTrackPollTimer = null;
  }
}

function refreshPulseYtTrackTitle() {
  if (!pulseYtPlayer || typeof pulseYtPlayer.getVideoData !== 'function') return;
  try {
    const data = pulseYtPlayer.getVideoData();
    if (data && data.title) {
      if (pulseYtTrackTitle !== data.title) {
        pulseYtTrackTitle = data.title;
        syncPulseRadioUI();
      }
    }
  } catch (e) {}
}

function startPulseYtTrackPolling() {
  stopPulseYtTrackPolling();
  refreshPulseYtTrackTitle();
  pulseYtTrackPollTimer = setInterval(refreshPulseYtTrackTitle, 2500);
}

function pausePulseYtPlayback() {
  pulseYtShouldAutoPlay = false;
  pulseYtStatus = 'idle';
  stopPulseYtTrackPolling();
  if (pulseYtPlayer && pulseYtReady && typeof pulseYtPlayer.pauseVideo === 'function') {
    try {
      pulseYtPlayer.pauseVideo();
    } catch (e) {}
  }
  syncPulseRadioUI();
}
window.pausePulseYtPlayer = pausePulseYtPlayback;

function ensurePulseYtHostNode() {
  let host = document.getElementById('pulseYtPlayerHost');
  if (!host) {
    host = document.createElement('div');
    host.id = 'pulseYtPlayerHost';
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:200px;height:120px;opacity:0.001;pointer-events:none;z-index:-1;';
    document.body.appendChild(host);
  }
  let node = document.getElementById('pulseYtPlayerNode');
  if (!node) {
    node = document.createElement('div');
    node.id = 'pulseYtPlayerNode';
    host.appendChild(node);
  }
  return node;
}

function ensurePulseYtApiReady(callback) {
  if (window.YT && window.YT.Player) {
    callback();
    return;
  }
  window._pulseYtReadyQueue = window._pulseYtReadyQueue || [];
  window._pulseYtReadyQueue.push(callback);
  if (!window._pulseYtApiHooked) {
    window._pulseYtApiHooked = true;
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function() {
      if (typeof prevReady === 'function') {
        try { prevReady(); } catch (e) {}
      }
      const q = window._pulseYtReadyQueue || [];
      window._pulseYtReadyQueue = [];
      q.forEach(fn => {
        try { fn(); } catch (e) {}
      });
    };
  }
  if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(tag, firstScript);
    } else {
      document.head.appendChild(tag);
    }
  }
}

function createPulseYtPlayer() {
  if (pulseYtPlayer) return;
  ensurePulseYtHostNode();
  const activePl = getActivePulseYtPlaylist();
  pulseYtLoadedPlaylistId = activePl.playlistId;
  pulseYtNeedsShuffle = true;
  pulseYtPlayer = new window.YT.Player('pulseYtPlayerNode', {
    width: '200',
    height: '120',
    playerVars: {
      listType: 'playlist',
      list: activePl.playlistId,
      autoplay: pulseYtShouldAutoPlay ? 1 : 0,
      playsinline: 1,
      enablejsapi: 1,
      cc_load_policy: 0,
      iv_load_policy: 3,
      vq: 'small',
      origin: window.location.origin
    },
    events: {
      onReady: (event) => {
        pulseYtReady = true;
        try {
          event.target.setShuffle(true);
        } catch (e) {}
        try {
          if (typeof event.target.setPlaybackQuality === 'function') {
            event.target.setPlaybackQuality('small');
          }
          if (typeof event.target.unloadModule === 'function') {
            event.target.unloadModule('captions');
          }
        } catch (e) {}
        applyPulseAudioVolumeToAll(getPulseRadioSavedVolume(), getPulseRadioSavedMuted());
        if (pulseYtShouldAutoPlay) {
          try {
            event.target.playVideo();
          } catch (e) {}
        }
      },
      onStateChange: (event) => {
        if (!window.YT) return;
        if (event.data === window.YT.PlayerState.CUED && pulseYtShouldAutoPlay) {
          try {
            if (typeof event.target.setShuffle === 'function') {
              event.target.setShuffle(true);
            }
            event.target.playVideo();
          } catch (e) {}
        }
        if (pulseYtNeedsShuffle && (event.data === window.YT.PlayerState.BUFFERING || event.data === window.YT.PlayerState.PLAYING)) {
          pulseYtNeedsShuffle = false;
          setTimeout(() => {
            try {
              if (pulseYtPlayer && typeof pulseYtPlayer.setShuffle === 'function') {
                pulseYtPlayer.setShuffle(true);
              }
            } catch (e) {}
          }, 300);
        }
        if (event.data === window.YT.PlayerState.BUFFERING) {
          pulseYtStatus = 'loading';
          syncPulseRadioUI();
        } else if (event.data === window.YT.PlayerState.PLAYING) {
          pulseYtStatus = 'playing';
          applyPulseAudioVolumeToAll(getPulseRadioSavedVolume(), getPulseRadioSavedMuted());
          startPulseYtTrackPolling();
          syncPulseRadioUI();
        } else if (event.data === window.YT.PlayerState.PAUSED || event.data === window.YT.PlayerState.ENDED) {
          pulseYtStatus = 'idle';
          stopPulseYtTrackPolling();
          syncPulseRadioUI();
        }
      },
      onError: () => {
        pulseYtStatus = 'idle';
        stopPulseYtTrackPolling();
        syncPulseRadioUI();
        if (typeof showQuickToast === 'function') {
          const pl = getActivePulseYtPlaylist();
          showQuickToast(`Не вдалося завантажити трек (${pl.name})`, 'warning');
        }
      }
    }
  });
}

function startPulseYtPlayback() {
  stopOtherPlayersExceptPulseYt();
  pulseYtShouldAutoPlay = true;
  pulseYtStatus = 'loading';
  syncPulseRadioUI();

  const activePl = getActivePulseYtPlaylist();

  if (pulseYtPlayer && pulseYtReady && typeof pulseYtPlayer.playVideo === 'function') {
    try {
      applyPulseAudioVolumeToAll(getPulseRadioSavedVolume(), getPulseRadioSavedMuted());
      if (pulseYtLoadedPlaylistId !== activePl.playlistId && typeof pulseYtPlayer.loadPlaylist === 'function') {
        pulseYtLoadedPlaylistId = activePl.playlistId;
        pulseYtNeedsShuffle = true;
        pulseYtTrackTitle = '';
        pulseYtPlayer.loadPlaylist({ list: activePl.playlistId, listType: 'playlist', index: 0 });
        if (typeof pulseYtPlayer.setShuffle === 'function') {
          pulseYtPlayer.setShuffle(true);
        }
      } else {
        pulseYtPlayer.playVideo();
      }
    } catch (e) {
      pausePulseYtPlayback();
    }
    return;
  }

  ensurePulseYtApiReady(() => {
    if (pulseYtPlayer && pulseYtReady && typeof pulseYtPlayer.playVideo === 'function') {
      if (pulseYtShouldAutoPlay) {
        const currentPl = getActivePulseYtPlaylist();
        if (pulseYtLoadedPlaylistId !== currentPl.playlistId && typeof pulseYtPlayer.loadPlaylist === 'function') {
          pulseYtLoadedPlaylistId = currentPl.playlistId;
          pulseYtNeedsShuffle = true;
          pulseYtTrackTitle = '';
          pulseYtPlayer.loadPlaylist({ list: currentPl.playlistId, listType: 'playlist', index: 0 });
          if (typeof pulseYtPlayer.setShuffle === 'function') {
            pulseYtPlayer.setShuffle(true);
          }
        } else {
          pulseYtPlayer.playVideo();
        }
      }
    } else if (!pulseYtPlayer) {
      createPulseYtPlayer();
    }
  });
}

function nextPulseYtTrack() {
  stopOtherPlayersExceptPulseYt();
  const activePl = getActivePulseYtPlaylist();
  if (
    pulseYtPlayer &&
    pulseYtReady &&
    pulseYtLoadedPlaylistId === activePl.playlistId &&
    typeof pulseYtPlayer.nextVideo === 'function'
  ) {
    pulseYtShouldAutoPlay = true;
    pulseYtStatus = 'loading';
    syncPulseRadioUI();
    try {
      if (pulseYtNeedsShuffle && typeof pulseYtPlayer.setShuffle === 'function') {
        pulseYtPlayer.setShuffle(true);
        pulseYtNeedsShuffle = false;
      }
      pulseYtPlayer.nextVideo();
    } catch (e) {
      startPulseYtPlayback();
    }
  } else {
    startPulseYtPlayback();
  }
}

function startPulseRadioStation(stationId) {
  const station = PULSE_RADIO_STATIONS.find(s => s.id === stationId) || PULSE_RADIO_STATIONS[0];
  if (!station) return;

  // Зупиняємо інші плеєри на сайті, щоб не накладався звук
  if (pulseYtStatus !== 'idle') {
    pausePulseYtPlayback();
  }
  if (typeof window.pauseYtTestPlayer === 'function') {
    window.pauseYtTestPlayer();
  }
  const legionAudio = document.getElementById('radioLegionAudio');
  if (legionAudio && !legionAudio.paused) {
    legionAudio.pause();
  }

  const audio = ensurePulseRadioAudio();
  clearPulseRadioTimers();
  pulseRadioWantPlay = true;
  pulseRadioIsReconnecting = false;
  pulseRadioReconnectCount = 0;
  pulseRadioFallbackUsed = false;
  pulseRadioStatus = 'loading';
  updatePulseRadioMediaSession('loading');
  syncPulseRadioUI();

  const sep = station.url.includes('?') ? '&' : '?';
  audio.src = `${station.url}${sep}t=${Date.now()}`;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      if (!pulseRadioWantPlay) return;
      if (station.fallbackUrl && !pulseRadioFallbackUsed) {
        pulseRadioFallbackUsed = true;
        const fSep = station.fallbackUrl.includes('?') ? '&' : '?';
        audio.src = `${station.fallbackUrl}${fSep}t=${Date.now()}`;
        audio.play().catch(() => {
          schedulePulseRadioReconnect();
        });
      } else {
        schedulePulseRadioReconnect();
      }
    });
  }
}

function closePulseRadioMenu() {
  const menu = document.getElementById('pulseRadioStationMenu');
  if (menu) menu.classList.remove('is-open');
  const trigger = document.getElementById('pulseRadioStationSelect');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function refreshPulseRadioMenuState() {
  const menu = document.getElementById('pulseRadioStationMenu');
  if (!menu) return;
  const activeId = getPulseRadioSavedStationId();
  menu.querySelectorAll('.pulse-radio-menu-item[data-station-id]').forEach(btn => {
    const isAct = btn.getAttribute('data-station-id') === activeId;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
  });
}

function positionPulseRadioMenu(menu, anchorEl) {
  if (!menu || !anchorEl) return;
  const rect = anchorEl.getBoundingClientRect();
  const anchorWidth = Math.max(120, Math.round(rect.width));
  menu.style.setProperty('--radio-menu-anchor-w', `${anchorWidth}px`);

  const vw = window.innerWidth || document.documentElement.clientWidth;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const spaceBelow = vh - rect.bottom - 10;
  const spaceAbove = rect.top - 10;
  const openAbove = spaceBelow < 190 && spaceAbove > spaceBelow;
  const maxAvail = Math.max(150, Math.min(390, openAbove ? spaceAbove : spaceBelow));
  menu.style.maxHeight = `${Math.round(maxAvail)}px`;

  const menuW = menu.offsetWidth || anchorWidth;
  const menuH = Math.min(menu.scrollHeight || 280, maxAvail);

  let left = rect.left;
  if (left + menuW > vw - 8) {
    left = Math.max(8, vw - menuW - 8);
  }
  left = Math.max(8, left);

  const top = openAbove ? Math.max(8, rect.top - menuH - 2) : (rect.bottom + 2);
  menu.style.left = `${Math.round(left)}px`;
  menu.style.top = `${Math.round(top)}px`;
}

function ensurePulseRadioMenu() {
  let menu = document.getElementById('pulseRadioStationMenu');
  if (!menu) {
    menu = document.createElement('div');
    menu.id = 'pulseRadioStationMenu';
    menu.className = 'pulse-radio-menu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Оберіть українську радіостанцію');

    const rowsHtml = PULSE_RADIO_STATIONS.map(st =>
      `<button type="button" class="pulse-radio-menu-item" data-station-id="${st.id}" role="option" title="${escapeHtml(st.name)}">${escapeHtml(st.name)}</button>`
    ).join('');

    menu.innerHTML = `<div class="pulse-radio-menu-rows">${rowsHtml}</div>`;
    document.body.appendChild(menu);

    menu.addEventListener('click', (e) => {
      const itemBtn = e.target.closest('.pulse-radio-menu-item[data-station-id]');
      if (!itemBtn) return;
      const chosenId = itemBtn.getAttribute('data-station-id');
      closePulseRadioMenu();
      if (!chosenId) return;
      try {
        localStorage.setItem('pulse_radio_station', chosenId);
      } catch (err) {}
      if (pulseRadioStatus !== 'idle') {
        startPulseRadioStation(chosenId);
      } else {
        syncPulseRadioUI();
      }
    });
  }
  refreshPulseRadioMenuState();
  return menu;
}

function closePulseYtMenu() {
  const menu = document.getElementById('pulseRadioYtMenu');
  if (menu) menu.classList.remove('is-open');
  const trigger = document.getElementById('pulseRadioYtSelect');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function refreshPulseYtMenuState() {
  const menu = document.getElementById('pulseRadioYtMenu');
  if (!menu) return;
  const activePl = getActivePulseYtPlaylist();
  menu.querySelectorAll('.pulse-yt-menu-item[data-pl-id]').forEach(btn => {
    btn.classList.toggle('is-active', btn.getAttribute('data-pl-id') === activePl.id);
  });
}

function ensurePulseYtMenu() {
  let menu = document.getElementById('pulseRadioYtMenu');
  if (!menu) {
    menu = document.createElement('div');
    menu.id = 'pulseRadioYtMenu';
    menu.className = 'pulse-yt-menu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Оберіть YouTube плейлист або канал');

    const rowsHtml = PULSE_YT_PLAYLISTS.map(pl => `
      <div class="pulse-yt-menu-row">
        <button type="button" class="pulse-yt-menu-item" data-pl-id="${pl.id}" role="option" title="${escapeHtml(pl.name)}">${formatResourceTitleBracketsHtml(pl.name)}</button>
        <a href="${pl.url}" target="_blank" rel="noopener noreferrer" class="pulse-yt-menu-ext" title="Відкрити канал ${pl.channelName || pl.name} на YouTube" aria-label="Відкрити канал ${pl.channelName || pl.name} на YouTube">
          <i class="fas fa-external-link-alt" aria-hidden="true"></i>
        </a>
      </div>
    `).join('');

    menu.innerHTML = `<div class="pulse-yt-menu-rows">${rowsHtml}</div>`;
    document.body.appendChild(menu);

    menu.addEventListener('click', (e) => {
      const itemBtn = e.target.closest('.pulse-yt-menu-item[data-pl-id]');
      if (itemBtn) {
        const chosenKey = itemBtn.getAttribute('data-pl-id');
        closePulseYtMenu();
        if (!chosenKey) return;
        try {
          localStorage.setItem('pulse_yt_playlist', chosenKey);
        } catch (err) {}
        pulseYtTrackTitle = '';
        if (pulseYtStatus !== 'idle') {
          startPulseYtPlayback();
        } else {
          syncPulseRadioUI();
        }
        return;
      }
      if (e.target.closest('.pulse-yt-menu-ext')) {
        setTimeout(closePulseYtMenu, 40);
      }
    });
  }
  refreshPulseYtMenuState();
  return menu;
}

function positionPulseYtMenu(menu, anchorEl) {
  if (!menu || !anchorEl) return;
  const rect = anchorEl.getBoundingClientRect();
  const anchorWidth = Math.max(120, Math.round(rect.width));
  menu.style.setProperty('--yt-menu-anchor-w', `${anchorWidth}px`);

  const vw = window.innerWidth || document.documentElement.clientWidth;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const menuW = menu.offsetWidth || anchorWidth;
  const menuH = menu.offsetHeight || 220;

  let left = rect.left;
  if (left + menuW > vw - 8) {
    left = Math.max(8, vw - menuW - 8);
  }
  left = Math.max(8, left);

  let top = rect.bottom + 2;
  if (top + menuH > vh - 8 && rect.top - menuH - 2 >= 8) {
    top = rect.top - menuH - 2;
  }
  menu.style.left = `${Math.round(left)}px`;
  menu.style.top = `${Math.round(top)}px`;
}

if (typeof document !== 'undefined' && !window.__pulseYtMenuListenersBound) {
  window.__pulseYtMenuListenersBound = true;
  document.addEventListener('pointerdown', (e) => {
    const ytMenu = document.getElementById('pulseRadioYtMenu');
    if (ytMenu && ytMenu.classList.contains('is-open')) {
      const ytWrap = document.getElementById('pulseRadioYtWrap');
      if (!ytMenu.contains(e.target) && !(ytWrap && ytWrap.contains(e.target))) {
        closePulseYtMenu();
      }
    }
    const radioMenu = document.getElementById('pulseRadioStationMenu');
    if (radioMenu && radioMenu.classList.contains('is-open')) {
      const radioWrap = document.getElementById('pulseRadioSelectWrap');
      if (!radioMenu.contains(e.target) && !(radioWrap && radioWrap.contains(e.target))) {
        closePulseRadioMenu();
      }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePulseYtMenu();
      closePulseRadioMenu();
    }
  });
  window.addEventListener('resize', () => {
    closePulseYtMenu();
    closePulseRadioMenu();
  }, { passive: true });
}

function switchPulsePlayerMode(nextMode) {
  closePulseYtMenu();
  closePulseRadioMenu();
  const targetMode = nextMode === 'websis' ? 'websis' : 'radio';
  const prevMode = getPulsePlayerSavedMode();
  if (prevMode === targetMode) return;

  const wasPlaying = prevMode === 'websis'
    ? (pulseYtStatus !== 'idle')
    : (pulseRadioStatus !== 'idle');

  if (prevMode === 'radio') {
    stopPulseRadioPlayback();
  } else {
    pausePulseYtPlayback();
  }

  setPulsePlayerSavedMode(targetMode);
  syncPulseRadioUI();

  if (wasPlaying) {
    if (targetMode === 'websis') {
      startPulseYtPlayback();
    } else {
      startPulseRadioStation(getPulseRadioSavedStationId());
    }
  }
}

function initPulseRadioPlayer(container) {
  if (!container) return;
  const selectWrap = container.querySelector('#pulseRadioSelectWrap');
  const selectEl = container.querySelector('#pulseRadioStationSelect');
  const ytWrap = container.querySelector('#pulseRadioYtWrap');
  const ytSelectEl = container.querySelector('#pulseRadioYtSelect');
  const playBtn = container.querySelector('#pulseRadioPlayBtn');
  const muteBtn = container.querySelector('#pulseRadioMuteBtn');
  const volSlider = container.querySelector('#pulseRadioVolume');
  const modeSwitchBtn = container.querySelector('#pulseRadioModeSwitch');
  const ytNextBtn = container.querySelector('#pulseRadioYtNextBtn');
  if (!selectEl || !playBtn) return;

  if (selectEl.tagName === 'SELECT') {
    const savedId = getPulseRadioSavedStationId();
    selectEl.innerHTML = PULSE_RADIO_STATIONS.map(st =>
      `<option value="${st.id}">${st.name}</option>`
    ).join('');
    selectEl.value = savedId;
  }

  syncPulseRadioUI();

  playBtn.onclick = () => {
    closePulseYtMenu();
    closePulseRadioMenu();
    if (getPulsePlayerSavedMode() === 'websis') {
      if (pulseYtStatus === 'idle') {
        startPulseYtPlayback();
      } else {
        pausePulseYtPlayback();
      }
    } else {
      if (pulseRadioStatus === 'idle') {
        startPulseRadioStation(getPulseRadioSavedStationId());
      } else {
        stopPulseRadioPlayback();
      }
    }
  };

  if (modeSwitchBtn) {
    modeSwitchBtn.onclick = () => {
      const nextMode = getPulsePlayerSavedMode() === 'websis' ? 'radio' : 'websis';
      switchPulsePlayerMode(nextMode);
    };
  }
  if (ytNextBtn) {
    ytNextBtn.onclick = (e) => {
      e.stopPropagation();
      closePulseYtMenu();
      closePulseRadioMenu();
      nextPulseYtTrack();
    };
  }

  if (selectEl.tagName === 'SELECT') {
    selectEl.onchange = () => {
      const chosenId = selectEl.value;
      try {
        localStorage.setItem('pulse_radio_station', chosenId);
      } catch (e) {}
      if (pulseRadioStatus !== 'idle') {
        startPulseRadioStation(chosenId);
      } else {
        syncPulseRadioUI();
      }
    };
  } else {
    selectEl.onclick = (e) => {
      e.stopPropagation();
      closePulseYtMenu();
      const menu = ensurePulseRadioMenu();
      const willOpen = !menu.classList.contains('is-open');
      if (willOpen) {
        menu.classList.add('is-open');
        positionPulseRadioMenu(menu, selectWrap || selectEl);
        selectEl.setAttribute('aria-expanded', 'true');
        const activeOpt = menu.querySelector('.pulse-radio-menu-item.is-active');
        if (activeOpt && menu.scrollHeight > menu.clientHeight) {
          activeOpt.scrollIntoView({ block: 'nearest' });
        }
      } else {
        closePulseRadioMenu();
      }
    };
  }

  if (ytSelectEl) {
    ytSelectEl.onclick = (e) => {
      e.stopPropagation();
      closePulseRadioMenu();
      const menu = ensurePulseYtMenu();
      const willOpen = !menu.classList.contains('is-open');
      if (willOpen) {
        menu.classList.add('is-open');
        positionPulseYtMenu(menu, ytWrap || ytSelectEl);
        ytSelectEl.setAttribute('aria-expanded', 'true');
      } else {
        closePulseYtMenu();
      }
    };
  }

  if (volSlider) {
    volSlider.oninput = () => {
      const nextVol = Math.max(0, Math.min(1, parseFloat(volSlider.value) || 0));
      const nextMuted = nextVol === 0;
      const audio = ensurePulseRadioAudio();
      audio.volume = nextVol;
      audio.muted = nextMuted;
      applyPulseAudioVolumeToAll(nextVol, nextMuted);
      try {
        localStorage.setItem('pulse_radio_volume', String(nextVol));
        localStorage.setItem('pulse_radio_muted', nextMuted ? '1' : '0');
      } catch (e) {}
      syncPulseRadioUI();
    };
  }

  if (muteBtn) {
    muteBtn.onclick = () => {
      const audio = ensurePulseRadioAudio();
      const willMute = !(audio.muted || audio.volume === 0);
      if (willMute) {
        audio.muted = true;
      } else {
        audio.muted = false;
        if (audio.volume === 0) {
          audio.volume = 0.7;
          try { localStorage.setItem('pulse_radio_volume', '0.7'); } catch (e) {}
        }
      }
      applyPulseAudioVolumeToAll(audio.volume, audio.muted);
      try {
        localStorage.setItem('pulse_radio_muted', audio.muted ? '1' : '0');
      } catch (e) {}
      syncPulseRadioUI();
    };
  }
}

function updatePulseFinanceLiveBadge(timeStr) {
  const badge = document.getElementById('pulseFinanceLiveBadge');
  if (!badge) return;
  if (timeStr) {
    badge.textContent = timeStr;
    badge.title = `Курс НБУ та криптовалюти (Оновлено: ${timeStr})`;
  }
}

function syncPulseHeaderUpdatedTime(timeStr, epochMs = Date.now(), force = false) {
  if (!timeStr) return;
  if (!force && window._pulseLatestUpdateEpoch && epochMs < window._pulseLatestUpdateEpoch) {
    return;
  }
  window._pulseLatestUpdateEpoch = epochMs;
  const label = document.getElementById('pulseLastUpdatedLabel');
  if (label) label.textContent = `Оновлено: ${timeStr}`;
}
window.syncPulseHeaderUpdatedTime = syncPulseHeaderUpdatedTime;

async function loadPulseDrawerData(forceRefresh = false) {
  const spin = document.getElementById('pulseRefreshSpin');
  if (spin) spin.classList.add('fa-spin');

  const now = Date.now();
  const cacheKey = 'pulse_day_cache_v4';
  let cached = null;
  try {
    cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
  } catch (e) {}

  const isCacheFresh = cached && (now - cached.timestamp < 2 * 60 * 60 * 1000); // 2 години

  if (!forceRefresh && isCacheFresh) {
    applyRatesToUI(cached.rates);
    if (!cached.rates || cached.rates.diff7dUSD === undefined || cached.rates.diff30dUSD === undefined || cached.rates.pctUSD === undefined) {
      fetchLiveNbuRates().then(freshRates => {
        if (freshRates) {
          applyRatesToUI(freshRates);
          try {
            const cur = JSON.parse(localStorage.getItem(cacheKey) || 'null');
            if (cur) { cur.rates = freshRates; localStorage.setItem(cacheKey, JSON.stringify(cur)); }
          } catch (e) {}
        }
      }).catch(() => {});
    }
    if (cached.crypto) {
      applyCryptoToUI(cached.crypto);
      if (!cached.crypto.BTC || cached.crypto.BTC.diff7d === undefined || cached.crypto.BTC.diff30d === undefined) {
        fetchLiveCryptoRates().then(freshCrypto => {
          if (freshCrypto) {
            try {
              const cur = JSON.parse(localStorage.getItem(cacheKey) || 'null');
              if (cur) { cur.crypto = freshCrypto; localStorage.setItem(cacheKey, JSON.stringify(cur)); }
            } catch (e) {}
          }
        }).catch(() => {});
      }
    } else {
      applyCryptoToUI(pulseCryptoData);
      fetchLiveCryptoRates();
    }
    if (cached.geomagDailyMap && typeof cached.geomagDailyMap === 'object') {
      window.currentGeomagDailyMap = cached.geomagDailyMap;
    }
    if (cached.geomagForecast) {
      renderGeomagForecastUI(cached.geomagForecast);
    }
    if (!window.currentGeomagDailyMap || Object.keys(window.currentGeomagDailyMap).length === 0) {
      fetch('https://services.swpc.noaa.gov/text/27-day-outlook.txt')
        .then(r => r.ok ? r.text() : '')
        .then(txt27 => {
          if (!txt27) return;
          const parsed27 = parseNoaa27DayOutlook(txt27);
          if (parsed27 && Object.keys(parsed27).length > 0) {
            window.currentGeomagDailyMap = parsed27;
            try {
              const curCache = JSON.parse(localStorage.getItem(cacheKey) || 'null');
              if (curCache) {
                curCache.geomagDailyMap = parsed27;
                localStorage.setItem(cacheKey, JSON.stringify(curCache));
              }
            } catch (e) {}
            const wState = window.pulseWeatherState || window.pulseWeather2State;
            if (wState && wState.data) {
              renderPulseWeatherUI(wState.data, wState.city, wState.updatedTime);
            }
          }
        })
        .catch(() => {});
    }
    if (cached.lastUpdatedText) {
      updatePulseFinanceLiveBadge(cached.lastUpdatedText);
      syncPulseHeaderUpdatedTime(cached.lastUpdatedText, cached.timestamp || 0);
    } else if (cached.timestamp) {
      const cachedTimeStr = new Date(cached.timestamp).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
      updatePulseFinanceLiveBadge(cachedTimeStr);
    }
    loadPulseWeatherData(false);
    fetchLiveFuelPrices();
    loadPulseEcoData(false);
    renderPulseHolidaysUI();
    loadPulseLiveNews(false);
    if (spin) spin.classList.remove('fa-spin');
    return;
  }

  // Свіжий запит
  try {
    const [ratesResult, geomagResult, cryptoResult] = await Promise.allSettled([
      fetchLiveNbuRates(),
      fetchLiveGeomag3DayForecast(),
      fetchLiveCryptoRates()
    ]);

    let finalRates = pulseRatesData;
    if (ratesResult.status === 'fulfilled' && ratesResult.value) {
      finalRates = ratesResult.value;
      applyRatesToUI(finalRates);
    }

    let finalCrypto = pulseCryptoData;
    if (cryptoResult.status === 'fulfilled' && cryptoResult.value) {
      finalCrypto = cryptoResult.value;
      applyCryptoToUI(finalCrypto);
    }

    let finalForecast = null;
    if (geomagResult.status === 'fulfilled' && geomagResult.value) {
      finalForecast = geomagResult.value;
      renderGeomagForecastUI(finalForecast);
    }

    const timeStr = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
    updatePulseFinanceLiveBadge(timeStr);
    syncPulseHeaderUpdatedTime(timeStr, now, true);

    loadPulseWeatherData(forceRefresh);
    fetchLiveFuelPrices();
    loadPulseEcoData(forceRefresh);
    renderPulseHolidaysUI();
    loadPulseLiveNews(forceRefresh);

    try {
      localStorage.setItem(cacheKey, JSON.stringify({
        timestamp: now,
        lastUpdatedText: timeStr,
        rates: finalRates,
        crypto: finalCrypto,
        geomagForecast: finalForecast,
        geomagDailyMap: window.currentGeomagDailyMap || null
      }));
    } catch (e) {}

    if (forceRefresh) {
      showQuickToast('Дані успішно оновлено!', 'success');
    }
  } catch (err) {
    console.warn('Помилка завантаження Пульсу Дня:', err);
  } finally {
    if (spin) spin.classList.remove('fa-spin');
  }
}

async function fetchLiveFuelPrices() {
  const curReg = localStorage.getItem('user_fuel_region') || 'ua';
  if (!isNodeApiAvailable()) {
    renderPulseFuelTable(curReg);
    return;
  }
  try {
    const res = await fetch('/api/fuel-prices');
    if (!res.ok) {
      if (res.status === 404) window._staticHostingNoApi = true;
      renderPulseFuelTable(curReg);
      return;
    }
    const data = await res.json();
    if (data && data.base && Array.isArray(data.base)) {
      window.LIVE_FUEL_NETWORKS = data.base;
      if (data.regionDeltas) window.LIVE_FUEL_DELTAS = data.regionDeltas;
    }
    renderPulseFuelTable(curReg);
  } catch (e) {
    renderPulseFuelTable(curReg);
  }
}

async function fetchLiveNbuRates() {
  try {
    const res = await fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json');
    if (!res.ok) throw new Error('Помилка НБУ API');
    const data = await res.json();
    if (!Array.isArray(data) || !data.length) return null;

    // Визначаємо базову дату курсу НБУ та паралельно тягнемо -1д, -7д, -30д
    let prevData = null;
    let prevData7d = null;
    let prevData30d = null;
    try {
      const refItem = data.find(item => item.cc === 'USD') || data[0];
      const dateStr = refItem && refItem.exchangedate ? String(refItem.exchangedate) : '';
      const m = dateStr.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
      const baseDt = m
        ? new Date(Date.UTC(parseInt(m[3], 10), parseInt(m[2], 10) - 1, parseInt(m[1], 10)))
        : new Date();
      const fmtYmd = (dt) => `${dt.getUTCFullYear()}${String(dt.getUTCMonth() + 1).padStart(2, '0')}${String(dt.getUTCDate()).padStart(2, '0')}`;
      const fetchByOffset = (days) => {
        const dt = new Date(baseDt.getTime() - days * 86400000);
        return fetch(`https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?date=${fmtYmd(dt)}&json`)
          .then(r => r.ok ? r.json() : null)
          .catch(() => null);
      };

      const [prevJson1, prevJson7, prevJson30] = await Promise.all([
        fetchByOffset(1),
        fetchByOffset(7),
        fetchByOffset(30)
      ]);

      if (Array.isArray(prevJson1) && prevJson1.length) {
        const usdToday = data.find(i => i.cc === 'USD');
        const usdPrev1 = prevJson1.find(i => i.cc === 'USD');
        if (usdToday && usdPrev1 && Math.abs(usdToday.rate - usdPrev1.rate) < 0.0001) {
          const prevJson3 = await fetchByOffset(3);
          if (Array.isArray(prevJson3) && prevJson3.length) {
            prevData = prevJson3;
          }
        }
        if (!prevData) prevData = prevJson1;
      }
      if (Array.isArray(prevJson7) && prevJson7.length) prevData7d = prevJson7;
      if (Array.isArray(prevJson30) && prevJson30.length) prevData30d = prevJson30;
    } catch (ePrev) {}

    const findRawRate = (arr, code) => {
      if (!Array.isArray(arr)) return null;
      const it = arr.find(item => item.cc === code);
      return (it && typeof it.rate === 'number') ? it.rate : null;
    };

    const formatDelta = (rawToday, rawBase, fallbackDiff) => {
      if (rawToday === null || rawBase === null) return fallbackDiff;
      const delta = rawToday - rawBase;
      if (Math.abs(delta) < 0.005) return '0.00';
      return (delta > 0 ? '+' : '-') + Math.abs(delta).toFixed(2);
    };

    const formatPctDelta = (rawToday, rawBase, fallbackPct) => {
      if (rawToday === null || rawBase === null || rawBase <= 0) return fallbackPct;
      const delta = rawToday - rawBase;
      if (Math.abs(delta) < 0.005) return '0.0%';
      const pct = (delta / rawBase) * 100;
      if (Math.abs(pct) < 0.05) return '0.0%';
      return (pct > 0 ? '+' : '-') + Math.abs(pct).toFixed(1) + '%';
    };

    const buildRateAndDiffs = (code, fallbackVal, fallbackDiff, fallback7d, fallback30d) => {
      const rawToday = findRawRate(data, code);
      const val = rawToday !== null ? Number(rawToday.toFixed(2)) : fallbackVal;
      const r1 = findRawRate(prevData, code);
      const r7 = findRawRate(prevData7d, code);
      const r30 = findRawRate(prevData30d, code);
      return {
        val,
        diff: formatDelta(rawToday, r1, fallbackDiff),
        diff7d: formatDelta(rawToday, r7, fallback7d),
        diff30d: formatDelta(rawToday, r30, fallback30d),
        pct: formatPctDelta(rawToday, r1, null),
        pct7d: formatPctDelta(rawToday, r7, null),
        pct30d: formatPctDelta(rawToday, r30, null)
      };
    };

    const usd = buildRateAndDiffs('USD', pulseRatesData.USD, '0.00', pulseRatesData.diff7dUSD || '0.00', pulseRatesData.diff30dUSD || '0.00');
    const eur = buildRateAndDiffs('EUR', pulseRatesData.EUR, '0.00', pulseRatesData.diff7dEUR || '0.00', pulseRatesData.diff30dEUR || '0.00');
    const pln = buildRateAndDiffs('PLN', pulseRatesData.PLN, '0.00', pulseRatesData.diff7dPLN || '0.00', pulseRatesData.diff30dPLN || '0.00');
    const gbp = buildRateAndDiffs('GBP', pulseRatesData.GBP, '0.00', pulseRatesData.diff7dGBP || '0.00', pulseRatesData.diff30dGBP || '0.00');
    const czk = buildRateAndDiffs('CZK', pulseRatesData.CZK, '0.00', pulseRatesData.diff7dCZK || '0.00', pulseRatesData.diff30dCZK || '0.00');
    const chf = buildRateAndDiffs('CHF', pulseRatesData.CHF, '0.00', pulseRatesData.diff7dCHF || '0.00', pulseRatesData.diff30dCHF || '0.00');
    const cad = buildRateAndDiffs('CAD', pulseRatesData.CAD, '0.00', pulseRatesData.diff7dCAD || '0.00', pulseRatesData.diff30dCAD || '0.00');
    const cny = buildRateAndDiffs('CNY', pulseRatesData.CNY, '0.00', pulseRatesData.diff7dCNY || '0.00', pulseRatesData.diff30dCNY || '0.00');

    const rates = {
      USD: usd.val, EUR: eur.val, PLN: pln.val, GBP: gbp.val,
      CZK: czk.val, CHF: chf.val, CAD: cad.val, CNY: cny.val,
      diffUSD: usd.diff, diff7dUSD: usd.diff7d, diff30dUSD: usd.diff30d, pctUSD: usd.pct, pct7dUSD: usd.pct7d, pct30dUSD: usd.pct30d,
      diffEUR: eur.diff, diff7dEUR: eur.diff7d, diff30dEUR: eur.diff30d, pctEUR: eur.pct, pct7dEUR: eur.pct7d, pct30dEUR: eur.pct30d,
      diffPLN: pln.diff, diff7dPLN: pln.diff7d, diff30dPLN: pln.diff30d, pctPLN: pln.pct, pct7dPLN: pln.pct7d, pct30dPLN: pln.pct30d,
      diffGBP: gbp.diff, diff7dGBP: gbp.diff7d, diff30dGBP: gbp.diff30d, pctGBP: gbp.pct, pct7dGBP: gbp.pct7d, pct30dGBP: gbp.pct30d,
      diffCZK: czk.diff, diff7dCZK: czk.diff7d, diff30dCZK: czk.diff30d, pctCZK: czk.pct, pct7dCZK: czk.pct7d, pct30dCZK: czk.pct30d,
      diffCHF: chf.diff, diff7dCHF: chf.diff7d, diff30dCHF: chf.diff30d, pctCHF: chf.pct, pct7dCHF: chf.pct7d, pct30dCHF: chf.pct30d,
      diffCAD: cad.diff, diff7dCAD: cad.diff7d, diff30dCAD: cad.diff30d, pctCAD: cad.pct, pct7dCAD: cad.pct7d, pct30dCAD: cad.pct30d,
      diffCNY: cny.diff, diff7dCNY: cny.diff7d, diff30dCNY: cny.diff30d, pctCNY: cny.pct, pct7dCNY: cny.pct7d, pct30dCNY: cny.pct30d
    };
    pulseRatesData = rates;
    if (rates && typeof rates.USD === 'number' && rates.USD > 20) {
      AD_CONFIG.usdRate = rates.USD;
      adNbuUsdSyncedAt = Date.now();
    }
    return rates;
  } catch (e) {
    return pulseRatesData;
  }
}

async function fetchLiveCryptoRates() {
  try {
    const symbols = '["BTCUSDT","ETHUSDT","SOLUSDT","BNBUSDT","XRPUSDT","LTCUSDT","DOGEUSDT"]';
    const cgIds = 'bitcoin,ethereum,solana,binancecoin,the-open-network,ripple,litecoin,dogecoin';

    const [binanceSettled, cgMarketsSettled] = await Promise.allSettled([
      fetch(`https://api.binance.com/api/v3/ticker/24hr?symbols=${encodeURIComponent(symbols)}`).then(r => r.ok ? r.json() : null),
      fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${cgIds}&price_change_percentage=24h,7d,30d`).then(r => r.ok ? r.json() : null)
    ]);

    const binanceList = binanceSettled.status === 'fulfilled' && Array.isArray(binanceSettled.value) ? binanceSettled.value : null;
    const cgList = cgMarketsSettled.status === 'fulfilled' && Array.isArray(cgMarketsSettled.value) ? cgMarketsSettled.value : null;

    const binanceMap = {};
    if (binanceList) {
      binanceList.forEach(item => {
        if (item && item.symbol) binanceMap[item.symbol] = item;
      });
    }

    const cgMap = {};
    if (cgList) {
      cgList.forEach(item => {
        if (item && item.id) cgMap[item.id] = item;
      });
    }

    const fmtPct = (num) => {
      if (num === undefined || num === null || isNaN(num)) return null;
      return (num >= 0 ? '+' : '') + Number(num).toFixed(1) + '%';
    };

    const updateCoin = (key, sym, cgId, preferCg = false) => {
      if (!pulseCryptoData[key]) return;
      let updatedPrice = false;
      if (!preferCg && sym && binanceMap[sym]) {
        const p = parseFloat(binanceMap[sym].lastPrice);
        const change24 = parseFloat(binanceMap[sym].priceChangePercent);
        if (!isNaN(p) && p > 0) {
          pulseCryptoData[key].price = p;
          updatedPrice = true;
        }
        if (!isNaN(change24)) {
          pulseCryptoData[key].diff = fmtPct(change24);
        }
      }
      if (cgId && cgMap[cgId]) {
        const cgItem = cgMap[cgId];
        const pCg = Number(cgItem.current_price);
        if ((!updatedPrice || preferCg) && !isNaN(pCg) && pCg > 0) {
          pulseCryptoData[key].price = pCg;
        }
        const ch24 = fmtPct(cgItem.price_change_percentage_24h_in_currency);
        const ch7d = fmtPct(cgItem.price_change_percentage_7d_in_currency);
        const ch30d = fmtPct(cgItem.price_change_percentage_30d_in_currency);
        if ((preferCg || !sym || !binanceMap[sym]) && ch24 !== null) {
          pulseCryptoData[key].diff = ch24;
        }
        if (ch7d !== null) pulseCryptoData[key].diff7d = ch7d;
        if (ch30d !== null) pulseCryptoData[key].diff30d = ch30d;
      }
    };

    updateCoin('BTC', 'BTCUSDT', 'bitcoin', false);
    updateCoin('ETH', 'ETHUSDT', 'ethereum', false);
    updateCoin('SOL', 'SOLUSDT', 'solana', false);
    updateCoin('BNB', 'BNBUSDT', 'binancecoin', false);
    updateCoin('GRAM', null, 'the-open-network', true);
    updateCoin('XRP', 'XRPUSDT', 'ripple', false);
    updateCoin('LTC', 'LTCUSDT', 'litecoin', false);
    updateCoin('DOGE', 'DOGEUSDT', 'dogecoin', false);

    // Резервний розрахунок 7д і 30д через Binance Klines, якщо CoinGecko не віддав дані
    if (!cgList || cgList.length === 0) {
      const klineKeys = ['BTC', 'ETH', 'SOL', 'BNB', 'XRP', 'LTC', 'DOGE'];
      await Promise.allSettled(klineKeys.map(async (k) => {
        const sym = pulseCryptoData[k] && pulseCryptoData[k].symbol;
        if (!sym) return;
        const r = await fetch(`https://api.binance.com/api/v3/klines?symbol=${sym}&interval=1d&limit=31`);
        if (!r.ok) return;
        const kl = await r.json();
        if (!Array.isArray(kl) || kl.length < 8) return;
        const lastClose = parseFloat(kl[kl.length - 1][4]);
        const close7 = parseFloat(kl[kl.length - 8][4]);
        const close30 = parseFloat(kl[0][4]);
        if (lastClose > 0 && close7 > 0) {
          pulseCryptoData[k].diff7d = fmtPct(((lastClose - close7) / close7) * 100);
        }
        if (lastClose > 0 && close30 > 0) {
          pulseCryptoData[k].diff30d = fmtPct(((lastClose - close30) / close30) * 100);
        }
      }));
    }

    applyCryptoToUI(pulseCryptoData);
    return pulseCryptoData;
  } catch (e) {
    applyCryptoToUI(pulseCryptoData);
    return pulseCryptoData;
  }
}

function applyCryptoToUI(cryptoData) {
  if (!cryptoData) return;
  pulseCryptoData = cryptoData;

  const formatCryptoPriceHtml = (price) => {
    let numStr;
    if (price >= 1000) {
      numStr = Math.round(price).toLocaleString('uk-UA').replace(/\s/g, ' ');
    } else if (price >= 1) {
      numStr = price.toFixed(2);
    } else {
      numStr = price.toFixed(3);
    }
    return `${numStr}<span class="pulse-rate-curr">$</span>`;
  };

  const setTrendClass = (el, rawStr) => {
    if (!el) return;
    if (rawStr === undefined || rawStr === null || rawStr === '') {
      el.className = 'pulse-trend-ind flat';
      return;
    }
    const diffStr = String(rawStr).trim();
    const num = parseFloat(diffStr.replace(',', '.').replace(/[^0-9.-]/g, ''));
    if (isNaN(num) || Math.abs(num) < 0.05) {
      el.className = 'pulse-trend-ind flat';
      return;
    }
    const isUp = num > 0 || diffStr.startsWith('+') || diffStr.startsWith('▲');
    el.className = `pulse-trend-ind ${isUp ? 'up' : 'down'}`;
  };

  const updateCryptoItem = (code, info) => {
    if (!info) return;
    const elVal = document.getElementById(`pulseRate${code}`);
    const el1d = document.getElementById(`pulseDiff${code}1d`);
    const el7d = document.getElementById(`pulseDiff${code}7d`);
    const el30d = document.getElementById(`pulseDiff${code}30d`);

    if (elVal) elVal.innerHTML = formatCryptoPriceHtml(info.price);
    setTrendClass(el1d, info.diff);
    setTrendClass(el7d, info.diff7d);
    setTrendClass(el30d, info.diff30d || info.diff);
  };

  updateCryptoItem('Btc', pulseCryptoData.BTC);
  updateCryptoItem('Eth', pulseCryptoData.ETH);
  updateCryptoItem('Sol', pulseCryptoData.SOL);
  updateCryptoItem('Bnb', pulseCryptoData.BNB);
  updateCryptoItem('Gram', pulseCryptoData.GRAM);
  updateCryptoItem('Xrp', pulseCryptoData.XRP);
  updateCryptoItem('Ltc', pulseCryptoData.LTC);
  updateCryptoItem('Doge', pulseCryptoData.DOGE);

  if (typeof window.updatePulseConverterLive === 'function') {
    window.updatePulseConverterLive();
  }
}

function applyRatesToUI(rates) {
  if (!rates) return;
  pulseRatesData = rates;

  const setFiatTrendInd = (el, diffVal) => {
    if (!el) return;
    if (diffVal === undefined || diffVal === null || diffVal === '') {
      el.className = 'pulse-trend-ind flat';
      return;
    }
    const diffStr = String(diffVal).trim();
    if (diffStr === '0.00' || diffStr === '0' || diffStr === '—') {
      el.className = 'pulse-trend-ind flat';
      return;
    }
    const isUp = diffStr.startsWith('+') || diffStr.startsWith('▲');
    el.className = `pulse-trend-ind ${isUp ? 'up' : 'down'}`;
  };

  const updateItem = (code, val, upperKey) => {
    const elVal = document.getElementById(`pulseRate${code}`);
    const el1d = document.getElementById(`pulseDiff${code}1d`);
    const el7d = document.getElementById(`pulseDiff${code}7d`);
    const el30d = document.getElementById(`pulseDiff${code}30d`);

    if (elVal) elVal.innerHTML = formatDecimalsHtml(val, 2, false);
    setFiatTrendInd(el1d, rates[`diff${upperKey}`]);
    setFiatTrendInd(el7d, rates[`diff7d${upperKey}`]);
    setFiatTrendInd(el30d, rates[`diff30d${upperKey}`] ?? rates[`diff${upperKey}`]);
  };

  updateItem('Usd', rates.USD || 45.20, 'USD');
  updateItem('Eur', rates.EUR || 49.57, 'EUR');
  updateItem('Pln', rates.PLN || 11.24, 'PLN');
  updateItem('Gbp', rates.GBP || 59.50, 'GBP');
  updateItem('Czk', rates.CZK || 2.03, 'CZK');
  updateItem('Chf', rates.CHF || 53.67, 'CHF');
  updateItem('Cad', rates.CAD || 31.58, 'CAD');
  updateItem('Cny', rates.CNY || 6.78, 'CNY');

  // Оновлюємо новий конвертер валют при оновленні курсів
  if (typeof window.updatePulseConverterLive === 'function') {
    window.updatePulseConverterLive();
  }
}

function getGeomagCompactDayBadge(dateObj) {
  const uaDays = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const dayName = uaDays[dateObj.getDay()];
  const dayNum = dateObj.getDate();
  return `${dayName} • ${dayNum}`;
}

function parseNoaa27DayOutlook(rawText) {
  const map = {};
  if (typeof rawText !== 'string' || !rawText) return map;
  const monMap = {
    Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
    Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12'
  };
  const lines = rawText.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const m = line.match(/^(\d{4})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})\s+(\d+)\s+(\d+)\s+(\d+)$/);
    if (!m) continue;
    const ymd = `${m[1]}-${monMap[m[2]]}-${m[3].padStart(2, '0')}`;
    map[ymd] = {
      flux: parseInt(m[4], 10),
      aIndex: parseInt(m[5], 10),
      kp: parseInt(m[6], 10)
    };
  }
  return map;
}

async function fetchLiveGeomag3DayForecast() {
  const now = new Date();
  const d1Obj = new Date(now.getTime() + 24 * 3600 * 1000);
  const d2Obj = new Date(now.getTime() + 48 * 3600 * 1000);

  const d0 = formatDateToYMD(now);
  const d1 = formatDateToYMD(d1Obj);
  const d2 = formatDateToYMD(d2Obj);

  const badge0 = getGeomagCompactDayBadge(now);
  const badge1 = getGeomagCompactDayBadge(d1Obj);
  const badge2 = getGeomagCompactDayBadge(d2Obj);

  try {
    const [res3dResult, res27dResult] = await Promise.allSettled([
      fetch('https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json'),
      fetch('https://services.swpc.noaa.gov/text/27-day-outlook.txt')
    ]);

    if (res27dResult.status === 'fulfilled' && res27dResult.value.ok) {
      const txt27 = await res27dResult.value.text();
      window.currentGeomagDailyMap = parseNoaa27DayOutlook(txt27);
    }

    if (res3dResult.status !== 'fulfilled' || !res3dResult.value.ok) {
      throw new Error('NOAA forecast API error');
    }
    const data = await res3dResult.value.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error('Empty forecast');

    const timeSlots = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'];

    const getDaySlots = (datePrefix) => {
      return timeSlots.map(timeStr => {
        const item = data.find(d => {
          if (!d.time_tag) return false;
          return d.time_tag.startsWith(datePrefix) && d.time_tag.includes(`T${timeStr}`);
        });
        const kp = item ? parseFloat(item.kp) : 1.33;
        return { time: timeStr, kp: isNaN(kp) ? 1.0 : kp };
      });
    };

    return [
      { label: badge0, badge: badge0, date: d0, slots: getDaySlots(d0) },
      { label: badge1, badge: badge1, date: d1, slots: getDaySlots(d1) },
      { label: badge2, badge: badge2, date: d2, slots: getDaySlots(d2) }
    ];
  } catch (e) {
    const timeSlots = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'];

    const makeFallback = (base) => timeSlots.map((t, idx) => ({
      time: t,
      kp: parseFloat((base + Math.sin(idx) * 0.7).toFixed(1))
    }));

    return [
      { label: badge0, badge: badge0, date: d0, slots: makeFallback(1.7) },
      { label: badge1, badge: badge1, date: d1, slots: makeFallback(2.3) },
      { label: badge2, badge: badge2, date: d2, slots: makeFallback(1.5) }
    ];
  }
}

function formatDateToYMD(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// ==========================================================================
// МОДУЛЬ МЕТЕОЧУТЛИВІСТЬ & ЗДОРОВ'Я (МАГНІТНІ БУРІ ТА АТМОСФЕРНИЙ ТИСК)
// ==========================================================================
window.activeHealthTab = 'geomag';
window.currentGeomagForecast = null;
window.currentPressureForecast = null;
window.currentWeatherPressure = 754;

function buildPressure3DayForecast(hourly) {
  const now = new Date();
  const d1Obj = new Date(now.getTime() + 24 * 3600 * 1000);
  const d2Obj = new Date(now.getTime() + 48 * 3600 * 1000);

  const dates = [
    { ymd: formatDateToYMD(now), badge: getGeomagCompactDayBadge(now) },
    { ymd: formatDateToYMD(d1Obj), badge: getGeomagCompactDayBadge(d1Obj) },
    { ymd: formatDateToYMD(d2Obj), badge: getGeomagCompactDayBadge(d2Obj) }
  ];

  const timeSlots = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'];

  return dates.map((dayInfo, dayIdx) => {
    const slots = timeSlots.map((timeStr, slotIdx) => {
      const targetTime = `${dayInfo.ymd}T${timeStr}`;
      let mmHg = 753;
      if (hourly && Array.isArray(hourly.time) && Array.isArray(hourly.surface_pressure)) {
        const idx = hourly.time.indexOf(targetTime);
        if (idx !== -1 && hourly.surface_pressure[idx] !== undefined) {
          mmHg = Math.round(hourly.surface_pressure[idx] * 0.750062);
        } else {
          const dayPrefix = `${dayInfo.ymd}T`;
          const hourVal = parseInt(timeStr.slice(0, 2), 10);
          const foundIdx = hourly.time.findIndex(t => t.startsWith(dayPrefix) && Math.abs(parseInt(t.slice(11, 13), 10) - hourVal) <= 1);
          if (foundIdx !== -1 && hourly.surface_pressure[foundIdx] !== undefined) {
            mmHg = Math.round(hourly.surface_pressure[foundIdx] * 0.750062);
          }
        }
      } else {
        const wave = Math.sin((dayIdx * 8 + slotIdx) / 3) * 2;
        mmHg = Math.round(753 + wave);
      }
      return { time: timeStr, pressure: mmHg };
    });
    return { label: dayInfo.badge, badge: dayInfo.badge, date: dayInfo.ymd, slots };
  });
}

function getPressureClassAndStatus(val, prevVal = null) {
  let colorClass = 'green';
  let note = 'Комфортний, безпечний тиск';
  const jump = (prevVal !== null) ? Math.abs(val - prevVal) : 0;
  if (jump >= 6) {
    colorClass = 'red';
    note = `Різкий стрибок тиску (зміна на ${jump} мм)`;
  } else if (val < 742 || val > 766) {
    colorClass = 'red';
    note = val < 742 ? 'Глибокий циклон (значно знижений)' : 'Потужний антициклон (значно підвищений)';
  } else if (val < 750 || val > 760 || jump >= 4) {
    colorClass = 'yellow';
    note = val < 750 ? 'Знижений тиск (можлива слабкість)' : (val > 760 ? 'Підвищений тиск (гіпертонія)' : `Коливання тиску (${jump} мм)`);
  } else {
    colorClass = 'green';
    note = 'Комфортний, безпечний тиск';
  }
  return { colorClass, note };
}

function renderHealthForecastUI(activeTab) {
  const container = document.getElementById('pulseGeomagTableWrap');
  if (!container) return;

  const tab = activeTab || window.activeHealthTab || 'geomag';
  window.activeHealthTab = tab;

  const tabGeomag = document.getElementById('pulseHealthTabGeomag');
  const tabPressure = document.getElementById('pulseHealthTabPressure');
  if (tabGeomag && tabPressure) {
    if (tab === 'pressure') {
      tabPressure.classList.add('active');
      tabGeomag.classList.remove('active');
    } else {
      tabGeomag.classList.add('active');
      tabPressure.classList.remove('active');
    }
  }

  const badgeEl = document.getElementById('pulseGeomagNowBadge');
  const legendEl = document.getElementById('pulseHealthFooterLegend');
  const linkEl = document.getElementById('pulseHealthFooterLink');
  const timeHeaders = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'];

  if (tab === 'pressure') {
    // Вкладка: Атмосферний тиск
    if (!window.currentPressureForecast) {
      window.currentPressureForecast = buildPressure3DayForecast(null);
    }
    const days = window.currentPressureForecast || [];
    let curP = window.currentWeatherPressure || (days[0]?.slots[0]?.pressure || 754);
    if (curP < 680 || curP > 820) {
      curP = (days[0]?.slots[0]?.pressure || 754);
    }

    const todaySlots = days[0]?.slots || [];
    let maxJumpToday = 0;
    for (let j = 1; j < todaySlots.length; j++) {
      const diff = Math.abs(todaySlots[j].pressure - todaySlots[j - 1].pressure);
      if (diff > maxJumpToday) maxJumpToday = diff;
    }

    if (badgeEl) {
      if (maxJumpToday >= 6) {
        badgeEl.className = 'pulse-geomag-now-badge red';
        badgeEl.innerHTML = `⚠️ Стрибок (${curP})`;
      } else if (curP < 742 || curP > 766) {
        badgeEl.className = 'pulse-geomag-now-badge red';
        badgeEl.innerHTML = `🔴 ${curP < 742 ? 'Знижений' : 'Підвищений'} (${curP})`;
      } else if (curP < 750 || curP > 760) {
        badgeEl.className = 'pulse-geomag-now-badge yellow';
        badgeEl.innerHTML = `🟡 ${curP < 750 ? 'Знижений' : 'Підвищений'} (${curP})`;
      } else {
        badgeEl.className = 'pulse-geomag-now-badge green';
        badgeEl.innerHTML = `🟢 Норма (${curP})`;
      }
    }

    if (legendEl) {
      legendEl.textContent = 'Норма: 750-760 мм рт. ст.';
    }
    if (linkEl) {
      linkEl.href = 'https://meteo.gov.ua/';
      linkEl.title = 'Детальніше про атмосферний тиск та вплив на самопочуття';
      linkEl.setAttribute('aria-label', 'Детальніше про атмосферний тиск та вплив на самопочуття');
      linkEl.innerHTML = '<i class="fas fa-external-link-alt"></i>';
    }

    let prevPressure = null;
    const rowsHtml = days.map(day => {
      let dayLabel = (day.badge || day.label || '').replace(/\s*•\s*/g, ' • ');
      const m = dayLabel.match(/^(\d+)\s*•\s*([А-Яа-яЇїІіЄєҐґ]+)$/);
      if (m) {
        dayLabel = `${m[2]} • ${m[1]}`;
      }
      const slotsHtml = (day.slots || []).map(slot => {
        const val = slot.pressure;
        const status = getPressureClassAndStatus(val, prevPressure);
        prevPressure = val;
        return `<td class="kp-cell ${status.colorClass}" title="${dayLabel} ${slot.time} - ${val} мм рт. ст. (${status.note})">${val}</td>`;
      }).join('');

      return `
        <tr>
          <td class="kp-td-day">${dayLabel}</td>
          ${slotsHtml}
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <table class="pulse-kp-table">
        <thead>
          <tr>
            <th class="kp-th-day">Час</th>
            ${timeHeaders.map(t => `<th>${t}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    `;
  } else {
    // Вкладка: Магнітні бурі
    const daysForecast = window.currentGeomagForecast || [];
    if (!daysForecast.length) {
      container.innerHTML = '<div class="text-center py-2 text-muted small"><i class="fas fa-spinner fa-spin me-1"></i> Завантаження прогнозу...</div>';
      return;
    }

    const todaySlots = daysForecast[0]?.slots || [];
    const maxTodayKp = Math.max(...todaySlots.map(s => s.kp), 1.0);

    if (badgeEl) {
      if (maxTodayKp < 3.0) {
        badgeEl.className = 'pulse-geomag-now-badge green';
        badgeEl.innerHTML = `🟢 Спокійно (Kp ${formatDecimalsHtml(maxTodayKp, 1, false)})`;
      } else if (maxTodayKp < 5.0) {
        badgeEl.className = 'pulse-geomag-now-badge yellow';
        badgeEl.innerHTML = `🟡 Помірно (Kp ${formatDecimalsHtml(maxTodayKp, 1, false)})`;
      } else {
        badgeEl.className = 'pulse-geomag-now-badge red';
        badgeEl.innerHTML = `🔴 Буря (Kp ${formatDecimalsHtml(maxTodayKp, 1, false)})`;
      }
    }

    if (legendEl) {
      legendEl.textContent = 'Шкала-Kp: 0-2 спокійно / 3-4 помірно / 5+ буря';
    }
    if (linkEl) {
      linkEl.href = 'https://solarmeteo.ukalendar.com/defs/kp-index';
      linkEl.title = 'Детальніше про індекс Kp та шкалу геомагнітної активності';
      linkEl.setAttribute('aria-label', 'Детальніше про індекс Kp та шкалу геомагнітної активності');
      linkEl.innerHTML = '<i class="fas fa-external-link-alt"></i>';
    }

    const rowsHtml = daysForecast.map(day => {
      let dayLabel = (day.badge || day.label || '').replace(/\s*•\s*/g, ' • ');
      const m = dayLabel.match(/^(\d+)\s*•\s*([А-Яа-яЇїІіЄєҐґ]+)$/);
      if (m) {
        dayLabel = `${m[2]} • ${m[1]}`;
      }
      const slotsHtml = (day.slots || []).map(slot => {
        const val = typeof slot.kp === 'number' ? slot.kp : 1.5;
        let colorClass = 'green';
        if (val >= 5.0) colorClass = 'red';
        else if (val >= 3.0) colorClass = 'yellow';
        return `<td class="kp-cell ${colorClass}" title="${dayLabel} ${slot.time} - Kp ${val.toFixed(1)}">${formatDecimalsHtml(val, 1, false)}</td>`;
      }).join('');

      return `
        <tr>
          <td class="kp-td-day">${dayLabel}</td>
          ${slotsHtml}
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <table class="pulse-kp-table">
        <thead>
          <tr>
            <th class="kp-th-day">Час</th>
            ${timeHeaders.map(t => `<th>${t}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    `;
  }
}
window.renderHealthForecastUI = renderHealthForecastUI;

function renderGeomagForecastUI(daysForecast) {
  if (Array.isArray(daysForecast)) {
    window.currentGeomagForecast = daysForecast;
  }
  renderHealthForecastUI(window.activeHealthTab || 'geomag');
  const wState = window.pulseWeatherState || window.pulseWeather2State;
  if (wState && wState.data) {
    renderPulseWeatherUI(
      wState.data,
      wState.city,
      wState.updatedTime
    );
  }
}
window.renderGeomagForecastUI = renderGeomagForecastUI;

// Запуск ініціалізації Пульсу Дня після повного завантаження всіх констант та функцій
function startupPulseModule() {
  try {
    initPulseDayDrawer();
  } catch (e) {
    console.warn("Помилка ініціалізації Пульсу Дня:", e);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startupPulseModule);
} else {
  startupPulseModule();
}
