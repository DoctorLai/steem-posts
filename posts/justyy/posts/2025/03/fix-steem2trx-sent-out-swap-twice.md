---
type: post
author: justyy
permlink: fix-steem2trx-sent-out-swap-twice
title: 'Fix: steem2trx sent out swap twice'
category: steem
tags: [steem, steemit, swaptools, defi, steem2trx, steemyy, steemitdev, steemtools]
created: '2025-03-01T10:29:27Z'
updated: '2025-03-01T10:29:27Z'
url: /steem/@justyy/fix-steem2trx-sent-out-swap-twice
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdRA134owdzfvyApasWkAswSZvj73EgdYS3EoxpCxLprk/image.png
children: 0
votes: 193
payout: 27.34
---

The [steem2trx](https://steemyy.com/steem2trx.php) swap sent out a swap twice. This was reported by @obaoba and he is very kind to return the amount of the second swap.

The bug was due to a timing issue. We need to mark the transaction as pending immediately to prevent it from being picked up again.

This issue also existed in other swap tools, but I’ve fixed them all—fortunately, before any wallets were drained.

![image.png](https://cdn.steemitimages.com/DQmdRA134owdzfvyApasWkAswSZvj73EgdYS3EoxpCxLprk/image.png)

![image.png](https://cdn.steemitimages.com/DQmTfR14AaL7uWKwKr1FcumEsY564ZjureBjx79FTszShhY/image.png)

![image.png](https://cdn.steemitimages.com/DQmNuAvzikg5Y74qTKMAiXaoS7nQkyZNtHH3sSi4rvbA4pt/image.png)


![image.png](https://cdn.steemitimages.com/DQmRj1fFUvXvY6P7yUAXrH2sxhFYchrmzCfsx4tSijjPvfv/image.png)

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
