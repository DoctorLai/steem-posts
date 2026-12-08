---
type: post
author: justyy
permlink: improve-proposal-upvoted-checking-from-o-n-2-to-o-n
title: Improve proposal upvoted checking from O(N^2) to O(N)
category: witness-category
tags: [witness-category, steem, steemitdev, wallet, opensource, github]
created: '2025-04-09T11:34:39Z'
updated: '2025-04-09T11:34:39Z'
url: /witness-category/@justyy/improve-proposal-upvoted-checking-from-o-n-2-to-o-n
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmT7Jy3HtWXqAdT71cewJ821dYXHNyWTSJhQHShkiex2gB/image.png
children: 2
votes: 158
payout: 24.069
---

The idea is to use [a hash set](https://helloacm.com/javascripts-hashset-implementation-using-hash-map/) to reduce the time complexity from O(N^2) to O(N) through the O(1) lookup, instead of linear lookup via indexOf.

Merge a PR: https://github.com/steemit/wallet/pull/249
![image.png](https://cdn.steemitimages.com/DQmT7Jy3HtWXqAdT71cewJ821dYXHNyWTSJhQHShkiex2gB/image.png)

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
