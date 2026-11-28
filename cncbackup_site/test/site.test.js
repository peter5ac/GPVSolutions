import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const pub = new URL('../public/', import.meta.url);
const read = (name) => readFileSync(new URL(name, pub), 'utf8');

test('every local file the pages and stylesheet use is published', () => {
  const refs = [];
  for (const page of ['index.html', 'support.html', 'privacy.html']) {
    for (const [, ref] of read(page).matchAll(/(?:src|href)="(?!https?:|#|mailto:|data:)([^"#?]+)/g)) refs.push(ref);
  }
  // Inline data: images contain their own url(#...) references, so drop them before scanning.
  const css = read('site.css').replace(/url\("data:[^"]*"\)/g, '');
  for (const [, ref] of css.matchAll(/url\(["']?([^"')]+)/g)) refs.push(ref);
  assert.ok(refs.length > 10);
  for (const ref of refs) assert.ok(existsSync(new URL(ref.replace(/^\//, ''), pub)), ref);
});

test('only site files are published', () => {
  assert.deepEqual(readdirSync(pub).sort(),
    ['contact.js', 'fonts', 'images', 'index.html', 'privacy.html', 'site.css', 'support.html']);
});
