/* GPL-3.0-or-later. Run: node tests/study-selection.test.js */
'use strict';
var assert=require('assert');
var core=require('../assets/alt-study-selection.js');
var entries=[
  {id:'a',language:'Biblical Hebrew',textbook:'Primer A',chapter:'Chapter 17'},
  {id:'b',language:'Biblical Hebrew',textbook:'Primer A',chapter:'Chapter 4'},
  {id:'c',language:'Biblical Hebrew',textbook:'Primer A',chapter:'Chapter 17'},
  {id:'d',language:'Biblical Hebrew',textbook:'Primer B',chapter:'Chapter 17'},
  {id:'e',language:'Greek',textbook:'Primer A',chapter:'Chapter 17'}
];
var g=core.groups(entries);
assert.strictEqual(g.length,4);
assert.deepStrictEqual(g.map(function(x){return x.chapter+' ('+x.textbook+')';}),
  ['Chapter 4 (Primer A)','Chapter 17 (Primer A)','Chapter 17 (Primer B)','Chapter 17 (Primer A)']);
assert.strictEqual(core.filtered(entries,'all',{}).length,5);
assert.strictEqual(core.filtered(entries,'custom',{}).length,0);
var chosen={};chosen[core.key(entries[0])]=true;
assert.deepStrictEqual(core.filtered(entries,'custom',chosen).map(function(e){return e.id;}),['a','c']);
assert.notStrictEqual(core.key(entries[0]),core.key(entries[3]));
assert.notStrictEqual(core.key(entries[0]),core.key(entries[4]));
assert.strictEqual(core.key({language:'a|b',textbook:'c',chapter:'d'}),core.key({language:'a|b',textbook:'c',chapter:'d'}));
assert.notStrictEqual(core.key({language:'a|b',textbook:'c',chapter:'d'}),core.key({language:'a',textbook:'b|c',chapter:'d'}));
console.log('PASS: chapter grouping, multiple selection, same chapter in different textbooks, session-only filtering');
