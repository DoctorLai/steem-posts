---
type: post
author: justyy
permlink: how-many-accounts-on-steem-blockchain-official-nodes-say-3-65m-but-others-say-1-93m
title: How many accounts on STEEM Blockchain? Official Nodes say 3.65M but Others say 1.93M
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemd, steemit, steemitdev, condenser]
created: '2025-04-12T19:57:15Z'
updated: '2025-04-12T19:57:15Z'
url: /hive-102132/@justyy/how-many-accounts-on-steem-blockchain-official-nodes-say-3-65m-but-others-say-1-93m
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmYCVmirt68hifQ6tcomghopNq64b1oHwzmu4CS1A7nA83/image.png
children: 6
votes: 128
payout: 47.544
---

@kafio wrote: [Steem Data Analysis: Who Withdraws Rewards vs Builds SP?](https://steemit.com/hive-151113/@kafio/steem-data-analysis-who-withdraws-rewards-vs-builds-sp).

In the post, he said there are 3.65M accounts on steem, and I was surprised to see that. I did the verification:

![image.png](https://cdn.steemitimages.com/DQmYCVmirt68hifQ6tcomghopNq64b1oHwzmu4CS1A7nA83/image.png)


![image.png](https://cdn.steemitimages.com/DQmUR7HfaFfzEyytsSz7a6PiwEGK7uTt55kirhskZTy4GSN/image.png)


> $ curl -s --data '{"jsonrpc":"2.0", "method":"condenser_api.get_account_count", "params":[], "id":1}' https://api.steemit.com | jq
{
  "jsonrpc": "2.0",
  "result": 3657274,
  "id": 1
}

However, other nodes return 1.93M:

![image.png](https://cdn.steemitimages.com/DQmbqRR7DT5sHPsR3vSqpwfaUaAAb12vphBq8kuHe2uZoPM/image.png)

According to [ranking table](https://steemyy.com/ranking.php), 1.93M is more convincing.

I've created a issue:  https://github.com/steemit/steem/issues/3697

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
