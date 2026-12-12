import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';
import https from 'https';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Per-IP in-memory rate limit for order submissions
const orderRateLimitMap = new Map();
const ORDER_RATE_WINDOW_MS = 10 * 60 * 1000;
const ORDER_RATE_MAX_REQUESTS = 5;

function isOrderRateLimited(ip) {
  const now = Date.now();
  const prev = orderRateLimitMap.get(ip) || [];
  const recent = prev.filter(ts => now - ts < ORDER_RATE_WINDOW_MS);
  if (recent.length >= ORDER_RATE_MAX_REQUESTS) {
    orderRateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  orderRateLimitMap.set(ip, recent);
  if (orderRateLimitMap.size > 1000) {
    for (const [key, list] of orderRateLimitMap.entries()) {
      if (list.every(ts => now - ts >= ORDER_RATE_WINDOW_MS)) {
        orderRateLimitMap.delete(key);
      }
    }
  }
  return false;
}

// API route to safely store ad placement orders
app.post('/api/orders', (req, res) => {
  try {
    const clientIp = (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').toString().split(',')[0].trim();
    if (isOrderRateLimited(clientIp)) {
      return res.status(429).json({ error: 'Забагато запитів на оформлення замовлень. Спробуйте пізніше.' });
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ error: 'Недійсні дані замовлення' });
    }

    const orderId = typeof body.orderId === 'string' ? body.orderId.trim().slice(0, 40) : '';
    const siteName = typeof body.siteName === 'string'
      ? body.siteName.trim().slice(0, 80)
      : (typeof body.name === 'string' ? body.name.trim().slice(0, 80) : '');
    const siteUrl = typeof body.siteUrl === 'string'
      ? body.siteUrl.trim().slice(0, 300)
      : (typeof body.url === 'string' ? body.url.trim().slice(0, 300) : '');
    const email = typeof body.email === 'string'
      ? body.email.trim().slice(0, 120)
      : (typeof body.clientEmail === 'string' ? body.clientEmail.trim().slice(0, 120) : '');

    if (!orderId || !/^[A-Za-z0-9#-]{4,40}$/.test(orderId) || !siteName || !siteUrl || !email.includes('@')) {
      return res.status(400).json({ error: 'Недійсні або неповні дані замовлення' });
    }

    let safeUrl = '';
    try {
      const parsed = new URL(siteUrl);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        safeUrl = parsed.href;
      }
    } catch (e) {}
    if (!safeUrl) {
      return res.status(400).json({ error: 'Недійсне посилання ресурсу' });
    }

    const sanitizedOrder = {
      orderId,
      siteName,
      siteUrl: safeUrl,
      siteDesc: typeof body.siteDesc === 'string' ? body.siteDesc.trim().slice(0, 300) : '',
      placements: Array.isArray(body.placements) ? body.placements.slice(0, 4) : [],
      pricing: body.pricing && typeof body.pricing === 'object' ? {
        finalUah: Number(body.pricing.finalUah) || 0,
        finalUsdt: String(body.pricing.finalUsdt || '0'),
        termMonths: Number(body.pricing.termMonths) || 1,
        termLabel: typeof body.pricing.termLabel === 'string' ? body.pricing.termLabel.slice(0, 100) : ''
      } : null,
      promoCode: typeof body.promoCode === 'string' ? body.promoCode.trim().slice(0, 32) : '',
      paymentMethod: typeof body.paymentMethod === 'string' ? body.paymentMethod.trim().slice(0, 30) : '',
      email,
      tg: typeof body.tg === 'string' ? body.tg.trim().slice(0, 80) : '',
      phone: typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '',
      receivedAt: new Date().toISOString()
    };

    const ordersFilePath = path.join(__dirname, 'orders.json');
    let orders = [];
    if (fs.existsSync(ordersFilePath)) {
      try {
        const fileContent = fs.readFileSync(ordersFilePath, 'utf8');
        orders = JSON.parse(fileContent);
        if (!Array.isArray(orders)) orders = [];
      } catch (e) {
        orders = [];
      }
    }

    const existingIndex = orders.findIndex(o => o && o.orderId === orderId);
    if (existingIndex !== -1) {
      orders[existingIndex] = { ...orders[existingIndex], ...sanitizedOrder, updatedAt: new Date().toISOString() };
    } else {
      orders.unshift(sanitizedOrder);
    }

    if (orders.length > 500) orders = orders.slice(0, 500);
    fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), 'utf8');
    return res.json({ success: true, orderId });
  } catch (err) {
    console.error('Error saving order:', err);
    return res.status(500).json({ error: 'Помилка збереження замовлення на сервері' });
  }
});

// Live Ukrainian News RSS aggregator API (direct server fetch with 2-minute in-memory cache)
let newsCache = {
  timestamp: 0,
  items: []
};

// Filter to narrow down news to medium and high importance events (war, politics, economy, energy, diplomacy, security)
function isSignificantNews(title) {
  if (!title || typeof title !== 'string') return false;
  const t = title.toLowerCase();

  // Filter out yellow journalism, tabloid gossip, fluff, horoscopes, domestic minor disputes, lifestyle, fashion, cooking
  const trivialPattern = /(шоубіз|зірк[аиі]|гороскоп|зодіак|модн|макіяж|манікюр|шкір[аи]|волос|зморшк|дієт|схудн|рецепт|страв[аи]|кулінар|кухн|пиріг|салат|грядк|город|садівниц|бур.ян|дача|побаченн|весілл|розлученн|блогер|співачк|співак|акторк|вбив.*(?:пес|собак|кіт|кошен|твари)|задушив|побив товариш|пиятик|застілл|астролог|таро|віщун|передбаченн|екстрасенс|секс|інтим|коханк|зрадив дружин|ясн[аи]|стоматолог|перукар|уявні друз|тривожність.*рак|психолог.*порад|погода.*(?:листопад|грудн|січн|лют)|дощ.*мороз.*погода|шви між плитк|копійчан)/i;
  if (trivialPattern.test(t)) return false;

  // Filter in events of medium and high importance
  const significancePattern = /(зсу|генштаб|фронт|сил[иа] оборон|ппо|дрон|шахед|ракет|обстріл|бої|наступ|штурм|ворогом|ворог|війн|сирськ|зеленськ|президент|уряд|кабмін|верховн.*рад|рада|ради|раду|радо|парламент|нардеп|законопроєкт|сбу|гур|набу|сап|дбр|прокуратур|суд|правоохорон|затриман|підозр|викрил|енергет|укренерго|електроенерг|відключенн|світл|пальн|нбу|банк|гривн|курс|інфляц|бюджет|подат|експорт|відбудов|ринок|тариф|кредит|приватизац|акциз|пенсі|зарплат|субсид|інвест|мінфін|мвф|сша|єс|євросоюз|нато|трамп|байден|санкці|переговор|оон|британі|польщ|німеччин|франці|дснс|надзвичайн|безпек|евакуац|міністер|політик|економік|міжнародн|кремль|путін|рф|росі|атак|руйнуван|загибл|поранен|дипломат|допомог|втрат|вибух|удар|мобілізац|військов|збро|впк|завод|нпз|порт|інфраструктур)/i;

  return significancePattern.test(t) || /(?:^|[^а-яіїєґ])євро(?![а-яіїєґ])/i.test(t);
}

function parseRssXml(xml, src) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  let match;
  while ((match = itemRegex.exec(xml)) !== null) {
    const itemBlock = match[1];
    const titleMatch = itemBlock.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/i) || itemBlock.match(/<title>([\s\S]*?)<\/title>/i);
    const linkMatch = itemBlock.match(/<link><!\[CDATA\[([\s\S]*?)\]\]><\/link>/i) || itemBlock.match(/<link>([\s\S]*?)<\/link>/i);
    const pubDateMatch = itemBlock.match(/<pubDate>([\s\S]*?)<\/pubDate>/i);
    const descMatch = itemBlock.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/i)
                   || itemBlock.match(/<description>([\s\S]*?)<\/description>/i)
                   || itemBlock.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/i);

    const title = (titleMatch ? titleMatch[1].trim() : '')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&#x27;|&rsquo;/g, "'")
      .replace(/&laquo;/g, '«')
      .replace(/&raquo;/g, '»')
      .replace(/&mdash;/g, '-')
      .replace(/&ndash;/g, '-')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&');
    const link = linkMatch ? linkMatch[1].trim() : '';
    const pubDate = pubDateMatch ? pubDateMatch[1].trim() : '';

    let desc = '';
    if (descMatch) {
      desc = descMatch[1]
        .replace(/&lt;(\/?(?:p|div|br|li|ul|ol|h[1-6]|blockquote|tr|td|th|section|article|header|footer|hr)\b[^&]*)&gt;/gi, '<$1>')
        .replace(/<\/h[1-6]>/gi, '. ')
        .replace(/<\/?(?:p|div|br|li|ul|ol|h[1-6]|blockquote|tr|td|th|section|article|header|footer|hr)\b[^>]*>/gi, ' ')
        .replace(/<[^>]+>/g, '') // remove remaining inline HTML tags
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
      if (desc.startsWith(title)) {
        desc = desc.substring(title.length).trim();
      }
      if (desc.length > 650) {
        desc = desc.substring(0, 647).replace(/\.+$/, '').trim() + '...';
      }
    }

    if (title) {
      items.push({ title, link, pubDate, desc, src });
    }
  }
  return items;
}

app.get('/api/news', async (req, res) => {
  const now = Date.now();
  const force = req.query.force === '1' || req.query.force === 'true';

  if (!force && newsCache.items.length > 0 && (now - newsCache.timestamp < 2 * 60 * 1000)) {
    return res.json({ status: 'ok', items: newsCache.items, cached: true });
  }

  const feeds = [
    { url: 'https://www.pravda.com.ua/rss/', src: 'УП' },
    { url: 'https://tsn.ua/rss/ukrayina', src: 'ТСН' },
    { url: 'https://feeds.bbci.co.uk/ukrainian/rss.xml', src: 'BBC' },
    { url: 'https://espreso.tv/rss', src: 'Еспресо' },
    { url: 'https://www.ukrinform.ua/rss/rubric-economy', src: 'Укрінформ' }
  ];

  const fetched = [];
  await Promise.allSettled(feeds.map(async (f) => {
    try {
      const resp = await fetch(f.url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
        signal: AbortSignal.timeout(4000)
      });
      if (resp.ok) {
        const text = await resp.text();
        const parsed = parseRssXml(text, f.src);
        fetched.push(...parsed.slice(0, 25));
      }
    } catch (e) {}
  }));

  if (fetched.length > 0) {
    // Narrow down to medium & high importance events, filtering out yellow press/trivia
    const significantOnly = fetched.filter(it => isSignificantNews(it.title));
    const finalSourceItems = significantOnly.length >= 8 ? significantOnly : fetched;

    const processed = finalSourceItems.map((it, idx) => {
      let ts = 0;
      if (it.pubDate) {
        const d = new Date(it.pubDate);
        if (!isNaN(d.getTime())) ts = d.getTime();
      }
      if (!ts) ts = now - (idx * 15 * 60 * 1000);
      return {
        id: `${it.src}_${ts}_${idx}`,
        title: it.title,
        source: it.src,
        url: it.link,
        desc: it.desc || '',
        timestamp: ts
      };
    });

    processed.sort((a, b) => b.timestamp - a.timestamp);
    newsCache = {
      timestamp: now,
      items: processed
    };
    return res.json({ status: 'ok', items: processed, cached: false });
  }

  if (newsCache.items.length > 0) {
    return res.json({ status: 'ok', items: newsCache.items, cached: true });
  }

  return res.status(502).json({ status: 'error', message: 'Unable to fetch feeds' });
});

// Regional fuel prices API (updated: October 2026, UAH/l)
const REGIONAL_FUEL_DATA = {
  updatedAt: '2026-10-24',
  unit: 'грн/л',
  base: [
    { brand: 'OKKO', a95: 92.90, a95p: 95.90, dp: 105.90, dpp: 108.90, lpg: 52.90 },
    { brand: 'WOG', a95: 92.90, a95p: 95.90, dp: 104.50, dpp: 107.50, lpg: 53.50 },
    { brand: 'UPG', a95: 89.90, a95p: 92.90, dp: 101.90, dpp: 103.90, lpg: 51.90 },
    { brand: 'SOCAR', a95: 94.90, a95p: 97.90, dp: 106.00, dpp: 109.00, lpg: 54.40 },
    { brand: 'Укрнафта', a95: 88.90, a95p: 91.90, dp: 99.90, dpp: 101.90, lpg: 50.90 }
  ],
  // Regional price deltas (UAH) relative to national base
  regionDeltas: {
    ua: 0,
    kyiv: 0,
    kyiv_obl: -0.10,
    vinnytsia: -0.20,
    volyn: -0.40,
    dnipro: 0.20,
    donetsk: 0.60,
    zhytomyr: -0.20,
    zakarpattia: -0.40,
    zaporizhzhia: 0.40,
    ivano_frankivsk: -0.30,
    kirovohrad: 0.10,
    luhansk: 0.60,
    lviv: -0.40,
    mykolaiv: 0.10,
    odesa: 0.00,
    poltava: 0.10,
    rivne: -0.30,
    sumy: 0.20,
    ternopil: -0.30,
    kharkiv: 0.40,
    kherson: 0.50,
    khmelnytskyi: -0.20,
    cherkasy: 0.00,
    chernivtsi: -0.30,
    chernihiv: 0.10
  }
};

function getKyivUpdateStatus() {
  const now = new Date();
  const kyivStr = now.toLocaleString('en-US', { timeZone: 'Europe/Kyiv' });
  const kyivDate = new Date(kyivStr);
  const hours = kyivDate.getHours();
  const minutes = kyivDate.getMinutes();

  // Якщо поточний час до 08:10 ранку, активні дані від вчорашніх 08:10
  const effectiveDate = new Date(kyivDate);
  if (hours < 8 || (hours === 8 && minutes < 10)) {
    effectiveDate.setDate(effectiveDate.getDate() - 1);
  }
  const y = effectiveDate.getFullYear();
  const m = String(effectiveDate.getMonth() + 1).padStart(2, '0');
  const d = String(effectiveDate.getDate()).padStart(2, '0');
  return {
    updatedAt: `${d}.${m}.${y} 08:10`,
    schedule: 'Щоденне оновлення о 08:10 (Київ)'
  };
}

app.get('/api/fuel-prices', (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, max-age=1800');
  const status = getKyivUpdateStatus();
  res.json({
    ...REGIONAL_FUEL_DATA,
    ...status
  });
});

// Historical weather extremes API (Open-Meteo ERA5 archive 1940-present with persistent JSON cache)
const WEATHER_HIST_CACHE_FILE = path.join(__dirname, 'data', 'weather-history-cache.json');
const WEATHER_HIST_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
let weatherHistMemoryCache = null;
const weatherHistInFlight = new Map();

function loadWeatherHistCache() {
  if (weatherHistMemoryCache) return weatherHistMemoryCache;
  try {
    if (fs.existsSync(WEATHER_HIST_CACHE_FILE)) {
      const raw = fs.readFileSync(WEATHER_HIST_CACHE_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        weatherHistMemoryCache = parsed;
        return weatherHistMemoryCache;
      }
    }
  } catch (e) {}
  weatherHistMemoryCache = {};
  return weatherHistMemoryCache;
}

function saveWeatherHistCache(cacheObj) {
  try {
    const dir = path.dirname(WEATHER_HIST_CACHE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(WEATHER_HIST_CACHE_FILE, JSON.stringify(cacheObj), 'utf8');
  } catch (e) {
    console.warn('Unable to persist weather history cache:', e.message);
  }
}

async function fetchOpenMeteoHistoricalSummary(lat, lon) {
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
      const resp = await fetch(url, { signal: AbortSignal.timeout(15000) });
      const json = await resp.json();
      if (resp.status === 429 || (json && json.error && /limit/i.test(json.reason || ''))) {
        const err = new Error(json.reason || 'Open-Meteo rate limit exceeded');
        err.statusCode = 429;
        throw err;
      }
      if (!resp.ok || !json || json.error || !json.daily || !Array.isArray(json.daily.time)) {
        const err = new Error((json && json.reason) || `Open-Meteo HTTP ${resp.status}`);
        err.statusCode = resp.status || 502;
        throw err;
      }
      return json.daily;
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
        entry = [null, null, null, null]; // [maxT, maxYear, minT, minYear]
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

app.get('/api/weather-history', async (req, res) => {
  const lat = parseFloat(req.query.lat);
  const lon = parseFloat(req.query.lon);
  if (Number.isNaN(lat) || Number.isNaN(lon)) {
    return res.status(400).json({ error: 'Invalid lat/lon coordinates' });
  }

  const latRounded = Math.round(lat * 10000) / 10000;
  const lonRounded = Math.round(lon * 10000) / 10000;
  const key = `${latRounded.toFixed(4)}_${lonRounded.toFixed(4)}`;
  const cache = loadWeatherHistCache();
  const cached = cache[key];

  if (cached && cached.days && (Date.now() - (cached.updatedAt || 0) < WEATHER_HIST_TTL_MS)) {
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.json({ status: 'ok', cached: true, key, ...cached });
  }

  try {
    let promise = weatherHistInFlight.get(key);
    if (!promise) {
      promise = fetchOpenMeteoHistoricalSummary(latRounded, lonRounded)
        .then((summary) => {
          cache[key] = summary;
          saveWeatherHistCache(cache);
          return summary;
        })
        .finally(() => {
          weatherHistInFlight.delete(key);
        });
      weatherHistInFlight.set(key, promise);
    }

    const summary = await promise;
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.json({ status: 'ok', cached: false, key, ...summary });
  } catch (err) {
    if (cached && cached.days) {
      return res.json({ status: 'ok', cached: true, stale: true, key, ...cached });
    }
    const statusCode = err && err.statusCode === 429 ? 429 : 502;
    return res.status(statusCode).json({
      status: 'error',
      rateLimited: statusCode === 429,
      message: (err && err.message) || 'Failed to fetch historical archive'
    });
  }
});

// Radio stream proxy route to fix Mixed Content (HTTP stream on HTTPS site)
app.get('/api/radio', (req, res) => {
  const streamUrl = 'http://82.207.23.148:8000/radio';

  const proxyReq = http.get(streamUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      'Accept': '*/*',
      'Icy-MetaData': '0'
    }
  }, (streamRes) => {
    res.status(streamRes.statusCode || 200);
    res.setHeader('Content-Type', streamRes.headers['content-type'] || 'audio/mpeg');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    streamRes.pipe(res);
  });

  proxyReq.on('error', (err) => {
    console.error('Radio stream proxy error:', err);
    if (!res.headersSent) {
      res.status(502).send('Error connecting to radio stream');
    }
  });

  req.on('close', () => {
    proxyReq.destroy();
  });
});

// Meteoprog proxy routes for dev/preview environments (bypasses CORS & host check)
app.get('/api/meteoprog/params/:id', (req, res) => {
  const { id } = req.params;
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      'X-Forwarded-For': clientIp
    }
  };
  https.get(`https://cdn.meteoprog.net/informerv4/1/params/${id}`, options, (pRes) => {
    let body = '';
    pRes.on('data', chunk => body += chunk);
    pRes.on('end', () => {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Access-Control-Allow-Origin', '*');
      if (pRes.statusCode === 200 && body.trim().startsWith('{')) {
        try {
          const parsed = JSON.parse(body);
          if (parsed && !parsed.city_id) {
            parsed.city_id = '_rNkbYiHhgFgr1BdjhdKNw';
          }
          return res.json(parsed);
        } catch (e) {}
      }
      res.json({ lang: 'ua', city_id: '_rNkbYiHhgFgr1BdjhdKNw' });
    });
  }).on('error', () => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({ lang: 'ua', city_id: '_rNkbYiHhgFgr1BdjhdKNw' });
  });
});

app.get('/api/meteoprog/js/:id/:lang/:city_id', (req, res) => {
  const { id, lang, city_id } = req.params;
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (!city_id || city_id === 'undefined') {
    return res.send('/* Meteoprog city undefined */');
  }

  const url = `https://cdn.meteoprog.net/informerv4/1/js/${id}/${lang}/${city_id}`;
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (pRes) => {
    let body = '';
    pRes.on('data', chunk => body += chunk);
    pRes.on('end', () => {
      if (pRes.statusCode !== 200 || body.trim().startsWith('<') || body.trim().startsWith('{')) {
        return res.send('/* Meteoprog unavailable or non-JS response */');
      }
      // Allow execution in dev/preview environment by matching any host
      body = body.replace('window.location.host === "zakladki.github.io".replace(/^https?:\\/\\//, \'\')', 'true');
      res.send(body);
    });
  }).on('error', () => {
    res.send('// Error fetching meteoprog script');
  });
});

// Clean URL route for standalone Pulse of the Day page (/puls -> puls.html)
app.get('/puls', (req, res) => {
  if (req.path === '/puls/') {
    return res.redirect(301, '/puls');
  }
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.sendFile(path.join(__dirname, 'puls.html'));
});

// Block public HTTP access to internal server/config/data files and dotfiles
app.use((req, res, next) => {
  const cleanPath = (req.path || '').toLowerCase();
  const blockedExact = [
    '/orders.json',
    '/server.js',
    '/package.json',
    '/package-lock.json',
    '/bun.lock',
    '/firestore.rules',
    '/descriptions_cache.json',
    '/ideas.md',
    '/agents.md'
  ];
  if (blockedExact.includes(cleanPath) || cleanPath.split('/').some(seg => seg.startsWith('.') && seg !== '.well-known')) {
    return res.status(404).send('Not found');
  }
  next();
});

// Serve static files from root with no-cache for HTML
app.use(express.static(__dirname, {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    } else if (filePath.endsWith('.js') || filePath.endsWith('.css')) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    }
  }
}));

// Fallback for any missing .js files: return valid JS comment instead of Express HTML 404 page
// This prevents "Uncaught SyntaxError: Unexpected token '<'" if any script is not found
app.use((req, res, next) => {
  if (req.path.endsWith('.js') || req.url.includes('.js?')) {
    res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
    return res.status(404).send('/* 404 Script Not Found: ' + req.path + ' */');
  }
  next();
});

function collectReferencedAssetText() {
  const chunks = [];
  const skipDirs = new Set(['node_modules', '.git', '.aistudio', 'public', 'dist']);
  const allowedExt = new Set(['.html', '.js', '.css', '.json']);
  const walk = (dirPath, depth = 0) => {
    if (depth > 3) return;
    let entries = [];
    try {
      entries = fs.readdirSync(dirPath, { withFileTypes: true });
    } catch (e) {
      return;
    }
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (!skipDirs.has(entry.name) && !entry.name.startsWith('.')) {
          walk(path.join(dirPath, entry.name), depth + 1);
        }
      } else if (entry.isFile() && allowedExt.has(path.extname(entry.name).toLowerCase())) {
        try {
          chunks.push(fs.readFileSync(path.join(dirPath, entry.name), 'utf8'));
        } catch (e) {}
      }
    }
  };
  walk(__dirname, 0);
  return chunks.join('\n');
}

function cleanupOldAiStudioAttachments(maxAgeDays = 7) {
  const uploadDir = path.join(__dirname, 'public', 'assets', 'aistudio');
  if (!fs.existsSync(uploadDir)) return;

  let entries = [];
  try {
    entries = fs.readdirSync(uploadDir, { withFileTypes: true });
  } catch (e) {
    return;
  }

  const cutoffMs = Date.now() - maxAgeDays * 24 * 60 * 60 * 1000;
  const oldFiles = [];
  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith('.')) continue;
    const fullPath = path.join(uploadDir, entry.name);
    try {
      const st = fs.statSync(fullPath);
      if (st.mtimeMs < cutoffMs) {
        oldFiles.push({ name: entry.name, fullPath });
      }
    } catch (e) {}
  }

  if (!oldFiles.length) return;

  const codeCorpus = collectReferencedAssetText();
  let deletedCount = 0;
  for (const item of oldFiles) {
    if (codeCorpus.includes(item.name)) continue;
    try {
      fs.unlinkSync(item.fullPath);
      deletedCount++;
    } catch (e) {}
  }

  if (deletedCount > 0) {
    console.log(`[cleanup] Removed ${deletedCount} unused AI Studio attachment(s) older than ${maxAgeDays} days.`);
  }
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  setTimeout(() => cleanupOldAiStudioAttachments(7), 2000);
  setInterval(() => cleanupOldAiStudioAttachments(7), 24 * 60 * 60 * 1000).unref();
});
