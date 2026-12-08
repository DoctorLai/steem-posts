---
type: post
author: justyy
permlink: downvote-tool-fixed-sql-improved
title: 'Downvote Tool Fixed: SQL Improved'
category: witness-category
tags: [witness-category, witness, sql, steemit, steemitdev, steem, tools, downvote]
created: '2023-08-29T22:42:42Z'
updated: '2023-08-29T22:42:42Z'
url: /witness-category/@justyy/downvote-tool-fixed-sql-improved
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQnDdjiy8q9Hu5J3abyScXWuZEuPwRbFpngfkQCdbF75n/image.png
children: 4
votes: 123
payout: 28.593
---

@xpilar reported a problem two days ago:

![image.png](https://cdn.steemitimages.com/DQmQnDdjiy8q9Hu5J3abyScXWuZEuPwRbFpngfkQCdbF75n/image.png)

I checked that the underlying problem is the API took longer time expected to complete which resulted in Tool not working properly.

The [Tool](https://steemyy.com/who-downvote-you/) queries the SQLite DB for the downvote records in the last 365 days. 

Despite that I have slightly improved the SQL - but it may sometimes timeout due to the performance.

The SQLite is not ideal - which should really be replaced by MySQL or Posgres which are better in performance.

The [SQLite DB](https://helloacm.com/using-adodb-to-query-sqlite-in-vbscript/) is not suitable for multithreading.

And it may throw "sqlite3.OperationalError: database is locked" error when multiple threads are executing SQL on the same Table/DB.

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
