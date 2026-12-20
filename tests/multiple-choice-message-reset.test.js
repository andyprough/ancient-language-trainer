/* Test only the Multiple Choice notice reset after the wrong-answer review.
 * Uses the actual quiz functions with a tiny fake DOM; no npm required.
 */
'use strict';
var fs = require('fs'), vm = require('vm'), assert = require('assert');
var src = fs.readFileSync('assets/app.js', 'utf8');
var start = src.indexOf('  function choiceGame(mode) {');
var end = src.indexOf('  function startSpeed() {', start);
assert(start >= 0 && end > start, 'Quiz logic found');
var code = src.slice(start, end);

function element(tag, css, txt) {
  var n = {tag: tag, className: css || '', text: txt || '', children: [], handlers: {},
    renderedSide: null};
  n.appendChild = function (child) { n.children.push(child); return child; };
  n.addEventListener = function (event, callback) { n.handlers[event] = callback; };
  n.setAttribute = function () {};
  n.click = function () { if (n.handlers.click) n.handlers.click(); };
  return n;
}
var ids = {};
['quizQuestion','quizChoices','quizInfo','speedQuestion','speedChoices'].forEach(function(id) {
  ids[id] = element('div');
});
var entries = [
  {id:'a', word:{type:'text', value:'word A'}, answer:{type:'text', value:'answer A'}},
  {id:'b', word:{type:'text', value:'word B'}, answer:{type:'text', value:'answer B'}},
  {id:'c', word:{type:'text', value:'word C'}, answer:{type:'text', value:'answer C'}}
];
var notices = [];
var context = {
  quizState:null, speedState:null, speedTimer:null,
  studySet:function(){ return entries.slice(); },
  shuffle:function(arr){return arr.slice();},
  el:function(id){assert(ids[id], 'Known DOM element '+id); return ids[id];},
  create:element,
  clear:function(n){n.children=[];},
  renderFace:function(n, side){n.renderedSide=side;},
  msg:function(text){notices.push(text);},
  addPoints:function(){}
};
vm.createContext(context);
vm.runInContext(code, context);
context.choiceGame('quiz');
assert.strictEqual(ids.quizChoices.children.length, 3, 'Question offers three choices');
ids.quizChoices.children[1].click();
assert.strictEqual(notices[notices.length - 1],
  'Not quite. Review the correct word and definition, then choose Next question.',
  'Mistake notice displayed before review');
assert.strictEqual(context.quizState.index, 0, 'Review pauses on same question');
var next = ids.quizChoices.children[1];
assert.strictEqual(next.text, 'Next question', 'Next question button present');
next.click();
assert.strictEqual(context.quizState.index, 1, 'Next advances to new question');
assert.strictEqual(notices[notices.length - 1], '', 'Stale notice cleared when Next is clicked');
assert.strictEqual(ids.quizChoices.children.length, 3, 'Choices restored');
var noticeCount = notices.length;
ids.quizChoices.children[0].click();
assert.strictEqual(context.quizState.index, 2, 'Correct answer still advances immediately');
assert.strictEqual(notices.length, noticeCount + 1, 'Correct answer still gives its own feedback');
assert.strictEqual(notices[notices.length - 1], 'Correct! +10 points.');
console.log('PASS: Next question clears stale mistake notice; review and correct-answer flow preserved');
