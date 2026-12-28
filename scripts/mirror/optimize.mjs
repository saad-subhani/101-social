// Local performance overrides for the captured homepage's base64 inline scripts.
// These replace the reference's always-on rAF loops, per-frame layout reads and
// custom wheel-scroll hijack while preserving the same scroll-driven visuals.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PERF_DIR = path.join(HERE, 'perf');

const PATCHES = [
  {
    file: 'h3-scroll.js',
    marker: '/*hi-perf:h3-scroll*/',
    match: (code) =>
      code.includes('/*hi-perf:h3-scroll*/') ||
      (code.includes("/* trends-anchor-dec14b */") &&
        code.includes('function frame()') &&
        code.includes("window.addEventListener('scroll',onS")),
  },
  {
    file: 'h3-tick.js',
    marker: '/*hi-perf:h3-tick*/',
    match: (code) =>
      code.includes('/*hi-perf:h3-tick*/') ||
      (code.includes('function sizeH()') &&
        code.includes('requestAnimationFrame(tick)') &&
        code.includes('window.scrollTo(0,cur)')),
  },
  {
    file: 'h3-preview.js',
    marker: '/*hi-perf:h3-preview*/',
    match: (code) =>
      code.includes('/*hi-perf:h3-preview*/') ||
      (code.includes('function probe()') &&
        code.includes('document.elementFromPoint(x,y)')),
  },
  {
    file: 'h3-credit.js',
    marker: '/*hi-perf:h3-credit*/',
    match: (code) =>
      code.includes('/*hi-perf:h3-credit*/') ||
      (code.includes('function f(){if(img){if(!mob)') &&
        code.includes('requestAnimationFrame(f)}requestAnimationFrame(f)')),
  },
];

let cache = null;
function replacements() {
  if (!cache) {
    cache = PATCHES.map((patch) => {
      const code = fs.readFileSync(path.join(PERF_DIR, patch.file), 'utf8');
      // Keep inline scripts ASCII-safe like the captured originals.
      const ascii = code.replace(/[^\x00-\x7F]/g, (ch) =>
        '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'),
      );
      return { ...patch, replacement: Buffer.from(ascii, 'utf8').toString('base64') };
    });
  }
  return cache;
}

const MQR_SKEW_CSS =
  "#h3 .mqr span{display:inline-block;transform:skewX(var(--sk,0deg));transition:transform .1s linear}";
const MQR_SKEW_CSS_OPT =
  "#h3 .mqr span{display:inline-block}#h3 .mqr .hi-skew{display:inline-block;white-space:nowrap;transform:skewX(var(--sk,0deg));will-change:transform}";

export function optimizeMirrorCss(html) {
  // Skew the whole marquee row wrapper instead of every span. Animating a CSS
  // variable into 80+ transitioning text spans repainted the 12k-px rows on
  // every frame; one transformed wrapper stays on the compositor.
  return html.replace(MQR_SKEW_CSS, MQR_SKEW_CSS_OPT);
}

export function optimizeMirrorHtml(html) {
  html = optimizeMirrorCss(html);
  return html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (full, attrs, body) => {
    const encoded = body.match(/atob\("([A-Za-z0-9+/=]+)"\)/);
    if (!encoded) return full;
    let decoded = Buffer.from(encoded[1], 'base64').toString('utf8');
    try {
      decoded = decodeURIComponent(escape(decoded));
    } catch {
      // keep the plain atob result
    }
    const patch = replacements().find((candidate) => candidate.match(decoded));
    if (!patch) return full;
    return `<script${attrs}>${body.replace(encoded[0], `atob("${patch.replacement}")`)}</script>`;
  });
}
