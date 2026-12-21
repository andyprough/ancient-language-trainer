# v0.4 Screenshot Pair Helper repair

This update fixes two usability problems in `tools/screenshot-pair-helper.html`.

## Two-column detection

The earlier detector looked for English row anchors in the first 3%-31% of each half-page. In some Primer pages, the left-column English text starts farther to the right, so the detector saw the `Vocabulary` heading but missed the actual left-column rows.

The revised helper scans separate page-relative English/leader bands for the two columns and removes an unmatched leading `Vocabulary` heading when the next left anchor aligns with the first right-column row. It also adds a vocabulary end percentage so explanatory notes below a list can be excluded.

Suggested settings for the prepared private chapter images:

- Chapter 4: Two columns, split 50%, start 34%, end 100%. Expected: 14 suggested pairs (7 per column).
- Chapter 17: Two columns, split 50%, start 26%, end 90%. Expected: 12 suggested pairs (6 per column). The lower end excludes the explanatory note beneath the vocabulary list.

These are starting settings for those prepared images, not universal values for every page. Always inspect every crop before export. Adjust start/end to include the full vocabulary list and exclude headings or following explanatory material.

## Manual pair additions

Click **Add another pair once for each missing vocabulary item**. Each click appends a new pair with a unique internal ID. Draw the English crop first; after it is saved, the helper switches to Hebrew crop mode for that same pair. After the Hebrew crop is saved, click **Add another pair** for the next item.

Manual pairs begin with empty crop placeholders and cannot be exported until both rectangles have been drawn. Removing a pair does not change the identity of the remaining pairs.

## Local test

From the repository root, run:

```bash
node tests/screenshot-helper-regression.test.js
node tests/zip-reader.test.js
node tests/batch-import.test.js
```

The helper remains an offline, browser-only tool. The repair package contains no textbook images or vocabulary data.
