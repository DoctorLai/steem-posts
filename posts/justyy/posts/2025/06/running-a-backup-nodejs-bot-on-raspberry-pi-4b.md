---
type: post
author: justyy
permlink: running-a-backup-nodejs-bot-on-raspberry-pi-4b
title: Running a Backup NodeJs Bot on Raspberry Pi 4b
category: blog
tags: [blog, raspberrypi, vm, blockchain, steem, steemit, steemitdev, devops]
created: '2025-06-11T12:45:15Z'
updated: '2025-06-11T12:45:15Z'
url: /blog/@justyy/running-a-backup-nodejs-bot-on-raspberry-pi-4b
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPWC8T4HKYxjerdaZjtfZcnjbJaF78Jhp4rRn16eXZyre/image.png
children: 1
votes: 162
payout: 18.461
---

I've managed to run a nodejs bot on [Raspberry PI 4B](https://helloacm.com/visiting-the-raspberry-shop-in-cambridge-uk/) that listens to the steem blockchain and enqueue the messages (that contains the bot commands e.g. !ask, !thumbp) to database.

![image.png](https://cdn.steemitimages.com/DQmPWC8T4HKYxjerdaZjtfZcnjbJaF78Jhp4rRn16eXZyre/image.png)

The OS is old - so I've pinned the node version to v18 for now. As upgrading to 20, 22 or above requires fixing the dependencies which may not be trivial.

![image.png](https://cdn.steemitimages.com/DQmU3pKewqt8TJXhS2HNVEDjABjoVbcN4hQkQMRRq6jgbtU/image.png)

It costs maybe $5 or $10 a month to rent a Raspberry PI VM like this?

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
