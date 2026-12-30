# Section 2: Postman

1. Register a user at https://parabank.parasoft.com/parabank/register.htm with fake details.
2. Import `parabank.postman_collection.json` and `parabank.postman_environment.json` into Postman.
3. Select the **ParaBank** environment and set `username` and `password`.
4. Open the collection, click **Run**, and run all requests in order.

**Expected result:** every Part A test passes. Four Part B tests fail. They check for the correct behaviour,
so each failure is a bug in ParaBank. Details are in `negative-test-results.md`.

**Runner results** (30 Dec 2026, one run per folder):

- Part A, 27 of 27 tests passed: `runner-part-a.png`
- Part B, 2 of 6 tests passed: `runner-part-b.png`

A new user has only one account, so request 3 opens a second one. Without it the transfer would go from an
account to itself and the balance check would prove nothing.
