---
type: post
author: justyy
permlink: steem-load-balancer-fix-a-crash-due-to-badrequesterror
title: 'Steem Load Balancer: Fix a Crash due to BadRequestError'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, dev, blog]
created: '2025-09-07T10:13:51Z'
updated: '2025-09-07T10:13:51Z'
url: /hive-102132/@justyy/steem-load-balancer-fix-a-crash-due-to-badrequesterror
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVUs7RcuxNyCnBxcXBCrPqDtEetB1H9d2fYbQor8x3FEt/6bdacb467e325e51bfa0af52db6a40d4.png
children: 0
votes: 220
payout: 21.361
---

Yesterday, https://steem.justyy.com crashed and showed "No valid node found". 
![6bdacb467e325e51bfa0af52db6a40d4.png](https://cdn.steemitimages.com/DQmVUs7RcuxNyCnBxcXBCrPqDtEetB1H9d2fYbQor8x3FEt/6bdacb467e325e51bfa0af52db6a40d4.png)

I've checked the log and it has thrown a "BadRequestError: request aborted" Error

![48e075a8895804ae6e35a35f43d65787.png](https://cdn.steemitimages.com/DQmY5wXUtPZVjbNVtXgnq2FBmHBLRbdMUXZwgWVntbvmHrb/48e075a8895804ae6e35a35f43d65787.png)

I've checked with ChatGPT, and here is the proper fix to avoid parsing the JSON twice (and forcing every request to be JSON)

https://github.com/DoctorLai/steem-load-balancer/commit/ec8397d7ae4b4aeb79dcb1dfd2d9d9887b4d2c3c
![image.png](https://cdn.steemitimages.com/DQmaMyyg3gWD2GNDmK8kEHm81oX2E5YRx8zKt7fBkpbmgeX/image.png)

I've deployed to both https://steem.justyy.com and https://api.steemyy.com and also uploaded a prebuilt image to:  **justyy/steem-load-balancer**


![image.png](https://cdn.steemitimages.com/DQmQqwX8FX4NeZAXAD6sDo2QKq27XFvRRjykjEA4KfjLcik/image.png)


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
