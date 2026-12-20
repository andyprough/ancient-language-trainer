'use strict';
var fs = require('fs');
var vm = require('vm');
var assert = require('assert');
var html = fs.readFileSync('tools/screenshot-pair-helper.html', 'utf8');
var scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert(scriptMatch, 'inline helper script exists');
new vm.Script(scriptMatch[1]);

function extractFunction(name) {
  var start = html.indexOf('function ' + name + '(');
  assert(start >= 0, name + ' function exists');
  var open = html.indexOf('{', start), depth = 0, i, quote = '', escaped = false;
  for (i = open; i < html.length; i++) {
    var ch = html.charAt(i);
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = '';
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return html.slice(start, i + 1);
    }
  }
  throw new Error('Could not extract ' + name);
}

var sandbox = {};
vm.runInNewContext(extractFunction('appendManualPair') +
  '; this.appendManualPair = appendManualPair;', sandbox);
var pairs = [];
var first = sandbox.appendManualPair(pairs, 8);
var second = sandbox.appendManualPair(pairs, 9);
var third = sandbox.appendManualPair(pairs, 10);
assert.strictEqual(pairs.length, 3, 'each manual add appends a new pair');
assert.deepStrictEqual([first.id, second.id, third.id], [8, 9, 10]);
assert.strictEqual(pairs[0], first, 'first pair object is not replaced');
assert.strictEqual(pairs[1], second, 'second pair object is not replaced');
assert.strictEqual(pairs[2], third, 'third pair object is appended');
assert.strictEqual(first.side, 'manual');
assert.strictEqual(first.english, null);
assert.strictEqual(first.hebrew, null);
assert(html.indexOf('appendManualPair(pairs,nextPairId++)') >= 0,
  'Add another pair button uses the tested append function');

vm.runInNewContext(extractFunction('removeLeadingHeadingAnchor') +
  '; this.removeLeadingHeadingAnchor = removeLeadingHeadingAnchor;', sandbox);
var left = [
  { top: 292, bottom: 319, mid: 306 },
  { top: 359, bottom: 378, mid: 369 },
  { top: 414, bottom: 426, mid: 420 }
];
var right = [
  { top: 359, bottom: 378, mid: 368 },
  { top: 414, bottom: 426, mid: 420 }
];
var cleaned = sandbox.removeLeadingHeadingAnchor(left, right);
assert.strictEqual(cleaned.length, 2, 'unmatched Vocabulary heading anchor is removed');
assert.strictEqual(cleaned[0].mid, 369, 'first actual vocabulary row is retained');

assert(html.indexOf("Math.round(W*.05),Math.round(W*.32)") >= 0,
  'left-column English anchor band is present');
assert(html.indexOf("Math.round(W*.55),Math.round(W*.78)") >= 0,
  'right-column English anchor band is present');
assert(html.indexOf("id=\"endY\"") >= 0, 'vocabulary end control exists');
assert(html.indexOf("drawMode='hebrew'") >= 0,
  'manual crop advances from English to Hebrew');

console.log('PASS: helper syntax, Chapter 4 heading-anchor correction, stable manual pair appends, and start/end controls');
