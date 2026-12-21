# v0.4 Multiple Choice status-message polish

When the player answers a Multiple Choice question incorrectly, the app displays
"Not quite" and the correct Hebrew/English pair. Clicking **Next question** now
clears the old message before showing the following question. The review step,
scoring, images, and Speed Recognition behavior are unchanged.

This patch changes **only** `assets/app.js` and uses no external packages.

## Install (v0.4 development branch)

From your repository root:

```sh
cd ~/Projects/ancient-language-trainer
git branch --show-current
git status --short
mkdir -p ~/alt-backups/v04-mc-message-reset
cp assets/app.js ~/alt-backups/v04-mc-message-reset/app.js
unzip -o ~/Downloads/alt-v04-multiple-choice-message-reset.zip
python3 tools/apply-multiple-choice-message-reset.py
node tests/multiple-choice-message-reset.test.js
node tests/multiple-choice-answer-reveal.test.js
node tests/study-selection.test.js
node tests/screenshot-helper-regression.test.js
node tests/zip-reader.test.js
node tests/batch-import.test.js
git diff --check
git diff -- assets/app.js
```

Expected branch: `feature/v04-collection-management`. The installer checks for
the earlier Multiple Choice answer-reveal feature and refuses unfamiliar code.
It can be run twice safely. No personal vocabulary files are needed or included.

## Browser check

In Pale Moon, then Basilisk:

1. Load your existing collection, choose chapters, start Multiple Choice.
2. Choose an incorrect definition. Verify "Not quite" and the correct image pair appear.
3. Click **Next question**. Verify the "Not quite" banner becomes blank and new choices appear.
4. Choose a correct answer. Confirm immediate advancement and normal scoring.
5. Optional: verify Speed Recognition is unchanged.

Wait to commit until browser tests pass.

## Rollback

```sh
cp ~/alt-backups/v04-mc-message-reset/app.js ~/Projects/ancient-language-trainer/assets/app.js
```
