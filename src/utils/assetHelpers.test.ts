import test from 'node:test';
import assert from 'node:assert/strict';
import { LOGO_ASSETS } from '../data/assets';
import {
  buildAiPrompt,
  buildManifestJson,
  buildSnippet,
  filterAssets,
  formatBytesPtBR,
  getNextAssetIndex,
  getTotalBytes,
  resolvePublicUrl,
  toPngFileName,
} from './assetHelpers';

test('formatBytesPtBR formats bytes and kilobytes with Brazilian decimal comma', () => {
  assert.equal(formatBytesPtBR(0), '0 B');
  assert.equal(formatBytesPtBR(512), '512 B');
  assert.equal(formatBytesPtBR(85989), '84,0 KB');
  assert.equal(formatBytesPtBR(63528), '62,0 KB');
  assert.equal(formatBytesPtBR(149517), '146,0 KB');
});

test('getTotalBytes sums asset byte sizes accurately', () => {
  assert.equal(getTotalBytes(LOGO_ASSETS), 85989 + 63528);
});

test('filterAssets returns expected subsets by orientation', () => {
  assert.equal(filterAssets(LOGO_ASSETS, 'all').length, 2);
  const horizontal = filterAssets(LOGO_ASSETS, 'horizontal');
  assert.equal(horizontal.length, 1);
  assert.equal(horizontal[0].id, 'rcx-horizontal');

  const square = filterAssets(LOGO_ASSETS, 'square');
  assert.equal(square.length, 1);
  assert.equal(square[0].id, 'rcx-quadrada');
});

test('resolvePublicUrl normalizes trailing and leading slashes', () => {
  assert.equal(
    resolvePublicUrl('https://exemplo.github.io/', '/assets/aistudio/a.jpg'),
    'https://exemplo.github.io/assets/aistudio/a.jpg',
  );
  assert.equal(
    resolvePublicUrl('https://exemplo.github.io', 'assets/aistudio/a.jpg'),
    'https://exemplo.github.io/assets/aistudio/a.jpg',
  );
  assert.equal(resolvePublicUrl('', '/assets.json'), '/assets.json');
});

test('toPngFileName swaps extension to .png', () => {
  assert.equal(
    toPngFileName('rcx-instalacoes-logo-horizontal.jpg'),
    'rcx-instalacoes-logo-horizontal.png',
  );
});

test('buildSnippet generates valid url, markdown, html, and curl outputs', () => {
  const asset = LOGO_ASSETS[0];
  const origin = 'https://rcx.example';

  assert.equal(
    buildSnippet(asset, 'url', origin),
    `https://rcx.example${asset.path}`,
  );
  assert.equal(
    buildSnippet(asset, 'markdown', origin),
    `![${asset.alt}](https://rcx.example${asset.path})`,
  );
  assert.equal(
    buildSnippet(asset, 'html', origin),
    `<img src="https://rcx.example${asset.path}" alt="${asset.alt}" width="1264" height="843" />`,
  );
  assert.equal(
    buildSnippet(asset, 'curl', origin),
    `curl -L "https://rcx.example${asset.path}" -o "${asset.fileName}"`,
  );
});

test('buildAiPrompt includes direct links and manifest URLs', () => {
  const prompt = buildAiPrompt(LOGO_ASSETS, 'https://rcx.example');
  assert.match(prompt, /RCX Instalações/);
  assert.match(prompt, /1264x843/);
  assert.match(prompt, /1024x1024/);
  assert.match(prompt, /https:\/\/rcx\.example\/assets\.json/);
  assert.match(prompt, /https:\/\/rcx\.example\/llms\.txt/);
});

test('buildManifestJson outputs valid JSON with both assets', () => {
  const raw = buildManifestJson(LOGO_ASSETS, 'https://rcx.example');
  const parsed = JSON.parse(raw);
  assert.equal(parsed.brand, 'RCX Instalações');
  assert.equal(parsed.files.length, 2);
  assert.equal(parsed.files[0].url, `https://rcx.example${LOGO_ASSETS[0].path}`);
  assert.equal(parsed.files[1].sizeBytes, 63528);
});

test('getNextAssetIndex wraps smoothly forward and backward', () => {
  assert.equal(getNextAssetIndex(0, 1, 2), 1);
  assert.equal(getNextAssetIndex(1, 1, 2), 0);
  assert.equal(getNextAssetIndex(0, -1, 2), 1);
  assert.equal(getNextAssetIndex(0, 1, 0), 0);
});
