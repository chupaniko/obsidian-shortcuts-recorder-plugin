const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('the distribution loads as an Obsidian plugin and has consistent metadata', () => {
  const manifest = require('../dist/manifest.json');
  assert.deepEqual(manifest, require('../manifest.json'));
  assert.equal(manifest.version, require('../package.json').version);
  assert.equal(require('../versions.json')[manifest.version], manifest.minAppVersion);
  if (fs.existsSync('styles.css')) assert.deepEqual(fs.readFileSync('dist/styles.css'), fs.readFileSync('styles.css'));
  class Plugin {}
  const mod = {exports:{}};
  const api = {Plugin, Modal: class {}, ItemView: class {}, MarkdownRenderChild: class {}};
  vm.runInNewContext(fs.readFileSync('dist/main.js','utf8'), {
    module: mod, exports: mod.exports, require(id) { assert.equal(id,'obsidian'); return api; }, URL, URLSearchParams
  });
  const entry = mod.exports.default || mod.exports;
  assert.ok(entry.prototype instanceof Plugin);
  assert.equal(typeof entry.prototype.onload, 'function');
});
