'use strict'
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { test } = require('node:test')
const html = readFileSync('dist/index.html', 'utf8')

test('the standalone page embeds all game media and both font subsets', () => {
  for (const [mime, count] of [['image/webp', 9], ['audio/mp4', 1], ['font/woff2', 2]]) {
    assert.equal(html.split('data:' + mime + ';base64,').length - 1, count, mime)
  }
  assert.doesNotMatch(html, /<script[^>]*\bsrc=|media\/\w+\.(?:png|m4a)|bs_hub_skin/)
  assert.match(html, /const online=false;/)
})

test('the offline file carries the game and font notices', () => {
  for (const file of ['LICENSE', 'NOTICE.md', 'assets/fonts/MaShan-OFL.txt', 'assets/fonts/WenKai-OFL.txt']) {
    assert.ok(html.includes(readFileSync(file, 'utf8')), file)
  }
})
