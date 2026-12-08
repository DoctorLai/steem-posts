---
type: post
author: justyy
permlink: witness-price-feed-due-to-node-version-update
title: 'Witness Price Feed: Due to Node Version Update'
category: witness-category
tags: [witness-category, witness, steem, node, npm, update, pricefeed]
created: '2024-11-09T10:38:03Z'
updated: '2024-11-09T10:38:03Z'
url: /witness-category/@justyy/witness-price-feed-due-to-node-version-update
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRqonCkeYFdASCbB1W6FVnKUJxXStdnfZsVogHsXZFycB/image.png
children: 0
votes: 195
payout: 38.002
---

I woke up this monring and foud out that my witness feed was stopped 8 hours ago:

![image.png](https://cdn.steemitimages.com/DQmRqonCkeYFdASCbB1W6FVnKUJxXStdnfZsVogHsXZFycB/image.png)


![image.png](https://cdn.steemitimages.com/DQmamu3HGxNyh8gM2LT4zGLFUkkKCr9mp5hyrQNem3TEWeR/image.png)

I promptly jumped out of bed and then started investigation.

It turned out that it was due to the node version upgrade last night before going to bed, and I forgot to update the pm2 process manager.

So, the fix is just to run `pm2 update`.

When you update Node.js with nvm, PM2 may still reference the old Node.js path because it caches the environment when you first run it.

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
