---
type: post
author: justyy
permlink: pm2-process-crashed-with-segfault
title: PM2 Process Crashed with SegFault
category: blog
tags: [blog, pm2, crypto, processes, steemit, steem, steemitdev, segfault]
created: '2024-06-09T09:52:51Z'
updated: '2024-06-09T09:52:51Z'
url: /blog/@justyy/pm2-process-crashed-with-segfault
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNhwKsWUuCbrfDNhwcKTiHhPkn7XBUxMrvY5k13WBWkMK/fc95a5951bd01ce7a1de4e90cdf6059.png
children: 2
votes: 147
payout: 30.411
---

I've observed several cases occasionally from time to time (it happens once every few months) that the Processes that are run by PM2 Process Manager (NodeJS) have crashed with Segfault:

![fc95a5951bd01ce7a1de4e90cdf6059.png](https://cdn.steemitimages.com/DQmNhwKsWUuCbrfDNhwcKTiHhPkn7XBUxMrvY5k13WBWkMK/fc95a5951bd01ce7a1de4e90cdf6059.png)

A restart with `pm2 restart` is fine but the root cause of this may be due to the hardware or code error.

The [bots applications](https://steemyy.com/bots.php) that are affected:
- !bing
- !info
- !price
- !ask (ChatGPT)
- !thumbup


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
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
