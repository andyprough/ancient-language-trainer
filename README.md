# Ancient Language Trainer

**Offline vocabulary study for Biblical Hebrew, Greek, Latin, Aramaic, and other languages.**

Ancient Language Trainer is a lightweight, open-source study program designed to work in **Pale Moon** and **Basilisk** on Linux. It runs locally in the browser, without an account, a web server, or a build step. Build a vocabulary collection from typed text or images cropped from your own study materials, then practice it with several memory games.

**Status:** v0.4.0

## What's new in v0.4.0

Version 0.4 builds on the offline screenshot-based vocabulary tools introduced in v0.3, with better chapter-focused study and more useful Multiple Choice feedback.

### Choose chapters for a study session

- Use **Games > Choose study chapters** (or **Study chapters** in the sidebar) to study one, several, or all available chapter groups.
- Chapters from different textbooks remain distinguishable, even when they share a chapter number.
- The selection controls which vocabulary enters a game session. It does not delete entries, alter scores already recorded, or change the saved collection's version-1 JSON structure.

### Review mistakes in Multiple Choice

- A correct choice advances the quiz as before.
- An incorrect choice reveals the correct **word/form and English definition together**, using the original text or image content from your collection.
- The answer remains visible until you choose **Next question**; continuing clears the old mistake message.
- The game does not offer a second attempt at the same question. Speed Recognition is unchanged.

### Better Screenshot Pair Helper

- Two-column suggestions examine each side of the vocabulary list independently.
- **Vocabulary starts at** and **Vocabulary ends at** controls help exclude headings, footnotes, and other material.
- You can correct individual crop rectangles and add missing Hebrew/English pairs manually without overwriting previously added pairs.
- Export the checked, reviewed pairs as a ZIP, then choose **Vocabulary > Import vocabulary batch** in the trainer.
- The helper does **not** perform OCR. Keep original printed Hebrew consonants and vowel points by using the screenshot crops and reviewing each pair before import.

### Compatibility, privacy, and tests

- Tested in **Pale Moon** and **Basilisk** on MX Linux. The application runs locally from `index.html`, with no server, account, npm, or build step required.
- The v0.4 improvements preserve the existing collection JSON format. Save collections with **File > Save collection JSON**; browser state is not a substitute for a downloaded backup.
- Your textbook screenshots and personal vocabulary collections belong outside the public source repository. Only import materials you have the right to use.
- Developers can run the optional tests with Node.js (no npm required):

  ```sh
  node tests/multiple-choice-message-reset.test.js
  node tests/multiple-choice-answer-reveal.test.js
  node tests/study-selection.test.js
  node tests/screenshot-helper-regression.test.js
  node tests/zip-reader.test.js
  node tests/batch-import.test.js
  ```

## Features

- **Four practice modes:** Memory Match, Flashcards, Multiple Choice, and a 60-second Speed Recognition challenge.
- **Flexible vocabulary entries:** use typed text or an image independently for both the word/form and the definition/answer. Mix these within the same collection.
- **Textbook-faithful images:** preserve printed Hebrew vowel points, accents, word forms, and other typography by keeping the actual image crop rather than relying on OCR.
- **Screenshot Pair Helper:** suggest word/definition pairs from a full-page vocabulary screenshot, review them, and manually correct individual crop rectangles before export.
- **Direct batch import:** import a Screenshot Pair Helper ZIP, or an approved-batch JSON file, into the main trainer after reviewing the proposed pairs. Exact duplicate entries are skipped rather than replacing existing entries.
- **Study metadata:** record language, textbook/source, chapter/group, optional grammar/morphology, and notes for each entry.
- **Hebrew readability control:** adjust displayed Hebrew size; the Large (40 px) option was found comfortable during Biblical Hebrew testing. Ezra SIL is a useful optional system font for properly encoded Unicode Hebrew text.
- **Daily rewards:** earn points in the games and configure a daily goal and personal reward.
- **Portable files:** save and reload a study collection as JSON, including any imported images.

## Quick start

1. Download or clone this repository.
2. Open `index.html` in **Pale Moon** or **Basilisk**. You can use `file://`; no HTTP server is required.
3. Choose **Vocabulary > Add vocabulary entry** to create your first word/answer pair.
4. Add at least two entries, then choose a practice mode from **Games**.
5. Choose **File > Save collection JSON** and confirm that the file downloaded. Saving is **not automatic**.

You do **not** need Node.js, npm, a database, or an internet connection to use the application. JavaScript must be enabled in the browser.

## Add individual vocabulary entries

Choose **Vocabulary > Add vocabulary entry**. Each side of the card can be either:

- **Typed text**, for a word, definition, or explanatory answer; or
- **Screenshot/image**, such as a cropped Hebrew word from a PDF or a picture of a printed definition.

You can combine these freely: image-to-image, image-to-text, text-to-image, or text-to-text. Optionally enter language, textbook, chapter, grammar/morphology, and study notes before saving the entry.

### Why images instead of OCR?

Some textbook PDFs copy Hebrew consonants but omit their vowel points or introduce unwanted spaces. Cropping the original printed word as an image preserves the visible marks exactly. The trainer does not translate, normalize, or silently change the imported vocabulary.

## Import a whole vocabulary page

This workflow is designed to reduce the work of entering many words from one page:

1. Open `tools/screenshot-pair-helper.html` in Pale Moon or Basilisk.
2. Load a screenshot of your vocabulary page and choose **Suggest vocabulary pairs**.
3. **Review every suggestion.** The detector uses page layout, not OCR. Adjust any Hebrew or definition crop rectangles that are too narrow, too tall, or incorrectly matched; multi-line entries especially deserve checking.
4. Export the reviewed pairs as a **ZIP**.
5. Return to the main trainer (`index.html`) and choose **Vocabulary > Import vocabulary batch** (or the **Import batch** button).
6. Open that ZIP, inspect the preview, choose which entries to include, and assign the language, textbook, and chapter/group. You can also supply individual grammar notes.
7. Import the approved entries into the current collection, then **File > Save collection JSON**.

The main trainer can also load an approved-batch JSON produced by `tools/batch-vocabulary-import-preview.html`.

**Important:** Suggested crops are not guaranteed to be perfect on all page layouts. The review and manual correction stage remains essential. Imported entries are added to the current in-memory collection; this is not an automatic backup or a synchronization service.

For detailed import instructions, see [`docs/BATCH-INTEGRATION-README.md`](docs/BATCH-INTEGRATION-README.md) and [`docs/BATCH-REVIEW-README.md`](docs/BATCH-REVIEW-README.md).

## Games and study rewards

| Mode | What it does | Points |
| --- | --- | --- |
| Memory Match | Match each vocabulary form to its definition | +8 per pair and +10 for finishing |
| Flashcards | Recall the answer, reveal it, and self-grade | +4 for each newly marked-known card in a session |
| Multiple Choice | Choose the matching answer | +10 per correct answer |
| Speed Recognition | Answer as many recognition questions as you can in 60 seconds | +10 per correct answer |

The sidebar lets you filter by language and chapter/group, or study all entries in the active collection. Configure your daily points goal and reward under **Statistics**.

This release does **not** implement a spaced-repetition scheduling algorithm or a multi-chapter selection manager. Those are possible future improvements.

## Save, back up, and move collections between computers

- Choose **File > Save collection JSON** after importing, editing, or studying. Verify the browser downloaded the file before closing the tab.
- Choose **File > Open collection JSON** to restore a collection. **Opening a collection replaces the current in-memory collection**, so save your current work first.
- Each collection JSON contains its images, notes, and saved study settings/progress. Image-heavy collections can produce large files.
- Keep regular backup copies outside the browser. To study on another machine, move the private collection JSON there and open it in the trainer.
- GitHub synchronizes the **application source code**, not your personal vocabulary collections.

Study files are handled locally. The application does not upload your vocabulary or require a cloud service.

## Compatibility and development

The project favors conventional HTML, CSS, and browser JavaScript to remain usable on **UXP/Goanna** browsers. In development, the application, screenshot helper, batch import, JSON save/reload, and duplicate handling were tested in Pale Moon and Basilisk on MX Linux.

For contributors who have Node.js installed, the repository includes these optional tests:

```sh
node tests/zip-reader.test.js
node tests/batch-import.test.js
```

Both tests passed in the project's MX Linux development environments. **Node.js is for testing only**, not normal use; npm installation is not required. A copy of JSZip is included under `vendor/` with its accompanying license information.

Please include your browser name/version, operating system, and reproducible steps when reporting a compatibility issue.

## Limitations and future work

- Suggested screenshot crops require visual review; irregular layouts may need manual correction.
- The collection is saved explicitly to JSON, not continuously to browser storage.
- The current sidebar can filter by a single chapter/group or all chapters, but does not yet offer a custom checklist of several chapters for mixed study.
- Very large image collections need further performance and file-size testing.
- Improved keyboard accessibility, study-history reporting, and optional spaced-repetition scheduling are potential future enhancements.

## Privacy, textbook copyright, and licensing

The **application's own source code** is licensed under **GNU GPL version 3 or later** (`GPL-3.0-or-later`); see [`LICENSE`](LICENSE). Bundled third-party software retains its own license terms; see the accompanying license files in `vendor/`.

Textbooks, scanned pages, vocabulary screenshots, answer keys, and user-created study collections are **not** part of this repository and are not licensed by the application's GPL. Please import material you are authorized to use, and do not publish copyrighted textbook material unless you have permission or another legal basis to do so.

Contributions and issue reports are welcome at [the project repository](https://github.com/andyprough/ancient-language-trainer).
