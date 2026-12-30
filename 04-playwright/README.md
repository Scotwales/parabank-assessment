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

3 tests pass and 1 fails. "Login with a wrong password shows an error" fails because of a bug in ParaBank:
the login page currently accepts any password, and even a username that does not exist, and opens an account
overview. I confirmed this in separate clean browser sessions. The API still rejects an unknown user with a 400.

The test checks for the correct behaviour, so I left it unchanged. All 4 tests passed on 29 Dec 2026, which is
the run shown in `html-report.png`.
