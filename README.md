# SQL For Beginners Playground

**[Start learning SQL — free, no sign-in](https://aiandbitechie.github.io/SQL-For-Beginners-Playground/)**

A practical learning project by **Mohith Reddy · Data Analytics Hub**. Learn a concept, write a real query, inspect its result, and build confidence one small step at a time.

- 35 guided lessons, from SELECT and NULLs to joins, CTEs, window functions and transactions.
- A real SQLite playground with five related fictional shop tables.
- 8 hands-on challenges and a 12-question knowledge check with explanations.
- Visual query walkthroughs, hints, target results and solutions.
- Progress saved in your browser, dark mode, mobile layouts and SQL/CSV downloads.
- No paid API, account or database installation required to use the website.

**[Beginner and contributor guide](site/README.md)** · **[Test report](site/QA-REPORT.md)** · **[Sample SQL data](site/dist/sample-data.sql)**

## Run locally

Download the repository, open its `site` folder and run:

```sh
python3 preview.py
```

Then open http://127.0.0.1:8785/. The site needs a local web server; do not open the HTML file directly.

## Verify

From `site`, run `node --test tests/engine.test.cjs` with a current Node.js version. The 138 automated checks cover the documented lesson and challenge behavior. All 43 checkpoints were also exercised through the browser before launch.

## How it works

Interface → browser worker → bundled SQLite engine → result table and answer checks.

Queries stay on the learner's device. Lessons reset their sample database each run; the playground keeps changes until reset, reload or a stopped query. Progress stays in local browser storage. This is SQLite practice, not a secure exam or a claim to cover every SQL dialect. Use synthetic data, not confidential records.

The GitHub Actions workflow validates the project and publishes `site/dist` to GitHub Pages. The checked release archive initializes browsable source once; subsequent updates use the source under `site`.

## Community

Found an unclear explanation or unexpected result? Open an issue with the lesson, query, expected result and actual result. Please use only fictional sample data.

[Connect on LinkedIn](https://www.linkedin.com/in/mohithpatlolla/) · [Data Analytics Hub newsletter](https://www.linkedin.com/newsletters/data-analytics-hub-7390678492868292609/) · [Portfolio](https://aiandbitechie.github.io/)

Lessons, fictional data and interface are original. [Well-Structured Queries](https://well-structured-queries.vercel.app/select/1) inspired the visual learning approach. SQLite is supplied through [sql.js](https://github.com/sql-js/sql.js); its MIT license is preserved in `site/dist/vendor/LICENSE`.
