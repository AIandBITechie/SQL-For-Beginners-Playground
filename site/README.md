# SQL For Beginners Playground

A free, beginner-friendly SQL learning website by **Mohith Reddy · Data Analytics Hub**.

**[Open the free learning website](https://aiandbitechie.github.io/SQL-For-Beginners-Playground/)** · [GitHub source](https://github.com/AIandBITechie/SQL-For-Beginners-Playground)

## Start in five minutes

1. Install Python 3 if it is not already available.
2. Open a terminal in this project folder.
3. Run `python3 preview.py`.
4. Open http://127.0.0.1:8785/ in a modern browser.
5. Choose **Learn → Your first SELECT**. Read the explanation, select **Try example**, then **Run query**.
6. Read **Your turn** and change `products` to `customers`. Choose **Check answer**.

The website itself requires no sign-in, subscription, database installation or paid API. A local web server is required: opening `index.html` as a file will not reliably load the worker and WebAssembly engine. Public hosting later removes this setup for learners.

## What learners can do

- Follow **35 short lessons**, from SELECT to joins, CTEs, window functions and transactions.
- Inspect five related sample tables and see a query transform data step by step.
- Write and run real SQLite queries in an editor.
- Use hints, target results and solutions when stuck.
- Complete **8 practical challenges** and a **12-question knowledge check** with explanations.
- Experiment with INSERT, UPDATE, DELETE and table changes in a disposable playground.
- Download queries as SQL, results as CSV and a personal progress summary as JSON.
- Use the searchable field guide, saved query drafts, progress tracking and light/dark themes.

## A simple learning plan

| Stage | Focus | What to practice |
| --- | --- | --- |
| First session | Tables, rows, columns, SELECT and aliases | Read the products and customers tables |
| Find useful rows | WHERE, AND/OR/NOT, IN, BETWEEN, LIKE, NULL, DISTINCT, ORDER BY, LIMIT | Find low-stock products and missing contact details |
| Summarize | COUNT, SUM, AVG, MIN/MAX, GROUP BY, HAVING and CASE | Explain category totals without counting twice |
| Connect information | INNER/LEFT JOIN, grain, subqueries, EXISTS and CTEs | Follow customers through orders to order lines |
| Analytical patterns | UNION, INTERSECT, EXCEPT, rankings, running totals and LAG | Compare products and track totals |
| Safe changes | Constraints, CREATE, INSERT, UPDATE, DELETE, ALTER, views, indexes and transactions | Preview a change and undo it with ROLLBACK |
| Put it together | Skill challenges and quiz | Explain both the query and what each output row represents |

Try one lesson at a time. Before running a query, predict the columns and approximate row count. If a result surprises you, preview the source tables and inspect one relationship at a time.

## The practice story

Harbor & Pine is a fictional small shop. Its dataset deliberately includes missing email addresses, a guest order, a customer without orders, zero stock, repeated categories and different order statuses.

| Table | One row represents | Starting rows |
| --- | --- | --- |
| customers | A customer | 6 |
| products | A product | 8 |
| orders | An order | 10 |
| order_items | An order line | 15 |
| support_tickets | A support ticket | 4 |

Prices are integer US cents. Divide by `100.0` when calculating dollar amounts. Use order-line prices for historical sales. Count order lines and orders deliberately; they are different grains. Dates are ISO text values in January–February 2026. All names and records are synthetic; email domains use `example.test`.

The complete seed SQL is available in `dist/sample-data.sql`. Load it into an **empty** SQLite database if you want to practice outside the website.

## What happens when you run SQL

Browser interface → Web Worker → bundled SQLite/sql.js engine → result table → optional answer checker.

- Lessons start from fresh data on every run. Include all statements needed for a data-change exercise in one run.
- The playground retains changes within its worker session. Reset, reload, stopping a query or a timeout restores its temporary database.
- Checking runs the submitted query on the sample and two changed datasets, comparing column names, values, duplicates and requested ordering. Data-change lessons also compare the resulting database state.
- Equivalent results are accepted; the checker does not prove that a learner used a particular SQL construct. Three datasets are useful evidence, not a proof over every possible input.
- Checkpoints record successful checks, including those completed after viewing a solution. This is a learning tool, not a secure examination or professional certificate.

## Privacy, safety and scope

Queries execute on the learner's device. There are no accounts, analytics trackers, remote AI calls or server-side learner databases. Progress and drafts use local browser storage and do not sync. Private browsing or clearing site storage can remove them. The web host receives normal page requests; external links follow the destination's policies.

The worker can be stopped and has a four-second execution limit. Results are limited to 500 preview rows, 20 statements and 15,000 query characters per run. SQL output is escaped before rendering; CSV exports neutralize common spreadsheet formula prefixes. A restrictive content security policy permits the bundled WebAssembly engine. No system is guaranteed immune from defects; this is an educational sandbox for synthetic data, not a place for confidential records.

This course runs **SQLite**, not SQL Server, Snowflake, PostgreSQL or MySQL. The field guide highlights common dialect differences. Server administration, permissions, stored procedures and every vendor-specific function are outside scope.

## Project layout

- `dist/`: complete deployable static website; no build step.
- `dist/curriculum.js`: lessons, challenges, hints, solutions and quiz.
- `dist/data.js`: sample dataset generator and schema metadata.
- `dist/engine.js`: execution limits, result comparison, mutation checking and CSV export.
- `dist/worker.js`: isolated SQL execution and playground lifecycle.
- `dist/app.js`, `dist/styles.css`: routing, UI and responsive presentation.
- `dist/vendor/`: locally bundled sql.js 1.17.0, WebAssembly and its MIT license.
- `tests/engine.test.cjs`: executable checks, using Node's built-in test runner.
- `QA-REPORT.md`: verified behavior and testing boundaries.

## Run the automated checks

Requires a current Node.js version (verified with Node 24). No package installation is needed:

```sh
node --test tests/engine.test.cjs
```

138 checks cover lesson examples, solutions, challenge grading, wrong answers, hard-coded outputs, NULLs, duplicates, mutations, constraints and exports. See the QA report for browser coverage.

## Hosting and maintenance

A separate public GitHub repository can host this project without changing existing projects. GitHub Pages should deploy the contents of `dist/` as its site artifact. Relative asset paths and hash routes support repository subpaths. Preserve the vendor license. Once deployed, verify HTTPS, asset loading, lessons, downloads and mobile layout on the actual public URL before adding portfolio or LinkedIn links.

The repository workflow validates all tests before deploying `site/dist/` to GitHub Pages. Future changes go through the same checks. The original release archive initializes source only once; after that, edit the expanded files under `site/`.

## References and credits

The supplied [Well-Structured Queries example](https://well-structured-queries.vercel.app/select/1) inspired the visual practice approach. The lessons, sample business and interface here are original.

- [SQLite language documentation](https://www.sqlite.org/lang.html)
- [SELECT processing](https://www.sqlite.org/lang_select.html)
- [Window functions](https://www.sqlite.org/windowfunctions.html)
- [sql.js](https://github.com/sql-js/sql.js), bundled under its MIT license in `dist/vendor/LICENSE`.

Learn more from [Mohith Reddy's portfolio](https://aiandbitechie.github.io/) and [Data Analytics Hub](https://www.linkedin.com/newsletters/data-analytics-hub-7390678492868292609/).
