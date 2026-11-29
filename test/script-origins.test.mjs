import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { foreignScripts } from '../scripts/script-origins.mjs';

test('NFR-21: the public site loads scripts only from its own origin and the analytics host', () => {
  assert.deepEqual(foreignScripts('<script src="/x.js"></script>'), []);
  assert.deepEqual(
    foreignScripts('<script defer src="https://umami.achimkraemer.com/script.js"></script>'),
    [],
  );
  assert.deepEqual(foreignScripts('<script src="https://cdn.example/x.js"></script>'), [
    'https://cdn.example/x.js',
  ]);
  assert.deepEqual(foreignScripts('<script src="//cdn.example/x.js"></script>'), [
    '//cdn.example/x.js',
  ]);
  assert.deepEqual(foreignScripts('<script>window.a = 1</script>'), []);
  assert.deepEqual(
    foreignScripts('<script src="https://umami.achimkraemer.com.evil.example/s.js"></script>'),
    ['https://umami.achimkraemer.com.evil.example/s.js'],
  );
});

test('NFR-21: the scripts of theme.config.json come from the allowed origins', () => {
  const config = JSON.parse(readFileSync(new URL('../theme.config.json', import.meta.url), 'utf8'));
  const scripts = (config.head ?? []).filter((entry) => entry.tag === 'script' && entry.attrs?.src);
  assert.ok(scripts.length > 0, 'the config still loads the analytics script');
  for (const entry of scripts) {
    assert.deepEqual(foreignScripts(`<script src="${entry.attrs.src}"></script>`), []);
  }
});
