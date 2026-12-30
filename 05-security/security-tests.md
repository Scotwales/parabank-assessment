# Section 5: Security, Error Handling and Failure Scenarios

Tested on the ParaBank demo site on 29 Dec 2026, using fake users.

| Test | Steps | Expected | Actual | Risk |
|---|---|---|---|---|
| 1. Read another user's data | As User A, send `GET /customers/{User B's ID}/accounts` and `GET /accounts/{User B's account}/transactions`. | 401 or 403 | 200. User B's account number, balance and transaction list are returned. It also works with no login at all. | High |
| 2. Transfer from another user's account | As User A, send `POST /transfer` with User B's account as `fromAccountId`. | 401 or 403, no money moves | 200. The money left User B's account. It also works with no login at all. | High |
| 3. Same transfer sent twice | Send the same $10 transfer twice at the same moment. | One debit, or a duplicate warning | Both returned 200 and the account was debited twice ($5,515.50 to $5,495.50). The API has no request reference to detect duplicates. | High |
| 4a. Amount 0 | Transfer `0`. | 400 | 200 "Successfully transferred $0". | Low |
| 4b. Negative amount | Transfer `-50`. | 400 | 200. The money moved backwards, so the sender gained $50 from the receiver. | High |
| 4c. Very large amount | Transfer `9999999999999`, then `99999999999999999999`. | 400, insufficient funds | The first returned 200 and left the balance at -$9,999,999,994,483.50. The second returned 400, but with the wrong message ("Could not find account number"). | High |
| 4d. Many decimal places | Transfer `10.123`, then `GET` both accounts. Repeat with `10.12` to compare. | 400, or rounded to 2 decimals | 200, but afterwards **both accounts return 500 and cannot be opened**. `10.12` works normally. | High |
| 4e. Text amount | Transfer `abc`. | 400 with a message | 404 with an empty body. No money moved. | Low |
| 5a. 500 characters | Register with a 500-character first name. | A "too long" message | Rejected with the wrong message: "This username already exists", although the username was new. | Low |
| 5b. Single quote | Register with first name `O'Brien`. | Accepted and shown correctly | Accepted and shown correctly. No SQL error. | Low |
| 5c. Script tag | Register with first name `<script>alert(1)</script>`. | Rejected, or shown as plain text | **Not conclusive.** Cloudflare's bot check stopped the request before it reached ParaBank, so the app's own validation was not tested. | Low |
| 6. Error messages | Send a transfer with no amount, a wrong account ID (`999999999`), and a text ID (`abc`). | 4xx with a clear message and no internal details | No stack trace, SQL or server version was leaked. But a missing amount returns 500 with an HTML page instead of a 400 in JSON. | Low |
| 7. Lose the connection after clicking Transfer | (a) Go offline right after the request is sent. (b) Let the server process the transfer but block its response (simulated with Playwright). | The user is told the status is unknown and to check before retrying | (a) The response still arrived: "Transfer Complete!" and $100 moved. (b) The page shows **"Error! An internal error has occurred"**, but the $100 **was** transferred. A user would probably retry and pay twice. | High |
| 8. Double-click Transfer | Double-click the button on the transfer form with $100. | One transfer. The button is disabled after the first click. | Two requests were sent and $200 was debited, but the page only reports $100. | High |

## Which checks would I run on any API that moves money?

- **Access:** every request needs a valid login, and users can only see and debit their own accounts.
- **Duplicates:** each transfer has a unique reference, so retries, double-clicks and simultaneous requests debit once.
- **Amounts:** the server rejects zero, negative, oversized, over-balance and too-many-decimals amounts.
- **Failures:** after a timeout or lost connection, the money is either fully moved or fully returned, and the user sees the true status.
- **Records and errors:** debits, credits and balances always add up, and error messages never reveal internal details.
