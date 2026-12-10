# SQL For Beginners Playground — Review verification

Review date: December 10, 2026. Local build; not yet published.

## SQL behavior

**138 automated checks passed, zero failures** with Node 24 and the bundled sql.js engine. Every one of the 35 lesson examples ran. All 43 lesson/challenge solutions passed the sample and two changed datasets; deliberately wrong answers failed. All 12 field-guide patterns ran. Checks cover exact aliases, ordering, duplicates, NULLs, alternative equivalent queries, hard-coded answers, read-only enforcement, unsupported commands, unintended mutations, constraints, COMMIT, DROP, statement/output limits, CSV escaping and reporting control totals.

## Browser operations

Verified in desktop Chrome:

- All 35 lesson checkpoints and all 8 practical challenges passed through the UI.
- Knowledge check: incomplete submission blocked, 12/12 correct, one changed answer gave 11/12, clear answers worked, best score persisted.
- Sample data previews: 6 customers, 8 products, 10 orders, 15 order lines and 4 support tickets.
- Visual walkthrough: 8 source rows → 3 filtered rows → 3 projected rows → 2 sorted/limited rows.
- Playground UPDATE changed stock to 99; table preview reflected it; reset restored 12.
- Syntax and empty-input feedback, read-only rejection, literal HTML text escaping, keyboard query execution.
- Infinite recursive query stopped at the four-second limit; a subsequent query returned 42. Manual Stop also recovered.
- Lesson and field-guide search, empty search results, loading an example/pattern, solution/hint controls, target-result display and query reset.
- SQL, CSV and progress downloads created local files with expected contents (23-byte SQL, 327-byte CSV and 2,248-byte JSON in this test run).
- Progress and theme persisted after reload; reset cancellation retained progress; confirmed reset cleared checkpoints and quiz scores. Clear saved queries removed the test drafts.
- Skip link focused the workspace without breaking the lesson route.

## Responsive presentation

Inspected desktop, tablet (768 px) and phone (390 px) presentation, including dark theme and the SQL editor. Checked every primary route at 320 px. A narrow-screen section-label overflow was found and corrected by allowing the section heading to wrap. The corrected lesson and playground both measured 305 px content width within a 305 px document at the 320 px viewport, with no page overflow. Tables scroll within their own regions. The top navigation can scroll horizontally on small phones.

## Testing boundaries

Testing covers this app's documented SQLite curriculum and controls. It is not exhaustive testing of every SQLite function, all SQL dialects or every browser/device. No Safari/Firefox or physical phone testing, formal accessibility certification, penetration test or public-hosting availability claim has been made. Public deployment still needs a final smoke test at the eventual HTTPS URL after owner approval. External destinations can require sign-in or change independently.

The final browser console error check returned no entries. QA progress and drafts were cleared before handoff.

No GitHub repository, portfolio item, LinkedIn post or Featured item was published by this review build.
