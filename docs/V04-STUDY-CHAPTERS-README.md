# v0.4 experimental: choose chapters for games

This is an **unreleased development overlay** for `feature/v04-collection-management`. Do not apply to `main` or tag a release until actual Pale Moon/Basilisk testing passes.

## What it does

- **Games > Choose study chapters...**, or the sidebar **Study chapters** button, opens a checklist of chapter groups.
- Each group is uniquely identified by **language, textbook and chapter**, with a vocabulary count. The same chapter number in two different textbooks stays separate.
- Check one, several, or all groups. **Use all chapters** restores the default; **Clear selection** chooses none.
- Every newly started game uses this selection. An already running game retains its initial cards/questions.
- The Vocabulary sidebar's browsing filters no longer affect game selection; browsing and studying are independent.
- The choice is temporary for the current session. Opening or starting a collection resets it to All chapters. New imported groups appear but are not silently selected when a custom selection is active.
- **No JSON schema changes**: entries, scores, settings and source images are preserved. The selector is not exported.

## Apply overlay

Only overwrite the listed files on `feature/v04-collection-management`:

```sh
cd ~/Projects/ancient-language-trainer
git branch --show-current
unzip -o ~/Downloads/alt-v04-chapter-selection-overlay.zip
node tests/study-selection.test.js
node tests/batch-import.test.js
```

The ZIP contains no textbook images, personal collections, or files from the uploaded PDF.

## Browser checks

1. Open `index.html` in Pale Moon. With no collection loaded, Games > Choose study chapters shows no groups.
2. Load the saved Chapter 17 JSON. The study page shows Chapter 17 checked and 12 entries. Start flashcards and check the number.
3. Import a different chapter, then use the study page to select only one, then both; restart a game each time. Confirm the counts.
4. Check that changing the sidebar Language/Chapter dropdowns changes only the vocabulary browser, not which entries are used for a new game.
5. Save and reload JSON. Confirm the number of vocabulary entries and scores are unchanged. The temporary study selection should reset to all.
6. Recheck the games and layouts in Basilisk before committing.