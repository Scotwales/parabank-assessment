# Section 1: Business Logic and Edge Cases

## 1. Test scenarios

**Amounts**
1. ₦99 is rejected and ₦100 is accepted.
2. ₦1,000,000 is accepted and ₦1,000,001 is rejected (Tier 3 user).
3. Zero, negative, text, empty and decimal amounts (for example ₦100.555) are handled correctly.

**Daily limits**

4. A Tier 1 user can send exactly ₦50,000 in one day, but not ₦1 more.
5. Several small transfers that add up to more than the limit are blocked.
6. The limit resets at the right time (transfers at 11:59 pm and 12:01 am).
7. Failed transfers do not use up the daily limit.

**Fees and balance**

8. The fee is ₦25 at ₦5,000 and ₦50 at ₦5,001.
9. A balance that covers the amount but not the fee is rejected.
10. A balance of exactly amount + fee succeeds and leaves ₦0.
11. Two transfers sent at the same moment from two devices cannot take the balance below zero.

**Beneficiary**

12. The name shown matches the account number, and changing the number clears the old name.
13. Sending to your own account is blocked.
14. An account number that does not exist, or a closed account, is rejected before any debit.

**PIN**

15. Three wrong PINs lock transfers for 24 hours, even if the app is reinstalled or another device is used.
16. A correct PIN after two wrong ones works.
17. The PIN is never visible on screen, in logs or in API responses.

**Network and timeouts**

18. If the bank does not respond, the transfer shows Pending and the user is told what is happening.
19. A Pending transfer that later succeeds is not refunded.
20. A Pending transfer that later fails is refunded once only.
21. If the app loses internet right after submitting, the user can still see the correct status later.

**Duplicates**

22. Tapping Send twice debits the user once.
23. Retrying the same request returns the original result without a second debit.
24. Two genuine transfers with the same amount and beneficiary are both allowed.

## 2. Top 3 riskiest scenarios

| Scenario | What happens if it fails |
|---|---|
| **Duplicate request debits twice (22, 23)** | The user loses money they did not mean to send. The business must refund them, may not recover the money from the receiver, and loses trust. |
| **Pending transfer is refunded but later succeeds (19, 20)** | The receiver is paid and the sender gets the money back, so the business pays for the transfer. If a failed transfer is never refunded, the user loses the money instead. |
| **Simultaneous transfers overdraw the wallet (11)** | Both transfers read the same balance and both succeed. The user spends money they do not have, the business covers it, and fraudsters can repeat it. |

## 3. Questions for the product owner

1. When does the daily limit reset: midnight (Lagos time) or 24 hours after the first transfer?
2. Does the fee count towards the daily limit?
3. Do Pending transfers count towards the daily limit, and is the money taken from the wallet while Pending?
4. How long do we wait before marking a transfer Pending, and how long can it stay Pending?
5. If a transfer fails, is the fee refunded too?
6. Does the wrong PIN count reset after a correct PIN, or after some time? Can support unlock a user early?
7. What makes a request a duplicate: a unique reference, or the same amount and beneficiary within a set time?
8. Does "own account" mean only the wallet itself, or any bank account in the user's name?
9. Are kobo amounts allowed?
10. What happens if a user's KYC tier changes during the day?
