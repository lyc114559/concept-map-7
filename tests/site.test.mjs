import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const htmlUrl = new URL('../index.html', import.meta.url);

test('site entry contains the complete three-step concept map', async () => {
  const html = await readFile(htmlUrl, 'utf8');

  assert.match(html, /<meta\s+charset=["']UTF-8["']/i);
  assert.match(html, /<title>三步拼一拼 · 信鸽和商队<\/title>/);
  assert.match(html, /<svg\b/i);
  assert.match(html, /id=["']playScene["']/);
  assert.match(html, /id=["']resetBtn["']/);
  assert.match(html, /id=["']toStage2["']/);
  assert.match(html, /id=["']toStage3["']/);
  assert.match(html, /id=["']reviewBtn["']/);
  assert.match(html, /<script>/i);
  assert.match(html, /@media\s*\(max-width:/);
});
