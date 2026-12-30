# Section 8: Findings

Run with SQLite:

```bash
sqlite3 wallet.db < schema.sql
sqlite3 -header -column wallet.db < queries.sql
```

| Check | Result | What is wrong | What I would do next |
|---|---|---|---|
| 1 | Account 1002: stored 52,900, calculated 50,875, difference 2,025 | The extra debit from TRF-0004 is in the transactions but not in the balance. | Reverse the duplicate debit, then recalculate. |
| 1 | Account 1003: stored 101,950, calculated 100,950, difference 1,000 | The TRF-0099 debit is in the transactions but not in the balance. | Find out where TRF-0099 came from before correcting anything. |
| 2 | TRF-0003: 1 debit, 0 credits | Chioma was debited 15,050 but Ada never received the 15,000. | Credit Ada and check why the credit step failed. |
| 2, 3 | TRF-0004: 2 debits, 1 credit | Tunde was debited twice (2,025 each), one second apart, probably a retry. | Reverse one debit and add a unique rule on reference, account and type. |
| 4 | TRF-0099: debit of 1,000 on account 1003 | The debit has no matching transfer. | Check the logs for the source and refund Chioma if it is not valid. |
| 5 | TRF-0005: debit of 8,050 | The transfer failed but Ada was still debited. | Refund 8,050 and test the refund step for failed transfers. |
| 6 | Tunde Bello sent 60,000 on 2026-10-07 | This is over the Tier 1 daily limit of 50,000. | Report it to compliance and check why the limit was not enforced. |

**Note:** Account 1001 passes check 1, but its balance is still wrong. The missing 15,000 credit and the
wrong 8,050 debit are errors in the transactions themselves, so both sides agree. The correct balance is
71,900 + 15,000 + 8,050 = 94,950.
