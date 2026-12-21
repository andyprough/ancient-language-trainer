#!/usr/bin/env python3
"""Add a review-on-mistake step to Multiple Choice, without replacing other v0.4 code.

Use from the Ancient Language Trainer repository root:
    python3 tools/apply-multiple-choice-answer-reveal.py

Only modifies assets/app.js and assets/style.css.  Exits without editing if
existing quiz code is unfamiliar.  May be run again safely.
"""

from pathlib import Path
import sys

APP = Path('assets/app.js')
STYLE = Path('assets/style.css')
START = '\n  function submitChoice(st,target,choice) {'
END = '\n  function startSpeed() {'

INSERT_AFTER = "    if(st.mode==='speed'&&(!speedState||!speedTimer))return;"
INSERT_BLOCK = r'''
    if(st.mode==='quiz'&&target.id!==choice.id){
      // A quiz mistake pauses the question for one correct-answer review.
      // No score is awarded and the answer cannot be submitted twice.
      st.answerLock=true;
      msg('Not quite. Review the correct word and definition, then choose Next question.');
      var choices=el('quizChoices');
      clear(choices);
      var review=create('div','quiz-answer-review');
      review.setAttribute('role','status');
      review.appendChild(create('p','quiz-answer-heading','Correct answer:'));
      var pair=create('div','quiz-answer-pair');
      var word=create('div','quiz-answer-side');
      var answer=create('div','quiz-answer-side');
      word.appendChild(create('div','quiz-answer-label','Word / form'));
      answer.appendChild(create('div','quiz-answer-label','English definition / answer'));
      var wordFace=create('div','quiz-answer-face');
      var answerFace=create('div','quiz-answer-face');
      renderFace(wordFace,target.word,true);
      renderFace(answerFace,target.answer,true);
      word.appendChild(wordFace);
      answer.appendChild(answerFace);
      pair.appendChild(word);
      pair.appendChild(answer);
      review.appendChild(pair);
      choices.appendChild(review);
      var next=create('button','primary quiz-next-question','Next question');
      next.type='button';
      next.addEventListener('click',function(){
        if(st!==quizState||!st.answerLock)return;
        st.answerLock=false;
        st.index++;
        showChoiceQuestion(st);
      });
      choices.appendChild(next);
      return;
    }
'''

CSS_MARK = '/* v0.4 Multiple Choice: show the correct pair after a mistake. */'
CSS_APPEND = '''

/* v0.4 Multiple Choice: show the correct pair after a mistake. */
#quizChoices .quiz-answer-review {
  grid-column: 1 / -1;
  border: 2px solid #80ad8f;
  background: #f1faf4;
  border-radius: 5px;
  padding: 14px;
}
#quizChoices .quiz-answer-heading { font-size: 17px; font-weight: bold; margin: 0 0 10px; }
#quizChoices .quiz-answer-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
#quizChoices .quiz-answer-side { background: white; border: 1px solid #b7ccbf; padding: 12px; min-width: 0; }
#quizChoices .quiz-answer-label { color: #52675a; font-size: 13px; font-weight: bold; margin-bottom: 7px; }
#quizChoices .quiz-answer-face { min-height: 65px; display: flex; justify-content: center; align-items: center; font-size: 23px; text-align: center; overflow: hidden; }
#quizChoices .quiz-answer-face img { max-height: 155px; max-width: 100%; object-fit: contain; }
#quizChoices button.quiz-next-question {
  grid-column: 1 / -1;
  min-height: 48px;
  background: #205888;
  color: white;
  border-color: #164465;
}
#quizChoices button.quiz-next-question:hover,
#quizChoices button.quiz-next-question:focus { background: #164465; }
@media (max-width: 760px) {
  #quizChoices .quiz-answer-pair { grid-template-columns: 1fr; }
}
'''


def main():
    if not APP.is_file() or not STYLE.is_file():
        sys.exit('ERROR: Run from the Ancient Language Trainer repository root (assets/app.js and assets/style.css required).')
    app = APP.read_text(encoding='utf-8')
    css = STYLE.read_text(encoding='utf-8')
    if 'quiz-answer-review' in app:
        # Idempotent, but reject any partially/inconsistently applied variant.
        if "st.mode==='quiz'&&target.id!==choice.id" not in app:
            sys.exit('ERROR: Unrecognized existing quiz feedback. No files modified.')
        new_app = app
        app_changed = False
    else:
        if app.count(START) != 1 or app.count(END) != 1:
            sys.exit('ERROR: Expected quiz function was not found exactly once. No files modified.')
        start = app.index(START)
        end = app.index(END, start)
        original = app[start:end]
        expected = [
            'function submitChoice(st,target,choice)',
            'if(st.answerLock)return;',
            INSERT_AFTER,
            'if(target.id===choice.id)',
            'st.index++;showChoiceQuestion(st);'
        ]
        if not all(marker in original for marker in expected) or original.count('function ') != 1:
            sys.exit('ERROR: Multiple Choice handler differs from expected code. No files modified.')
        if original.count(INSERT_AFTER) != 1:
            sys.exit('ERROR: Could not find unique safe insertion point. No files modified.')
        # Insert only the new wrong-answer branch; keep all neighboring v0.4 code.
        modified_handler = original.replace(INSERT_AFTER, INSERT_AFTER + INSERT_BLOCK, 1)
        new_app = app[:start] + modified_handler + app[end:]
        app_changed = True
    css_changed = CSS_MARK not in css
    new_css = css + CSS_APPEND if css_changed else css
    if app_changed:
        APP.write_text(new_app, encoding='utf-8')
    if css_changed:
        STYLE.write_text(new_css, encoding='utf-8')
    if app_changed or css_changed:
        print('PASS: Multiple Choice correct-answer reveal installed. Other app code was preserved.')
    else:
        print('PASS: Multiple Choice correct-answer reveal was already installed; no changes made.')
    print('Modified files: assets/app.js, assets/style.css (when needed).')


if __name__ == '__main__':
    main()
