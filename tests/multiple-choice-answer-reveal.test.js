/* Node.js-only regression test for v0.4 Multiple Choice wrong-answer review.
 * Uses the real quiz functions in app.js with a small fake DOM; no npm needed.
 */
'use strict';
var fs = require('fs'), vm = require('vm'), assert = require('assert');
var src = fs.readFileSync('assets/app.js', 'utf8');
var start = src.indexOf('  function choiceGame(mode) {');
var end = src.indexOf('  function startSpeed() {', start);
assert(start >= 0 && end > start, 'Quiz functions found');
var code = src.slice(start, end);

function element(tag, css, txt) {
  var n = {tag: tag, className: css || '', children: [], handlers: {}, attributes: {},
    text: txt || '', type: '', renderedSide: null};
  n.appendChild = function (child) { n.children.push(child); return child; };
  n.addEventListener = function (ev, fn) { n.handlers[ev] = fn; };
  n.setAttribute = function (key, value) { n.attributes[key] = value; };
  n.click = function () { if (n.handlers.click) n.handlers.click(); };
  return n;
}
function mock() {
  var ids = {}, messages = [], points = 0;
  ['quizQuestion','quizChoices','quizInfo','speedQuestion','speedChoices'].forEach(function (id) { ids[id] = element('div'); });
  var entries = [
    {id:'a', word:{type:'image',value:'data:image/png;base64,YQ=='}, answer:{type:'image',value:'data:image/png;base64,Yg=='}},
    {id:'b', word:{type:'text',value:'word B'}, answer:{type:'text',value:'meaning B'}},
    {id:'c', word:{type:'text',value:'word C'}, answer:{type:'text',value:'meaning C'}}
  ];
  var context = {
    quizState:null, speedState:null, speedTimer:null,
    studySet:function () {return entries.slice();},
    shuffle:function (a) {return a.slice();},
    el:function (id) { assert(ids[id], 'Expected element '+id); return ids[id]; },
    create:element,
    clear:function (n) {n.children = [];},
    renderFace:function (n, side) {n.renderedSide=side;},
    msg:function (txt) {messages.push(txt);},
    addPoints:function (count) {points+=count;}
  };
  vm.createContext(context);
  vm.runInContext(code, context);
  return {ids:ids,messages:messages,entries:entries,ctx:context,points:function(){return points;}};
}
function firstButton(root) {
  return root.children.filter(function (n) {return n.tag === 'button';})[0];
}
function checkReviewImages(root, expected) {
  assert.strictEqual(root.children.length, 2, 'Only review and Next button after mistake');
  var review = root.children[0];
  assert.strictEqual(review.className, 'quiz-answer-review');
  assert.strictEqual(review.attributes.role, 'status');
  var pair = review.children[1];
  assert.strictEqual(pair.className, 'quiz-answer-pair');
  var wordFace = pair.children[0].children[1];
  var answerFace = pair.children[1].children[1];
  assert.strictEqual(wordFace.renderedSide, expected.word, 'Exact word data reused');
  assert.strictEqual(answerFace.renderedSide, expected.answer, 'Exact answer data reused');
  assert.strictEqual(root.children[1].text, 'Next question');
}

var t = mock();
t.ctx.choiceGame('quiz');
assert.strictEqual(t.ctx.quizState.index,0);
assert.strictEqual(t.ids.quizChoices.children.length,3);
var wrong = t.ids.quizChoices.children[1];
wrong.click();
assert.strictEqual(t.ctx.quizState.index,0, 'Wrong answer does not skip ahead');
assert.strictEqual(t.ctx.quizState.answerLock,true, 'Cannot answer question twice');
assert.strictEqual(t.ctx.quizState.correct,0);
assert.strictEqual(t.points(),0, 'No points for wrong answer');
checkReviewImages(t.ids.quizChoices,t.entries[0]);
wrong.click();
assert.strictEqual(t.ctx.quizState.index,0, 'Stale repeated click cannot advance');
var next = firstButton(t.ids.quizChoices);
next.click();
assert.strictEqual(t.ctx.quizState.index,1, 'Next question advances once');
assert.strictEqual(t.ctx.quizState.answerLock,false);
assert.strictEqual(t.ids.quizChoices.children.length,3, 'Choices restored');
t.ids.quizChoices.children[0].click();
assert.strictEqual(t.ctx.quizState.index,2, 'Correct answer advances immediately');
assert.strictEqual(t.points(),10, 'Correct answer scores 10');
assert.strictEqual(t.ctx.quizState.correct,1);

// Review on the last question: Next leads to the normal finished screen.
t.ids.quizChoices.children[1].click();
checkReviewImages(t.ids.quizChoices,t.entries[2]);
firstButton(t.ids.quizChoices).click();
assert.strictEqual(t.ids.quizInfo.textContent, 'Complete');
assert(t.ids.quizQuestion.children[0].text.indexOf('Quiz complete! 1 of 3 correct.') >= 0);

// Restart while a review is on screen: an old Next callback must be harmless.
t.ctx.choiceGame('quiz');
t.ids.quizChoices.children[1].click();
var oldNext = firstButton(t.ids.quizChoices);
t.ctx.choiceGame('quiz');
oldNext.click();
assert.strictEqual(t.ctx.quizState.index,0, 'Stale Next cannot skip the restarted quiz');

// Speed Recognition stays in its original fast, auto-advance behavior.
t.ctx.choiceGame('speed');
t.ctx.speedTimer=12;
t.ids.speedChoices.children[1].click();
assert.strictEqual(t.ctx.speedState.index,1, 'Speed wrong answer still auto-advances');
assert.strictEqual(t.ids.speedChoices.children.length,3, 'No review step in Speed mode');

var css = fs.readFileSync('assets/style.css','utf8');
assert(css.indexOf('#quizChoices .quiz-answer-review')>=0,'Quiz feedback CSS present');
console.log('PASS: Multiple Choice mistake reveals original word/answer, pauses until Next; correct and Speed behavior unchanged; restart safe');
