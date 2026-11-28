# GPVSolutions Company Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A one-page site at `www.gpvsolutions.org` that briefly explains six GPV Solutions products and links to each.

**Architecture:** Static HTML and CSS in `public/`, served by a dedicated Cloudflare Worker. The Worker redirects the apex host to `www` and passes everything else to static assets. Two exact-host routes take those hosts from the ticketing catch-all.

**Tech Stack:** HTML, CSS, Cloudflare Workers static assets, Wrangler 4, Node's built-in test runner (`node:test`). No framework, no build step.

**Spec:** `docs/superpowers/specs/2026-11-28-company-site-design.md`

All paths are relative to `company_site/`.

## Global Constraints

- Product order and links, exactly:
  1. `cnc-backup` → `https://cncbackup.gpvsolutions.org`
  2. `tickets` → `https://tickets.gpvsolutions.org`
  3. `hot-seat` → `https://apps.apple.com/us/app/hot-seat-for-kids/id6800447666`
  4. `practice-911` → `https://911.gpvsolutions.org`
  5. `ski-ability` → `https://ski.gpvsolutions.org`
  6. `lancer` → `https://lancer.gpvsolutions.org`
- One page. No contact form, blog, pricing, analytics or subpages (a 404 page is allowed).
- WCAG AA contrast, keyboard-operable, readable on phone and desktop.
- No invented claims, customers or testimonials. No fabricated product images. No images with identifiable people.
- Do not name the school shown on the tickets site, or reuse its photos or show data.
- Footer reads "GPV Solutions LLC". "Industrial Software Systems" does not appear.
- Routes are `routes` entries ending `/*` in zone `gpvsolutions.org`, never `custom_domain`. No wildcard or `/api` route is added, edited or removed. Nothing in `~/git/tickets` changes.
- No commits unless the owner asks (the repository is public). This overrides the usual commit step.
- Deploying needs the owner's go-ahead at the time.

## Review Focus

1. Apex link with a path and query: redirects to the same path and query on `www` (Task 1).
2. Any host other than the apex (`www`, `localhost`, `*.workers.dev`): serves the site, never redirects, so no loop (Task 1).
3. Unknown path on `www`, such as an old ticket link: a 404 status with a page linking home, not the home page as 200 (Tasks 1 and 2).
4. 360px-wide phone: no horizontal scroll, every product link comfortably tappable (Task 2).
5. Images or scripts blocked: all six products, descriptions and links still readable (Task 2).

---

### Task 1: Worker and routing

**Files:**
- Create: `package.json`, `.gitignore`, `wrangler.json`, `src/worker.js`, `public/index.html` (placeholder with `<title>GPV Solutions</title>`), `public/404.html` (placeholder)
- Test: `test/worker.test.js`

**Interfaces:**
- Produces: default export of `src/worker.js`, `{ fetch(request: Request, env: { ASSETS: { fetch(request: Request): Promise<Response> } }): Promise<Response> }`; `npm test` runs `node --test`; `npm run dev` runs `wrangler dev`; `npm run deploy` runs `wrangler deploy`.

- [ ] **Step 1: Set up the package**

`package.json`: `"private": true`, `"type": "module"`, the three scripts above. Run `npm install -D wrangler@^4`. `.gitignore`: `node_modules/`, `.wrangler/`.

- [ ] **Step 2: Write the failing tests** in `test/worker.test.js`

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker from '../src/worker.js';

const env = { ASSETS: { fetch: async () => new Response('asset', { status: 200 }) } };
const get = (url) => worker.fetch(new Request(url), env);

test('apex redirects to www, keeping path and query', async () => {
  for (const [from, to] of [
    ['https://gpvsolutions.org/', 'https://www.gpvsolutions.org/'],
    ['https://gpvsolutions.org/a/b?c=1&d=2', 'https://www.gpvsolutions.org/a/b?c=1&d=2'],
    ['http://gpvsolutions.org/site.css', 'https://www.gpvsolutions.org/site.css'],
    ['https://gpvsolutions.org//evil.example', 'https://www.gpvsolutions.org//evil.example'],
  ]) {
    const res = await get(from);
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get('location'), to);
  }
});

test('other hosts get assets, never a redirect', async () => {
  for (const url of ['https://www.gpvsolutions.org/', 'http://localhost:8787/', 'https://company-site.example.workers.dev/']) {
    const res = await get(url);
    assert.equal(res.status, 200, url);
    assert.equal(await res.text(), 'asset');
  }
});

test('config claims exactly the two named hosts', () => {
  const cfg = JSON.parse(readFileSync(new URL('../wrangler.json', import.meta.url)));
  assert.equal(cfg.name, 'company-site');
  assert.deepEqual(cfg.routes, [
    { pattern: 'www.gpvsolutions.org/*', zone_name: 'gpvsolutions.org' },
    { pattern: 'gpvsolutions.org/*', zone_name: 'gpvsolutions.org' },
  ]);
  assert.deepEqual(cfg.assets, {
    directory: './public', binding: 'ASSETS', run_worker_first: true, not_found_handling: '404-page',
  });
});
```

- [ ] **Step 3: Run** `npm test`. Expected: FAIL, cannot find `src/worker.js`.

- [ ] **Step 4: Implement** `src/worker.js` and `wrangler.json`

Set the target URL's `protocol` and `hostname` on a `URL` object, so a path starting `//` cannot change the host. `wrangler.json`: `main` `src/worker.js`, `compatibility_date` `2026-11-01`, plus the values the test asserts. Add the two placeholder pages.

- [ ] **Step 5: Run** `npm test`. Expected: 3 pass.

- [ ] **Step 6: Check 404 handling locally**

Run `npm run dev` in the background, then `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8787/nope` and the same for `/`. Expected: `404`, then `200`. Stop the server.

---

### Task 2: The page

**Files:**
- Create: `PRODUCT.md`, `DESIGN.md`, `public/site.css`, `public/images/*`, `public/fonts/*` (if the design uses a webfont, self-hosted)
- Modify: `public/index.html`, `public/404.html`
- Test: `test/site.test.js`

**Interfaces:**
- Consumes: `public/` served by Task 1.
- Produces: one `<article data-product="<slug>">` per product, not nested, slugs as in Global Constraints.

- [ ] **Step 1: Write the failing tests** in `test/site.test.js`

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (name) => readFileSync(new URL(`../public/${name}`, import.meta.url), 'utf8');
const html = read('index.html');
const articles = [...html.matchAll(/<article\b[^>]*data-product="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
const body = Object.fromEntries(articles.map((m) => [m[1], m[2]]));
const links = {
  'cnc-backup': 'https://cncbackup.gpvsolutions.org',
  'tickets': 'https://tickets.gpvsolutions.org',
  'hot-seat': 'https://apps.apple.com/us/app/hot-seat-for-kids/id6800447666',
  'practice-911': 'https://911.gpvsolutions.org',
  'ski-ability': 'https://ski.gpvsolutions.org',
  'lancer': 'https://lancer.gpvsolutions.org',
};

test('six products, in order, each with its link', () => {
  assert.deepEqual(articles.map((m) => m[1]), Object.keys(links));
  for (const [slug, url] of Object.entries(links)) assert.ok(body[slug].includes(`href="${url}"`), slug);
});

test('required facts and labels', () => {
  const need = {
    'cnc-backup': [/SharePoint/, /Google Drive/, /Dropbox/, /offline/i],
    'tickets': [/reserved/i, /theatre/i, /dance/i],
    'hot-seat': [/free/i, /4\+/],
    'practice-911': [/no real call/i],
    'ski-ability': [/personal project/i],
    'lancer': [/AI-generated/i, /unofficial/i, /personal project/i],
  };
  for (const [slug, patterns] of Object.entries(need)) for (const p of patterns) assert.match(body[slug], p, slug);
  assert.match(html, /GPV Solutions LLC/);
  assert.match(html, /<title>GPV Solutions/);
});

test('excluded content', () => {
  for (const page of [html, read('404.html')]) {
    assert.doesNotMatch(page, /Industrial Software Systems|\/\/backup\.gpvsolutions|boxoffice/i);
    assert.doesNotMatch(page, /<form\b|<script\b[^>]*src="https?:/i);
  }
});

test('local references exist and images have alt text', () => {
  for (const name of ['index.html', '404.html']) {
    const page = read(name);
    for (const [, ref] of page.matchAll(/(?:src|href)="(?!https?:|#|mailto:|data:)([^"#?]+)/g)) {
      const path = ref.replace(/^\//, '') || 'index.html';
      assert.ok(existsSync(new URL(`../public/${path}`, import.meta.url)), `${name}: ${ref}`);
    }
    for (const [img] of page.matchAll(/<img\b[^>]*>/g)) assert.match(img, /\balt="/, img);
  }
});

test('404 page links home', () => {
  assert.match(read('404.html'), /href="\/"/);
});
```

- [ ] **Step 2: Run** `npm test`. Expected: the new product tests FAIL on the placeholder page.

- [ ] **Step 3: Choose the visual direction with the owner**

Use the `impeccable:impeccable` skill: `init` (writes `PRODUCT.md`, seeded from the spec), then its new-work flow. **Stop until the owner has chosen a direction.** The parent folder's navy-and-blue CNC Backup design is not binding here.

- [ ] **Step 4: Build the page** following that direction and the skill's craft floor

Asset URLs are root-relative or relative to `public/`. All content is in the HTML. Gather product facts from each project's `PRODUCT.md` or README; images come from the live sites or App Store listings, filtered by Global Constraints.

- [ ] **Step 5: Run** `npm test`. Expected: all pass.

- [ ] **Step 6: Verify in a browser** (`npm run dev`), at 360px and 1440px

Expected: no horizontal scroll; each product link at least 44px tall; tab order follows product order with visible focus; with images and JavaScript off, all six entries remain readable; text meets AA contrast. Run the impeccable detector once over `public/`, fix findings in one batch, then run its finish review and write `DESIGN.md`.

---

### Task 3: Deploy

**Files:** none created. Outward-facing: changes what `www` and the apex serve.

**Interfaces:**
- Consumes: `npm run deploy` from Task 1, the tested site from Task 2.

- [ ] **Step 1: Owner checks the live routes**

In the Cloudflare dashboard, zone `gpvsolutions.org` → Workers Routes: confirm no existing route uses `www.gpvsolutions.org/*` or `gpvsolutions.org/*`, and that apex and `www` DNS records are proxied. Ask whether any printed or emailed link points at either host. In the Stripe dashboard (live and test), confirm no webhook endpoint uses apex or `www`: Stripe does not follow redirects, and `/api/*` answers on both hosts today. Confirm no uptime monitor or other API caller uses them. Stop if anything does.

- [ ] **Step 2: Record a baseline**

For `/` and `/api/_health` on `tickets.gpvsolutions.org`, `review.gpvsolutions.org` and one school domain the owner names, save status code and page title or body to the session scratchpad. Also record `/api/_health` on apex and `www` (it may change; report what it becomes).

- [ ] **Step 3: Get the owner's go-ahead, then run** `npm test && npm run deploy`

Expected: tests pass; Wrangler lists both routes.

- [ ] **Step 4: Verify live**

| Request | Expected |
|---|---|
| `https://www.gpvsolutions.org/` | 200, title starts `GPV Solutions` |
| `https://gpvsolutions.org/a?b=1` | 301 to `https://www.gpvsolutions.org/a?b=1` |
| `https://www.gpvsolutions.org/nope` | 404 |
| Each baseline URL | Same as Step 2 |
| Each of the six product links | 200 with its own title: `CNC Backup \| GPV Solutions`, `Tickets`, `Practice 911`, `Ski-Ability`, `Lancer Campaign Comic`; the App Store link, 200 |
| `/site.css`, `/fonts/jost.woff2`, `/images/cnc-upload.webp` on `www` | 200 with a matching content type |

If any baseline differs, or any `www` or apex check fails, roll back by removing the two `company-site` routes in the dashboard, confirm the baseline returns, and report.
