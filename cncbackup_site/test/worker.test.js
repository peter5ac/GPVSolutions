import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import worker from '../src/worker.js';

const HOST = 'https://cncbackup.gpvsolutions.org';
const files = new Set(['/index.html', '/support.html', '/privacy.html', '/site.css']);
const env = {
  ASSETS: {
    fetch: async (request) => {
      const { pathname } = new URL(request.url);
      return files.has(pathname) ? new Response(pathname) : new Response(null, { status: 404 });
    },
  },
};
const get = (url) => worker.fetch(new Request(url), env);

test('addresses that worked on GitHub Pages keep working, without redirects', async () => {
  for (const [path, file] of [
    ['/', '/index.html'], ['/index.html', '/index.html'],
    ['/support.html', '/support.html'], ['/support', '/support.html'],
    ['/privacy.html', '/privacy.html'], ['/privacy', '/privacy.html'],
    ['/site.css', '/site.css'], ['/?utm=x', '/index.html'],
  ]) {
    const res = await get(HOST + path);
    assert.equal(res.status, 200, path);
    assert.equal(await res.text(), file, path);
  }
});

test('unknown addresses are a readable 404', async () => {
  for (const path of ['/nope', '/nope.png', '/support/', '/wrangler.json']) {
    const res = await get(HOST + path);
    assert.equal(res.status, 404, path);
    assert.match(await res.text(), /not found/i, path);
  }
});

test('plain http goes to https, keeping path and query, cached for an hour', async () => {
  const res = await get('http://cncbackup.gpvsolutions.org/support.html?a=1');
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), HOST + '/support.html?a=1');
  assert.equal(res.headers.get('cache-control'), 'public, max-age=3600');
});

test('local preview is served, not redirected', async () => {
  assert.equal((await get('http://localhost:8788/')).status, 200);
});

test('config claims only the CNC Backup host', () => {
  const cfg = JSON.parse(readFileSync(new URL('../wrangler.json', import.meta.url)));
  assert.equal(cfg.name, 'cncbackup-site');
  assert.deepEqual(cfg.routes, [{ pattern: 'cncbackup.gpvsolutions.org/*', zone_name: 'gpvsolutions.org' }]);
  assert.deepEqual(cfg.assets, {
    directory: './public', binding: 'ASSETS', run_worker_first: true, html_handling: 'none',
  });
});
