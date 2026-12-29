import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SITE_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// The monorepo holds the single source; the generated repository only the staged copy.
const SOURCE = existsSync(join(SITE_ROOT, '..', 'docs', 'public'))
  ? join(SITE_ROOT, '..', 'docs', 'public')
  : join(SITE_ROOT, 'content', 'docs');

function pageSlugs(audience) {
  const slugs = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.md')) {
        slugs.push(
          relative(SOURCE, path)
            .replace(/\.md$/, '')
            .replace(/\/index$/, ''),
        );
      }
    }
  };
  walk(join(SOURCE, audience));
  return slugs.sort();
}

function groupedSlugs(section) {
  return section.items.flatMap((group) => group.items);
}

const config = JSON.parse(readFileSync(join(SITE_ROOT, 'theme.config.json'), 'utf8'));

// The user and operator sections list their pages by hand, in groups; a new page
// that is missing there would be built but never reachable from the sidebar.
for (const [index, audience] of [
  [0, 'user'],
  [1, 'admin'],
]) {
  test(`NFR-21: every ${audience} page is in exactly one sidebar group`, () => {
    const listed = groupedSlugs(config.docsNav[index]);
    assert.deepEqual([...listed].sort(), pageSlugs(audience));
    assert.equal(new Set(listed).size, listed.length, 'a page is listed twice');
  });
}
