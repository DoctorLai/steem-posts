---
type: post
author: justyy
permlink: proposal-progress-well-rocksdb-fails-with-warnings
title: 'Proposal Progress: Well, rocksdb fails with warnings'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-08-04T13:23:54Z'
updated: '2025-08-04T13:23:54Z'
url: /hive-102132/@justyy/proposal-progress-well-rocksdb-fails-with-warnings
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmS7viaH4EJus5TJJzZpeSf5yuGfvkuhGZJuTh77DCVDz6/image.png
children: 0
votes: 115
payout: 21.438
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
In my [last post](https://steemit.com/witness-activities/@justyy/proposal-progress-96-compiled-on-ubuntu24-04), I shared that the build was 96% complete. Since then, I’ve made some progress — I got it to compile successfully inside the container.

However, when I did a full cleanup and tested with a fresh Docker build, it failed at 39%, specifically during the RocksDB compilation.

I suspect the issue didn’t appear earlier because RocksDB had already been compiled on Ubuntu 22.04 and was somehow being reused.

![image.png](https://cdn.steemitimages.com/DQmS7viaH4EJus5TJJzZpeSf5yuGfvkuhGZJuTh77DCVDz6/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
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
