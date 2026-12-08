---
type: post
author: justyy
permlink: using-primary-unique-key-in-database-to-improve-resilience-by-spawning-multiple-readers
title: Using Primary/Unique Key in Database to Improve Resilience by Spawning Multiple Readers
category: hive-102132
tags: [hive-102132, witness-category, witness, witness-tech, programming, database, readers, writers]
created: '2025-02-24T14:38:42Z'
updated: '2025-02-24T14:38:42Z'
url: /hive-102132/@justyy/using-primary-unique-key-in-database-to-improve-resilience-by-spawning-multiple-readers
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdcvQdVxs8u7ibxVAyQBNGP1bsLBntWHti3rRGGsE6U4E/6c67087ba66ce6d53c7a4c8cb983821.png
children: 0
votes: 92
payout: 23.641
---

The [Steem Blockchain Bots](https://steemyy.com/bots.php) is based on the following design:

1. A reader process monitors the latest transactions on steem blockchain, and writes the corresponding command e.g. !ask to database.
2. A writer process reads the latest command, and performs the corresponding bot action and then finally post a comment.

If there is only 1 reader, when the reader is down/offline for maintenance, the latest transactions may be missed. Therefore, I've spawned additional multiple readers and ensure only single record is inserted into the [database](https://helloacm.com/python-bash-script-to-print-the-optimized-parameters-for-mysql-servers/), thanks to the primary/unique key enforcement criteria.

This greatly improves the resilience.

> As shown, only 1 writes, other readers fails with DUP_KEY error
![6c67087ba66ce6d53c7a4c8cb983821.png](https://cdn.steemitimages.com/DQmdcvQdVxs8u7ibxVAyQBNGP1bsLBntWHti3rRGGsE6U4E/6c67087ba66ce6d53c7a4c8cb983821.png)


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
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
