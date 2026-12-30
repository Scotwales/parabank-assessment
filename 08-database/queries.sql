-- Section 8: Database validation (SQLite)
-- Run: sqlite3 wallet.db < schema.sql   then   sqlite3 -header -column wallet.db < queries.sql

-- 1. Stored balance is different from the balance calculated from SUCCESS transactions
SELECT a.account_id,
       a.balance AS stored_balance,
       COALESCE(SUM(CASE WHEN t.txn_type = 'CREDIT' THEN t.amount ELSE -t.amount END), 0) AS calculated_balance,
       a.balance - COALESCE(SUM(CASE WHEN t.txn_type = 'CREDIT' THEN t.amount ELSE -t.amount END), 0) AS difference
FROM accounts a
LEFT JOIN transactions t ON t.account_id = a.account_id AND t.status = 'SUCCESS'
GROUP BY a.account_id, a.balance
HAVING a.balance <> COALESCE(SUM(CASE WHEN t.txn_type = 'CREDIT' THEN t.amount ELSE -t.amount END), 0);

-- 2. SUCCESS transfers without exactly one DEBIT and exactly one CREDIT
SELECT tr.reference,
       COUNT(CASE WHEN t.txn_type = 'DEBIT' THEN 1 END) AS debits,
       COUNT(CASE WHEN t.txn_type = 'CREDIT' THEN 1 END) AS credits
FROM transfers tr
LEFT JOIN transactions t ON t.reference = tr.reference AND t.status = 'SUCCESS'
WHERE tr.status = 'SUCCESS'
GROUP BY tr.reference
HAVING COUNT(CASE WHEN t.txn_type = 'DEBIT' THEN 1 END) <> 1
    OR COUNT(CASE WHEN t.txn_type = 'CREDIT' THEN 1 END) <> 1;

-- 3. References debited more than once on the same account
SELECT reference, account_id, COUNT(*) AS debit_count, SUM(amount) AS total_debited
FROM transactions
WHERE txn_type = 'DEBIT' AND status = 'SUCCESS'
GROUP BY reference, account_id
HAVING COUNT(*) > 1;

-- 4. Transactions whose reference is not in transfers (ignoring FND- funding)
SELECT t.txn_id, t.reference, t.account_id, t.txn_type, t.amount
FROM transactions t
LEFT JOIN transfers tr ON tr.reference = t.reference
WHERE tr.reference IS NULL
  AND t.reference NOT LIKE 'FND-%';

-- 5. FAILED transfers that still have a SUCCESS debit
SELECT tr.reference, t.account_id, t.amount AS amount_debited
FROM transfers tr
JOIN transactions t ON t.reference = tr.reference
WHERE tr.status = 'FAILED'
  AND t.txn_type = 'DEBIT'
  AND t.status = 'SUCCESS';

-- 6. Customers who sent more than their daily limit in one day (amount only, no fee)
SELECT c.customer_id, c.full_name, c.kyc_tier,
       DATE(tr.created_at) AS transfer_date,
       SUM(tr.amount) AS total_sent,
       CASE c.kyc_tier WHEN 1 THEN 50000 WHEN 2 THEN 200000 WHEN 3 THEN 5000000 END AS daily_limit
FROM transfers tr
JOIN accounts a ON a.account_id = tr.from_account_id
JOIN customers c ON c.customer_id = a.customer_id
WHERE tr.status = 'SUCCESS'
GROUP BY c.customer_id, c.full_name, c.kyc_tier, DATE(tr.created_at)
HAVING SUM(tr.amount) > CASE c.kyc_tier WHEN 1 THEN 50000 WHEN 2 THEN 200000 WHEN 3 THEN 5000000 END;
