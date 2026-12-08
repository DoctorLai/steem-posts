---
type: post
author: justyy
permlink: some-statistics-of-rentsp-2024-08-20
title: Some Statistics of RentSp 2024-08-20
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, rentsp, steemitdev, steemtools, statistics]
created: '2024-08-20T09:30:06Z'
updated: '2024-08-20T09:30:06Z'
url: /hive-102132/@justyy/some-statistics-of-rentsp-2024-08-20
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmd31UMymt7Vu5ThomcDURjsUepVvqmcRRUZeG63UJFsnh/image.png
children: 0
votes: 129
payout: 33.028
---

I 've run some queries on the [Rent SP Tool](https://steemyy.com/rent-sp.php) and here we go:


![image.png](https://cdn.steemitimages.com/DQmd31UMymt7Vu5ThomcDURjsUepVvqmcRRUZeG63UJFsnh/image.png)


## So TLDR; 25 SP Leases, average rate is 0.14478, total interests received are 19434.472, and this includes 24.78 STEEM one-time fee. Total SP rented out (including completed/leasing) are 1259814.

<pre>
mysql> select count(1), avg(rate),sum(amount),sum(fee),sum(sp_to_delegate)  from rentsp where result="completed" or result="leasing";
+----------+---------------------+-------------+-------------------+---------------------+
| count(1) | avg(rate)           | sum(amount) | sum(fee)          | sum(sp_to_delegate) |
+----------+---------------------+-------------+-------------------+---------------------+
|       25 | 0.14478799999999997 |   19434.472 | 24.77999999999999 |             1259814 |
+----------+---------------------+-------------+-------------------+---------------------+
1 row in set (0.00 sec)

mysql> select count(1), avg(rate),sum(amount),sum(fee),sum(sp_to_delegate)  from rentsp where result="leasing";
+----------+---------------------+-------------+----------+---------------------+
| count(1) | avg(rate)           | sum(amount) | sum(fee) | sum(sp_to_delegate) |
+----------+---------------------+-------------+----------+---------------------+
|       15 | 0.14281999999999997 |   16800.472 |    15.56 |              516291 |
+----------+---------------------+-------------+----------+---------------------+
1 row in set (0.01 sec)

mysql> select count(1), avg(rate),sum(amount),sum(fee),sum(sp_to_delegate)  from rentsp where result="completed";
+----------+-----------+-------------+----------+---------------------+
| count(1) | avg(rate) | sum(amount) | sum(fee) | sum(sp_to_delegate) |
+----------+-----------+-------------+----------+---------------------+
|       10 |   0.14774 |        2634 |     9.22 |              743523 |
+----------+-----------+-------------+----------+---------------------+
1 row in set (0.00 sec)
</pre>

## TODO: I'll integrate these data into the page directedly soon.


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the STEEM/SBD to SOL Solana via [steem2sol](https://steemyy.com/steem2sol.php)!
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
