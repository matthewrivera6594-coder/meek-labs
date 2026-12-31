import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const html = readFileSync('dist/index.html', 'utf8');
const references = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]);
for (const ref of references) {
  if (ref.startsWith('#')) assert.ok(html.includes('id="'+ref.slice(1)+'"'), 'Missing anchor '+ref);
  if (ref.startsWith('/')) {
    assert.ok(ref.startsWith('/meek-labs/'), 'Wrong Pages base: '+ref);
    const path = ref.slice('/meek-labs/'.length);
    assert.ok(existsSync('dist/'+(path || 'index.html')), 'Missing asset: '+ref);
  }
}
assert.ok(existsSync('dist/404.html'));
assert.ok(html.includes('Engineering'));
assert.ok(html.includes('Release pending'));
console.log('Build output: all local assets and anchors resolve; 404 present.');
