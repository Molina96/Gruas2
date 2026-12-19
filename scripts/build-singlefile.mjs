import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const publicOutPath = path.join(rootDir, 'public', 'jgruas-maravilla.html');

// Ensure no previous exported file is bundled back into dist before building
if (fs.existsSync(publicOutPath)) {
  fs.unlinkSync(publicOutPath);
}

// Build production bundle with Vite
execSync('npx vite build', { stdio: 'inherit', cwd: rootDir });

const indexHtmlPath = path.join(distDir, 'index.html');
let html = fs.readFileSync(indexHtmlPath, 'utf8');

// Collect all CSS files referenced in index.html and inline them
html = html.replace(
  /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](\/[^"']+)["'][^>]*\/?>/gi,
  (_match, href) => {
    const cssPath = path.join(distDir, href.replace(/^\//, ''));
    if (!fs.existsSync(cssPath)) {
      throw new Error(`Stylesheet not found: ${cssPath}`);
    }
    const css = fs.readFileSync(cssPath, 'utf8');
    return `<style>\n${css}\n</style>`;
  }
);

// Build map of local image URLs to base64 data URIs
const imageAssets = [
  '/assets/jgruas_logo.jpg',
  '/assets/jgruas_flota.jpg',
  '/assets/jgruas_frontal.jpg',
  '/assets/jgruas_lateral.jpg',
  '/assets/aistudio/IMG-20261207-WA0000_197325f6.jpg',
  '/src/assets/images/real_tow_motocicleta_1796672781806.jpg',
];

const mimeByExt = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

const dataUriMap = new Map();
for (const urlPath of imageAssets) {
  const fileInDist = path.join(distDir, urlPath.replace(/^\//, ''));
  const fileInRoot = path.join(rootDir, urlPath.replace(/^\//, ''));
  const target = fs.existsSync(fileInDist) ? fileInDist : fileInRoot;
  if (!fs.existsSync(target)) {
    throw new Error(`Missing image asset: ${urlPath}`);
  }
  const ext = path.extname(target).toLowerCase();
  const mime = mimeByExt[ext] || 'application/octet-stream';
  const base64 = fs.readFileSync(target).toString('base64');
  dataUriMap.set(urlPath, `data:${mime};base64,${base64}`);
}

// Store each base64 image once in a lookup table so repeated paths aren't duplicated
const assetTableJs = `window.__JGRUAS_ASSETS__=${JSON.stringify(Object.fromEntries(dataUriMap))};`;

// Inline JS bundle(s) as classic script at the end of body so file:// works cleanly
const inlineScripts = [];
html = html.replace(
  /<script\b[^>]*type=["']module["'][^>]*src=["'](\/[^"']+)["'][^>]*><\/script>/gi,
  (_match, src) => {
    const jsPath = path.join(distDir, src.replace(/^\//, ''));
    if (!fs.existsSync(jsPath)) {
      throw new Error(`Script not found: ${jsPath}`);
    }
    let js = fs.readFileSync(jsPath, 'utf8');
    // Replace quoted local image path literals with lookup into window.__JGRUAS_ASSETS__
    for (const assetUrl of dataUriMap.keys()) {
      const escaped = assetUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(["'\`])${escaped}\\1`, 'g');
      js = js.replace(re, () => `window.__JGRUAS_ASSETS__[${JSON.stringify(assetUrl)}]`);
    }
    // Avoid accidentally closing the <script> tag inside JS literals
    js = js.replace(/<\/script/gi, () => '<\\/script');
    inlineScripts.push(js);
    return '';
  }
);

// Remove modulepreload links if any
html = html.replace(/<link\b[^>]*rel=["']modulepreload["'][^>]*\/?>/gi, '');

// Also replace any image paths directly in HTML (before injecting the JS bundle)
for (const [assetUrl, dataUri] of dataUriMap.entries()) {
  html = html.split(assetUrl).join(dataUri);
}

// Inject standalone flag, deduplicated asset map, and inlined bundle right before </body>
const standaloneSnippet =
  `<script>window.__JGRUAS_STANDALONE__=true;${assetTableJs}</script>\n` +
  inlineScripts.map((code) => `<script>\n${code}\n</script>`).join('\n');

html = html.replace('</body>', () => `${standaloneSnippet}\n</body>`);

fs.mkdirSync(path.dirname(publicOutPath), { recursive: true });
fs.writeFileSync(publicOutPath, html, 'utf8');

const sizeKb = (fs.statSync(publicOutPath).size / 1024).toFixed(1);
console.log(`Single-file HTML written to ${publicOutPath} (${sizeKb} KB)`);
