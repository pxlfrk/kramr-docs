import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addBase } from '../plugins/base-path.mjs';
import dropDuplicateTitle from '../plugins/drop-duplicate-title.mjs';
import themeImages from '../plugins/theme-images.mjs';
import { resolveDocLink } from '../plugins/relative-doc-links.mjs';

const BASE = '/kramr-docs';
const SITE = 'https://example.org';

test("NFR-21: a relative link to another page becomes that page's route", () => {
  assert.equal(
    resolveDocLink('../features/index.md', 'user/getting-started/index.md'),
    '/docs/user/features/',
  );
  assert.equal(
    resolveDocLink('reverse-proxy.md#caddy', 'admin/installation/index.md'),
    '/docs/admin/installation/reverse-proxy/#caddy',
  );
});

test('NFR-21: links that are not relative Markdown links are left alone', () => {
  for (const url of [
    'https://example.org/a.md',
    '/docs/a.md',
    '#anchor',
    '../image.png',
    'mailto:a@b.c',
  ]) {
    assert.equal(resolveDocLink(url, 'user/a/index.md'), undefined, url);
  }
});

test('NFR-21: the base path is put in front of site links in attributes, JSON and scripts', () => {
  const input = [
    '<a href="/docs/user/faq/">x</a>',
    '<link href="/favicon.svg">',
    '<img src="/logo.svg">',
    '<a href="/">home</a>',
    '{"href":"/docs/a/","u":"/api/"}',
    "fetch('/docs/search.json')",
    '<meta http-equiv="refresh" content="0;url=/docs/user/x/">',
  ].join('\n');
  const out = addBase(input, BASE);
  assert.match(out, /href="\/kramr-docs\/docs\/user\/faq\/"/);
  assert.match(out, /href="\/kramr-docs\/favicon.svg"/);
  assert.match(out, /src="\/kramr-docs\/logo.svg"/);
  assert.match(out, /href="\/kramr-docs\/"/);
  assert.match(out, /"href":"\/kramr-docs\/docs\/a\/","u":"\/kramr-docs\/api\/"/);
  assert.match(out, /fetch\('\/kramr-docs\/docs\/search.json'\)/);
  assert.match(out, /url=\/kramr-docs\/docs\/user\/x\//);
});

test('NFR-21: rewriting twice does not add the base path twice', () => {
  const once = addBase('<a href="/docs/a/">x</a>', BASE);
  assert.equal(addBase(once, BASE), once);
});

test('NFR-21: absolute URLs built from the site address get the base path', () => {
  assert.equal(
    addBase(`[a](${SITE}/docs/user/a.md)`, BASE, SITE),
    `[a](${SITE}/kramr-docs/docs/user/a.md)`,
  );
});

test('NFR-21: an empty base path changes nothing', () => {
  const input = '<a href="/docs/a/">x</a>';
  assert.equal(addBase(input, '/'), input);
  assert.equal(addBase(input, ''), input);
});

function heading(depth, text) {
  return { type: 'heading', depth, children: [{ type: 'text', value: text }] };
}

function dropTitle(children, title) {
  const tree = { type: 'root', children };
  dropDuplicateTitle()(tree, { data: { astro: { frontmatter: { title } } } });
  return tree.children;
}

test('NFR-21: the first heading is dropped when it repeats the page title', () => {
  const body = { type: 'paragraph', children: [] };
  assert.deepEqual(dropTitle([heading(1, 'Erster Administrator'), body], 'Erster Administrator'), [
    body,
  ]);
});

test('NFR-21: a first heading that differs from the title, or is not an H1, stays', () => {
  const other = [heading(1, 'Etwas anderes')];
  assert.equal(dropTitle(other, 'Erster Administrator').length, 1);
  const section = [heading(2, 'Erster Administrator')];
  assert.equal(dropTitle(section, 'Erster Administrator').length, 1);
});

test('NFR-21: a light screenshot gets its dark one beside it, other images stay', () => {
  const image = (url) => ({ type: 'image', url, alt: 'What it shows' });
  const tree = {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        children: [image('./a-hell.webp'), image('./b-pdf.webp'), image('./logo.svg')],
      },
    ],
  };
  themeImages()(tree);

  assert.deepEqual(
    tree.children[0].children.map(({ url, alt, data }) => [url, alt, data?.hProperties.className]),
    [
      ['./a-hell.webp', 'What it shows', ['k-doc-img-light']],
      ['./a-dunkel.webp', '', ['k-doc-img-dark']],
      ['./b-pdf.webp', 'What it shows', undefined],
      ['./logo.svg', 'What it shows', undefined],
    ],
  );
});

test('NFR-21: a screenshot stays a paragraph the theme does not turn into a gallery', () => {
  const paragraph = (url) => ({ type: 'paragraph', children: [{ type: 'image', url, alt: 'x' }] });
  const tree = { type: 'root', children: [paragraph('./b-pdf.webp'), paragraph('./logo.svg')] };
  themeImages()(tree);

  assert.deepEqual(
    tree.children.map(({ type, data }) => [type, data?.hName]),
    [
      ['screenshot', 'p'],
      ['paragraph', undefined],
    ],
  );
});
