#!/usr/bin/env python3
"""Clear an old Multiple Choice mistake notice when Next question is clicked.

Run from the Ancient Language Trainer repository root:
    python3 tools/apply-multiple-choice-message-reset.py

This guarded patch edits only assets/app.js. It is safe to run twice and
refuses to edit source code whose answer-review handler is unfamiliar.
"""
from pathlib import Path
import sys

APP = Path('assets/app.js')
BEFORE = '''        if(st!==quizState||!st.answerLock)return;
        st.answerLock=false;
        st.index++;
        showChoiceQuestion(st);'''
AFTER = '''        if(st!==quizState||!st.answerLock)return;
        st.answerLock=false;
        st.index++;
        msg('');
        showChoiceQuestion(st);'''


def main():
    if not APP.is_file():
        sys.exit('ERROR: Run this from the repository root; assets/app.js was not found.')
    src = APP.read_text(encoding='utf-8')
    if 'quiz-answer-review' not in src or "'Next question'" not in src:
        sys.exit('ERROR: The existing Multiple Choice answer-reveal feature was not found. No changes made.')
    if src.count(AFTER) == 1 and BEFORE not in src:
        print('PASS: The stale Multiple Choice notice is already cleared. No changes made.')
        return
    if src.count(BEFORE) != 1 or AFTER in src:
        sys.exit('ERROR: Unexpected Multiple Choice Next question handler. No changes made.')
    # Restrict the edit to the answer review callback, not any other question flow.
    review = src.index("var next=create('button','primary quiz-next-question','Next question');")
    start = src.index(BEFORE)
    stop = src.index('      choices.appendChild(next);', review)
    if not (review < start < stop):
        sys.exit('ERROR: Match is outside the expected answer review callback. No changes made.')
    APP.write_text(src.replace(BEFORE, AFTER, 1), encoding='utf-8')
    print('PASS: Next question clears the previous mistake notice.')
    print('Only assets/app.js was modified. Scores, images, and other games are unchanged.')


if __name__ == '__main__':
    main()
