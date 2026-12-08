---
type: post
author: justyy
permlink: how-to-unzip-while-download-the-snapshot-node-api2-justyy-com-recovered
title: How to Unzip while Download the Snapshot? Node api2.justyy.com recovered
category: hive-102132
tags: [hive-102132, witness-category, steem, witness, unzip, blog, tech, steemitdev]
created: '2025-01-25T09:09:12Z'
updated: '2025-01-25T09:09:12Z'
url: /hive-102132/@justyy/how-to-unzip-while-download-the-snapshot-node-api2-justyy-com-recovered
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmW3Ps6m4XTfk37FiEok832ScC1GfMDPYw46PMekGF6mSW/4c45d3b5b70f6f47e7a9091c1399679.png
children: 0
votes: 169
payout: 33.128
---

I've recovered the backup RPC/Seed node: api2.justyy.com and seed2.justyy.com due to a hardware failure (PDU). The server is a dedicated server so hardware problem is also a concern (e.g. harddisk failing).

The server has only 1 TB - so first I downloaded (as usualy) the snapshot from @ety001 's server https://files.steem.fans and unzipped, however, this causes problem as there was no enough disk space left.


![4c45d3b5b70f6f47e7a9091c1399679.png](https://cdn.steemitimages.com/DQmW3Ps6m4XTfk37FiEok832ScC1GfMDPYw46PMekGF6mSW/4c45d3b5b70f6f47e7a9091c1399679.png)

## The solution (learn something new every day)
is to unzip while downloading...  This is particularly useful if the server has a limited hard disk space (less than 1 TB) in this case.

> (wget -c -O- https://files.steem.fans/hetzner/steem_api_20250120.tar.lz4 | lz4 -d -v | tar x -v)

It takes about 8 hours. 

![d12a2ac73f8799b3a51651b987c6c3b.png](https://cdn.steemitimages.com/DQmWoTYavHxbjprMJ5LYiXp18gmbTQLqbJ1dGja2HTaymm1/d12a2ac73f8799b3a51651b987c6c3b.png)

![6eff184d72dead0f1000adc449569aa.png](https://cdn.steemitimages.com/DQmXEnaqvFHvQtKeW6y36PCPca3iCDn3dtRMwrcUmReGMht/6eff184d72dead0f1000adc449569aa.png)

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
