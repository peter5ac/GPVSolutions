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
  for (const [slug, patterns] of Object.entries(need)) for (const p of patterns) assert.match(body[slug] ?? '', p, slug);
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

test('room key: every row enters its product and personal projects are marked', () => {
  const rows = Object.fromEntries([...html.matchAll(/<li class="k-([a-z0-9-]+)">([\s\S]*?)<\/li>/g)].map((m) => [m[1], m[2]]));
  assert.deepEqual(Object.keys(rows), Object.keys(links));
  for (const [slug, url] of Object.entries(links)) {
    assert.ok(rows[slug].includes(`href="${url}"`), slug);
    assert.match(rows[slug], /aria-label="Enter [^"]+">Enter/, slug);
  }
  assert.match(rows['ski-ability'], /personal project/i);
  assert.match(rows['lancer'], /unofficial personal project/i);
  assert.match(rows['cnc-backup'], /offline/i);
  assert.doesNotMatch(html, /key-aloud/, 'key rows share one frame; the read-aloud box belongs to descriptions');
});

test('tickets audience is theatre and dance schools, not school drama departments', () => {
  assert.doesNotMatch(html, /school theatres?\b|school theatre and dance|school show/i);
  assert.match(html, /theatre and dance schools/i);
});

test('hot seat screenshot is the one without a live camera background', () => {
  assert.match(body['hot-seat'], /src="\/images\/hot-seat-categories\.webp"/);
  assert.ok(!existsSync(new URL('../public/images/hot-seat-games.webp', import.meta.url)));
});

test('tickets link is described as a demo box office', () => {
  assert.match(body['tickets'], /demo box office/i);
  assert.doesNotMatch(body['tickets'], /live box office/i);
});

test('the two personal-project images share one shape so they line up', () => {
  const ratio = (slug) => {
    const [, w, h] = body[slug].match(/<img\b[^>]*width="(\d+)" height="(\d+)"/);
    return w / h;
  };
  assert.ok(Math.abs(ratio('ski-ability') - ratio('lancer')) < 0.02);
  for (const slug of ['ski-ability', 'lancer']) assert.match(body[slug], /handout--panel/, slug);
});

test('font license credits both fonts', () => {
  const license = read('fonts/OFL.txt');
  assert.match(license, /Copyright \d{4} The Jost Project Authors/);
  assert.match(license, /Copyright \d{4} The Sofia Sans Project Authors/);
});

test('cover and favicon show a twelve-sided die', () => {
  const die = html.match(/<svg class="die"[\s\S]*?<\/svg>/)[0];
  assert.match(die, />12<\/text>/);
  assert.doesNotMatch(die, />20<\/text>/);
  for (const svg of [die, read('favicon.svg')]) assert.match(svg, /data-die="d12"/);
});

test('link previews show the room map', () => {
  const meta = Object.fromEntries([...html.matchAll(/<meta property="(og:[a-z:_]+)" content="([^"]*)">/g)].map((m) => [m[1], m[2]]));
  assert.equal(meta['og:type'], 'website');
  assert.equal(meta['og:url'], 'https://www.gpvsolutions.org/');
  assert.equal(meta['og:title'], 'GPV Solutions');
  assert.ok(meta['og:description']);
  assert.equal(meta['og:image'], 'https://www.gpvsolutions.org/images/map-preview.png');
  assert.ok(meta['og:image:alt']);
  const png = readFileSync(new URL('../public/images/map-preview.png', import.meta.url));
  assert.equal(png.toString('ascii', 1, 4), 'PNG');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  assert.deepEqual([meta['og:image:width'], meta['og:image:height']], ['1200', '630']);
  assert.ok(png.length < 600_000, `${png.length} bytes`);
});
