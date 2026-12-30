# Section 9: k6

Run with `k6 run load-test.js`. Full output is in `console-output.txt`.

`test-api.k6.io` has been retired and redirects to `quickpizza.grafana.com`, k6's replacement practice API,
so the script targets that. The "records" in the brief are pizza ratings here.

## What do the results show?

The p95 response time was 4.83 s, so the 800 ms threshold **failed**. The error rate was 0% (460 requests,
all checks passed) at about 4.1 requests per second. The median was only 310 ms, so most requests were fast
and a small number were very slow (the slowest took 30.8 s). My internet connection was unstable, with pings to
8.8.8.8 ranging from 22 ms to 1,267 ms shortly after the test, so I cannot say the API itself is slow. I would
repeat the test from a stable network or a cloud machine before reporting a performance bug.

## How would I load test a money transfer endpoint?

I would run it in a test environment with a fake bank connection, ramping from normal to peak traffic and then
holding there, with some retries and bank timeouts mixed in. I would measure p95 and p99 response times, error
rate, transfers per second, and how many transfers get stuck in Pending. After the run I would check the database
for double debits, negative balances, and totals that do not add up, because a fast transfer that loses money is
still a failure. For data I would need many funded test accounts across all KYC tiers, a unique reference for each
transfer, and some accounts used by several users at once to test simultaneous debits.
