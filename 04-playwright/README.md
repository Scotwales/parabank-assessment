# Section 4: Playwright

```bash
npm install
npx playwright install chromium
npx playwright test          # run the tests
npx playwright show-report   # open the HTML report
```

- Each test registers its own user, so tests can run in any order or in parallel.
- ParaBank's labels are not linked to their inputs, so registration fields are found by table row.
  The login fields have no label at all, so they use the `name` attribute.
- Screenshot of the report: `html-report.png`

## Latest result (30 Dec 2026)

All 4 tests pass. This is the run shown in `html-report.png`.

An earlier run on the same day had 3 passes and 1 failure. "Login with a wrong password shows an error" failed
because the ParaBank login page was accepting any password, and even a username that does not exist. I confirmed
this in separate clean browser sessions. The site has since gone back to rejecting wrong passwords. The test checks
for the correct behaviour, so I did not change its steps or assertions.
