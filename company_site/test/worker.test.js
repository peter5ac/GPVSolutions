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

test('plain http on www goes to https, keeping path and query', async () => {
  const res = await get('http://www.gpvsolutions.org/a?b=1');
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), 'https://www.gpvsolutions.org/a?b=1');
});

test('redirects are cached for an hour, so a rollback takes effect', async () => {
  for (const url of ['https://gpvsolutions.org/', 'http://www.gpvsolutions.org/']) {
    assert.equal((await get(url)).headers.get('cache-control'), 'public, max-age=3600', url);
  }
});

test('local preview never redirects to the live site', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
  assert.equal(pkg.scripts.dev, 'wrangler dev --local-upstream localhost:8787 --port 8787');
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
