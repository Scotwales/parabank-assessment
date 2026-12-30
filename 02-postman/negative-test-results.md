# Section 2, Part B: Negative test results

Endpoint: `POST /transfer?fromAccountId=&toAccountId=&amount=`. In every case the correct result is a 4xx error with a clear message and no change to the balances.

| Test | Expected | Actual | Result |
|---|---|---|---|
| Amount is 0 | 4xx, amount must be above 0 | 200 "Successfully transferred $0". Balances did not change. | **Fail** |
| Amount is negative (-50) | 4xx, amount must be above 0 | 200 "Successfully transferred $-50". The money moved backwards: the sender gained $50 and the receiver lost $50. | **Fail** |
| Amount is not a number (abc) | 4xx, amount must be a number | 404 with an empty body. No money moved. It is blocked, but 400 with a message would be clearer. | Pass |
| Account does not exist (999999999) | 4xx, account not found | 400 "Could not find account number ... and/or 999999999". No money moved. | Pass |
| Amount is larger than the balance | 4xx, insufficient funds | 200 "Successfully transferred". The sender's balance went negative. | **Fail** |
| Amount is missing | 4xx, amount is required | 500 with a generic HTML error page instead of JSON. No money moved. | **Fail** |
