# Section 9: k6

Run with `k6 run load-test.js`. Full output is in `console-output.txt`.

`test-api.k6.io` has been retired and redirects to `quickpizza.grafana.com`, k6's replacement practice API,
so the script targets that. The "records" in the brief are pizza ratings here.

## What do the results show?

Both thresholds **passed** in the latest run (30 Dec 2026). The p95 response time was 258 ms against a limit of
800 ms, and the error rate was 0% (1,130 requests, all checks passed) at about 10.6 requests per second. The
median was 239 ms and the slowest request took 367 ms, so response times were steady with up to 10 users.

| | 29 Dec 2026 | 30 Dec 2026 |
|---|---|---|
| p95 (limit 800 ms) | 4.83 s, **failed** | 258 ms, **passed** |
| Median | 310 ms | 239 ms |
| Slowest request | 30.8 s | 367 ms |
| Error rate | 0% | 0% |
| Requests | 460 | 1,130 |
| Ping to 8.8.8.8 | 22 to 1,267 ms, shortly after the test | 13 to 69 ms, during the test |

The script was the same both times. My connection was unstable during the first run and stable during the second,
so the network is the most likely cause of the first failure, not the API. This is a light load of 10 users, so it
does not show how the API behaves under heavy traffic.

## How would I load test a money transfer endpoint?

I would run it in a test environment with a fake bank connection, ramping from normal to peak traffic and then
holding there, with some retries and bank timeouts mixed in. I would measure p95 and p99 response times, error
rate, transfers per second, and how many transfers get stuck in Pending. After the run I would check the database
for double debits, negative balances, and totals that do not add up, because a fast transfer that loses money is
still a failure. For data I would need many funded test accounts across all KYC tiers, a unique reference for each
transfer, and some accounts used by several users at once to test simultaneous debits.
