---
type: post
author: justyy
permlink: running-witness-node-on-a-8gb-960gb-vps
title: Running Witness Node on a 8GB/960GB VPS?
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, cloudcone, steemit, steemitdev, devops]
created: '2025-02-19T10:49:06Z'
updated: '2025-02-19T10:49:06Z'
url: /hive-102132/@justyy/running-witness-node-on-a-8gb-960gb-vps
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmaCQ8cmkXvJpm5s84F1oWxNsoZR6DC8kJp6to3s1WYanY/image.png
children: 2
votes: 183
payout: 27.271
---

A few days ago, I spent $85 to buy a VPS from [CloudCone](https://justyy.com/out/cloudcone)

![image.png](https://cdn.steemitimages.com/DQmaCQ8cmkXvJpm5s84F1oWxNsoZR6DC8kJp6to3s1WYanY/image.png)

At first, I tried to deploy the hivemind. However, I changed my mind as the sync speed is slow. And there is no better way to download and unzip the hivemind snapshot given the disk space is only 960 GB [SSD](https://helloacm.com/how-to-check-hard-disk-type-nvme-ssd-on-servers-vms/).

So, I tried to run a simple witness backup node on this. $85 is a good price for a backup node.

And after about 2 days downloading the snapshot... I realise that I downloaded the wrong snapshot, causing segfault on startup.


![d9ffb5b6e51b2d3707f48db4d32ab5d.png](https://cdn.steemitimages.com/DQmVfC2TpxhnFsHuDcWAhDpTkzceZG2kih5LibhJaBeBhPs/d9ffb5b6e51b2d3707f48db4d32ab5d.png)


However, if I re-index from [block 1](https://steemyy.com/block.php?b=1) it seems fine. So very promising. Let's wait another 2 days to see how it goes.

I am not sure if 8GB is good enough to compile and build steemd, but using docker image (pre-built) seems fine so far.


![c5134fbf35a7e7824f4991d0c631661.png](https://cdn.steemitimages.com/DQmTSZ99E1TdHdYFP4JLQnkxED2PNCD9448DnLEKxXUzmwZ/c5134fbf35a7e7824f4991d0c631661.png)


![55a0173f5e110784adb8b9d4e8058ac.png](https://cdn.steemitimages.com/DQmXQF7sAF5JYhG8aMr2JiqRkc9M4T4UaYMsCWp9apwPwuD/55a0173f5e110784adb8b9d4e8058ac.png)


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
