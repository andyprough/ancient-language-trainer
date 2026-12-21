# v0.4 - Multiple Choice correct-answer review

This patch adds one behavior **only in Multiple Choice**: after a wrong answer,
show the original word/form and English-definition/answer sides together, and
wait for **Next question**. Both text and PNG image vocabulary are supported by
the application's existing `renderFace` function. The saved JSON format is
unchanged.

- Correct Multiple Choice answers still award 10 points and advance immediately.
- Incorrect answers award zero points; a double-click cannot score twice.
- **Next question** is required only after a mistake.
- Restarting the quiz clears a pending review.
- Speed Recognition remains exactly as it was (immediate next question).
- No new dependencies, network access, OCR, or browser storage.

## Install on the existing v0.4 laptop branch

```sh
cd ~/Projects/ancient-language-trainer
git branch --show-current
mkdir -p ~/alt-backups/v04-multiple-choice
cp assets/app.js assets/style.css ~/alt-backups/v04-multiple-choice/
unzip -o ~/Downloads/alt-v04-multiple-choice-answer-reveal.zip
python3 tools/apply-multiple-choice-answer-reveal.py
node tests/multiple-choice-answer-reveal.test.js
node tests/study-selection.test.js
node tests/screenshot-helper-regression.test.js
node tests/zip-reader.test.js
node tests/batch-import.test.js
git diff --check
```

Expected branch: `feature/v04-collection-management`. Do not commit until browser testing.
If there is an `ERROR:` message, the patch refused to modify the app. Do not
replace `assets/app.js` with an older file; send the error and current source.

## Pale Moon and Basilisk manual tests

1. Open `file:///home/ap/Projects/ancient-language-trainer/index.html`.
2. File -> Open collection JSON. Pick your private study collection.
3. Games -> Multiple Choice. Choose your chapter(s) and start.
4. Deliberately choose the wrong definition. The original Hebrew and English
   image pair should appear. The question must **not** advance automatically.
5. Choose **Next question**. Only then should the quiz advance.
6. Choose a correct definition. It should immediately advance and award points.
7. Restart while reviewing a wrong answer. The quiz should restart normally.
8. Open Speed Recognition; incorrect choices must still advance as before.
9. Confirm Vocabulary -> Browse still shows your whole collection, and your
   chapter-selection controls still work.

## Rollback

If you want to undo only these changes, from the repository root:

```sh
cp ~/alt-backups/v04-multiple-choice/app.js assets/app.js
cp ~/alt-backups/v04-multiple-choice/style.css assets/style.css
```

Never include your personal collection JSON or textbook scans in a Git commit.
