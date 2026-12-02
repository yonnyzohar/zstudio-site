/**
 * Post-build prerender script.
 *
 * After `vite build`, this script:
 *  1. Starts `vite preview` on a local port
 *  2. Visits each marketing route with a headless browser
 *  3. Writes the fully-rendered HTML to dist/<route>/index.html
 *
 * Result: GitHub Pages serves real, crawlable HTML for every route listed
 * below — no JavaScript required for bots to read the page content.
 *
 * Routes intentionally excluded (auth/dashboard/payment):
 *   /login, /forgot-password, /reset-password,
 *   /dashboard, /payment-success, /payment-cancelled
 */

import puppeteer from 'puppeteer';
import { spawn } from 'child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const PORT = 4174; // use 4174 to avoid clashing with a running dev server
const BASE_URL = `http://localhost:${PORT}`;

/** Blog post routes, read from the slugs in src/releaseNotesData.ts. */
const RELEASE_NOTE_ROUTES = [
  ...readFileSync(join(ROOT, 'src', 'releaseNotesData.ts'), 'utf8').matchAll(/slug:\s*'([^']+)'/g),
].map((m) => `/release-notes/${m[1]}`);

/** Marketing routes to pre-render (skip auth / private pages).
 *
 * IMPORTANT: '/' must be last. Vite preview falls back to dist/index.html
 * for unknown paths, so pre-rendering the home page last keeps the shell
 * clean (no baked-in home-page meta tags) while all other routes are visited.
 */
const ROUTES = [
  '/ai',
  '/contact',
  '/about',
  '/pricing',
  '/licensing',
  '/z-importer',
  '/z-importer/guide',
  '/z-importer/guide/getting-started',
  '/z-importer/guide/load-a-scene',
  '/z-importer/guide/buttons',
  '/z-importer/guide/toggles',
  '/z-importer/guide/sliders',
  '/z-importer/guide/scrollbars',
  '/z-importer/guide/states',
  '/z-importer/guide/text',
  '/z-importer/guide/animation',
  '/z-importer/guide/spawning',
  '/z-importer/guide/responsive',
  '/z-importer/guide/managing-scenes',
  '/z-importer/guide/ai-skills',
  '/z-importer/guide/troubleshooting',
  '/swf-importer',
  '/tutorials',
  '/demos',
  '/terms',
  '/privacy',
  '/release-notes',
  ...RELEASE_NOTE_ROUTES,
  '/', // home last — must stay at the end (see comment above)
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function startPreviewServer() {
  return spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

async function waitForServer(url, attempts = 40) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status === 404) return; // 404 still means server is up
    } catch {
      // not ready yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Preview server did not become ready at ${url}`);
}

function writeHtml(route, html) {
  const dir = route === '/' ? DIST : join(DIST, route);
  mkdirSync(dir, { recursive: true });
  const dest = join(dir, 'index.html');
  writeFileSync(dest, html, 'utf8');
  console.log(`  ✓  ${route}  →  dist${route === '/' ? '/index.html' : route + '/index.html'}`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function prerender() {
  console.log('\n🔍  Starting pre-render…\n');

  const server = startPreviewServer();

  // Capture server stderr for debugging without blocking
  server.stderr.on('data', (d) => {
    const msg = d.toString().trim();
    if (msg) process.stderr.write(`[preview] ${msg}\n`);
  });

  try {
    await waitForServer(BASE_URL);

    const browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      headless: true,
    });

    for (const route of ROUTES) {
      const page = await browser.newPage();

      // Suppress console noise from the page itself
      page.on('console', () => {});
      page.on('pageerror', () => {});

      await page.goto(`${BASE_URL}${route}`, {
        // 'load' (not 'networkidle0') because pages like Home embed
        // autoplaying YouTube iframes that keep making network requests
        // indefinitely, which would otherwise never let the page go idle.
        waitUntil: 'load',
        timeout: 30_000,
      });

      // Wait an extra tick for React to mount/render and for
      // react-helmet-async to flush <head> updates
      await new Promise((r) => setTimeout(r, 500));

      const html = await page.content();
      writeHtml(route, html);
      await page.close();
    }

    await browser.close();
    console.log('\n✅  Pre-render complete.\n');
  } finally {
    server.kill();
  }
}

prerender()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('\n❌  Pre-render failed:', err.message);
    process.exit(1);
  });
