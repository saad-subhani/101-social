// Re-capture the authorized HireInfluence hiring-demo mirror.
// Usage: npm run mirror:capture
// Optional env: MIRROR_PAGES (newline-separated paths) overrides scripts/mirror/pages.txt.
// This overwrites src/mirror-pages and reuses/downloads files under public/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { optimizeMirrorHtml } from './optimize.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(process.argv[2] || process.cwd());
const OUT_PAGES = path.join(ROOT, 'src', 'mirror-pages');
const PUBLIC = path.join(ROOT, 'public');
const ORIGIN = 'https://hireinfluence.com';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';

const pageSource =
  process.env.MIRROR_PAGES || fs.readFileSync(path.join(HERE, 'pages.txt'), 'utf8');
const pagePaths = pageSource.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
if (!pagePaths.length) throw new Error('No pages');

const downloadedAssets = new Map(); // path -> {ok,status,size,type}
const assetQueue = new Set();

function absUrl(assetPath) {
  if (/^https?:/i.test(assetPath)) return assetPath;
  return ORIGIN + (assetPath.startsWith('/') ? assetPath : '/' + assetPath);
}
function safeLocalPath(u) {
  let p = u.replace(/^https?:\/\/[^/]+/i, '');
  const qi = p.indexOf('?'); if (qi >= 0) p = p.slice(0, qi);
  const hi = p.indexOf('#'); if (hi >= 0) p = p.slice(0, hi);
  try { p = decodeURIComponent(p); } catch {}
  return p;
}
function localFilePath(p) {
  return path.join(PUBLIC, safeLocalPath(p).replace(/^\/+/, ''));
}
function discoverAssets(html) {
  const found = new Set();
  const text = html.replace(/\\\//g, '/').replace(/&amp;/g, '&');
  const re = /(?:https?:\/\/(?:www\.)?hireinfluence\.com)?\/(?:wp-content|wp-includes|cf-fonts)\/[^\s"'<>\\]+/gi;
  const extRe = /\.(?:png|jpe?g|webp|gif|svg|ico|mp4|webm|mov|woff2?|ttf|otf|eot|css|js)(?:\?[^#]*)?(?:#.*)?$/i;
  for (let m of text.matchAll(re)) {
    let u = m[0].replace(/^https?:\/\/(?:www\.)?hireinfluence\.com/i, '');
    u = u.replace(/[)\]},;]+$/g, '');
    // Drop trailing HTML/JS punctuation that occasionally sticks to bare URLs.
    if (!extRe.test(u)) {
      const cut = u.search(/[?#]/);
      const base = cut >= 0 ? u.slice(0, cut) : u;
      if (!extRe.test(base)) continue;
    }
    if (u.includes('wp-json') || u.includes('xmlrpc') || u.includes('/feed/')) continue;
    // A URL ending in .js may have been followed by more JS punctuation; trim from query if needed.
    found.add(u);
  }
  return found;
}
async function fetchWithRetry(url, asBuffer = false, tries = 4) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 90000);
      const r = await fetch(url, { headers: { 'user-agent': UA, 'accept': '*/*' }, signal: ctrl.signal, redirect: 'follow' });
      clearTimeout(timer);
      if (!r.ok) { const err = new Error('HTTP ' + r.status + ' ' + url); err.status = r.status; throw err; }
      const buf = Buffer.from(await r.arrayBuffer());
      return asBuffer ? buf : buf.toString('utf8');
    } catch (e) {
      lastErr = e;
      if (e.status === 404) break;
      await new Promise(r => setTimeout(r, 800 * (i + 1)));
    }
  }
  throw lastErr;
}
async function processAsset(assetPath) {
  if (downloadedAssets.has(assetPath)) return;
  downloadedAssets.set(assetPath, { ok: false, status: 0, size: 0 });
  const dest = localFilePath(assetPath);
  const url = absUrl(assetPath);
  try {
    const exists = fs.existsSync(dest) && fs.statSync(dest).size > 0;
    let buf;
    if (exists) {
      buf = fs.readFileSync(dest);
    } else {
      buf = await fetchWithRetry(url, true);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
    }
    downloadedAssets.set(assetPath, { ok: true, status: 200, size: buf.length, cached: exists });
    // discover nested assets in CSS text
    const lower = dest.toLowerCase();
    if (lower.endsWith('.css')) {
      const nested = discoverAssets(buf.toString('utf8'));
      for (const n of nested) if (!downloadedAssets.has(n)) assetQueue.add(n);
    }
  } catch (e) {
    downloadedAssets.set(assetPath, { ok: false, status: e.status || 0, error: e.message });
    console.warn('ASSET FAIL', assetPath, e.message);
  }
}
async function runAssetQueue(concurrency = 6) {
  const workers = Array.from({ length: concurrency }, async () => {
    while (assetQueue.size) {
      const next = assetQueue.values().next().value;
      assetQueue.delete(next);
      await processAsset(next);
    }
  });
  await Promise.all(workers);
}
function rewriteHtml(html) {
  let s = html;
  // vendor swiper
  s = s.replace(/https?:?\/\/unpkg\.com\/swiper@10\.2\.0\/swiper-bundle\.min\.js/g, '/vendor/swiper-bundle.min.js');
  s = s.replace(/(['"])https?:\/\/unpkg\.com\/swiper@10\.2\.0\/swiper-bundle\.min\.js\1/g, '$1/vendor/swiper-bundle.min.js$1');
  // localize reCAPTCHA loader with a local-only badge shim (no Google requests)
  s = s.replace(/https:\/\/www\.google\.com\/recaptcha\/api\.js[^"']*/g, '/wp-content/plugins/gravityforms/js/recaptcha-local.js');
  // localize third-party editorial images that were archived into public/
  s = s.replace(/https:\/\/sfycdn\.speedsize\.com\/[^"']*?Always_use_this_image_of_jess_and_jenna_1_3\.jpg[^"']*/g, '/wp-content/uploads/external/refy-jess-hunt-jenna-meek.avif');
  s = s.replace(/https:\/\/www\.voice-swap\.ai\/_next\/image\?[^"']*/g, '/wp-content/uploads/external/voice-swap-vst.jpg');
  // site origin -> local
  s = s.replace(/https?:\/\/(?:www\.)?hireinfluence\.com/gi, '');
  s = s.replace(/\\\/\\\/(?:www\.)?hireinfluence\.com/gi, '');
  // remove analytics / tracking script blocks
  const dropMarkers = [
    'googletagmanager.com',
    'window.jitsu',
    'id="hi-attribution"',
    'clarity.ms',
    'pagead2.googlesyndication.com',
    'data-cfasync="false" src="/cdn-cgi/scripts/',
    '/cdn-cgi/scripts/5c5dd728/',
    'id="hi-click-id-capture"',
  ];
  s = s.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m, attrs, body) => {
    if (dropMarkers.some(k => (attrs + body).includes(k))) return '';
    return m;
  });
  s = s.replace(/<noscript>\s*<iframe[^>]*googletagmanager\.com[^>]*>\s*<\/iframe>\s*<\/noscript>/gi, '');
  // remove comments that referenced external trackers
  s = s.replace(/<!--\s*Google Tag Manager[\s\S]*?<!--\s*End Google Tag Manager\s*-->/gi, '');
  // canonical / alternate feeds should not point at the live site; make local or drop
  s = s.replace(/<link[^>]+(?:rel=["'](?:canonical|alternate|pingback|EditURI|https:\/\/api\.w\.org\/)["'])[^>]*>\s*/gi, '');
  // cookie plugin config public URL
  s = s.replace(/"(_publicURL|_assetsURL)":""/g, '"$1":""');
  // local performance overrides for the homepage scroll/rAF scripts
  s = optimizeMirrorHtml(s);
  return s;
}
async function crawlPage(routePath) {
  const key = routePath || '/';
  const html = await fetchWithRetry(ORIGIN + (key === '/' ? '/' : key));
  for (const a of discoverAssets(html)) if (!downloadedAssets.has(a)) assetQueue.add(a);
  const rewritten = rewriteHtml(html);
  let rel = key.replace(/^\/+/, '');
  if (rel === '' || rel.endsWith('/')) rel = rel + 'index.html';
  else if (!rel.endsWith('.html')) rel = rel + '/index.html';
  const dest = path.join(OUT_PAGES, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, rewritten, 'utf8');
  console.log('PAGE OK', key, '->', path.relative(ROOT, dest), html.length, '->', rewritten.length);
  return rewritten;
}

(async () => {
  fs.mkdirSync(OUT_PAGES, { recursive: true });
  // vendor swiper
  const swiperDest = path.join(PUBLIC, 'vendor', 'swiper-bundle.min.js');
  if (!fs.existsSync(swiperDest)) {
    fs.mkdirSync(path.dirname(swiperDest), { recursive: true });
    const buf = await fetchWithRetry('https://unpkg.com/swiper@10.2.0/swiper-bundle.min.js', true);
    fs.writeFileSync(swiperDest, buf);
    console.log('VENDOR swiper', buf.length);
  }
  let pageOk = 0, pageFail = 0;
  // fetch pages with modest concurrency, assets queued
  const concurrency = 4;
  let idx = 0;
  async function pageWorker() {
    while (idx < pagePaths.length) {
      const p = pagePaths[idx++];
      try { await crawlPage(p); pageOk++; }
      catch (e) { pageFail++; console.warn('PAGE FAIL', p, e.message); }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, pageWorker));
  console.log('Pages crawled', pageOk, 'failed', pageFail, 'asset refs', downloadedAssets.size + assetQueue.size);
  await runAssetQueue(6);
  const arr = [...downloadedAssets.entries()];
  const fails = arr.filter(([, v]) => !v.ok);
  const total = arr.filter(([, v]) => v.ok).reduce((a, [, v]) => a + v.size, 0);
  console.log('ASSETS', arr.length, 'ok', arr.length - fails.length, 'fail', fails.length, 'bytes', total);
  for (const [k, v] of fails) console.log('FAILED', k, v.status, v.error || '');
  fs.writeFileSync(path.join(ROOT, 'mirror-manifest.json'), JSON.stringify({ crawledAt: new Date().toISOString(), pages: pagePaths, assets: Object.fromEntries(arr) }, null, 2));
})().catch(e => { console.error(e); process.exit(1); });
