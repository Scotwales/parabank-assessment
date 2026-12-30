# QA Engineer Take-Home

| Section | Folder | How to run |
|---|---|---|
| 1. Business logic | `01-business-logic` | Read `business-logic.md` |
| 2. Postman | `02-postman` | Import both JSON files, set `username` and `password`, run the collection |
| 3. Appium | `03-appium` | `mvn test`, with Appium and an emulator running (setup is in its README) |
| 4. Playwright | `04-playwright` | `npm install`, `npx playwright install chromium`, `npx playwright test` |
| 5. Security | `05-security` | Read `security-tests.md` |
| 6. Bug reports | `06-bug-reports` | Open `bug-reports.xlsx` |
| 7. Test cases | `07-test-cases` | Open `test-cases.xlsx` |
| 8. Database | `08-database` | `sqlite3 wallet.db < schema.sql`, then `sqlite3 -header -column wallet.db < queries.sql` |
| 9. k6 | `09-k6` | `k6 run load-test.js` |

## Time spent

Time tracker screenshot: `time-tracker.png`

| Section | Time (approx.) |
|---|---|
| 1. Business logic | 15 min |
| 2. Postman | 25 min |
| 3. Appium | 40 min |
| 4. Playwright | 30 min |
| 5. Security | 25 min |
| 6. Bug reports | 10 min |
| 7. Test cases | 12 min |
| 8. Database | 13 min |
| 9. k6 | 10 min |
| **Total** | **3 h** |

**Note:** I completed the tasks within the 3-hour limit but forgot to stop the timer, so it ran on past 3 hours.
The times per section are an approximate split of the 3 hours.

## Assumptions

- Section 2: Part B tests check for correct behaviour, so its four failures are bugs in ParaBank.
- Section 3: the brief's `bod@example.com` is a typo for `bob@example.com`, the only one the app accepts.
- Section 4: the wrong-password test failed in one run on 30 Dec 2026 because ParaBank was accepting any login. It passes in the latest run. Details are in its README.
- Section 7: money is held while a transfer is Pending, and the fee is refunded if it fails.
- Sections 7 and 8: the daily limit counts the transfer amount only, not the fee.
- Section 8: only SUCCESS transfers count towards the daily limit.
- Section 9: `test-api.k6.io` is retired and redirects to QuickPizza, so I tested that instead.

## What I would do next

- Run the k6 test with more users in a private test environment, because 10 users is only a light load.
- Test the `<script>` input on a private copy of ParaBank, because Cloudflare blocked it on the public site.
- Add Playwright tests for invalid transfers, such as an amount larger than the balance.
