---
type: post
author: justyy
permlink: steem2sol-failed-because-of-floating-arithmetic-precision-error
title: steem2sol failed because of floating arithmetic precision error
category: sol
tags: [sol, solana, crypto, steemyy, steem2sol, blog, steem, steemit]
created: '2024-03-24T09:45:21Z'
updated: '2024-03-24T09:45:21Z'
url: /sol/@justyy/steem2sol-failed-because-of-floating-arithmetic-precision-error
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/steem-to-sol.jpg
children: 2
votes: 112
payout: 37.685
---

![](https://steemyy.com/images/steem-to-sol.jpg)

There are [two swaps](https://steemyy.com/steem2sol.php) this morning, one succeeds and the other failed. 

I added the [Priority Fee](https://steemit.com/hive-102132/@justyy/fixed-the-steem2sol-swap-hopefully-by-adding-a-priority-fee-for-sending-sol) a few days ago, so that shouldn't be a problem anymore. When I looked into the log, I was surprised to find out that:

> Error transferring SOL: RangeError: The number 1034197046.9999999 cannot be converted to a BigInt because it is not an integer

So one paramerter to feed into the transfer [SOL](https://helloacm.com/introduce-to-solana-blockchain/) api is lamports, the smallest unit and it was like:

> amountSOL * solanaWeb3.LAMPORTS PER SOL

The amountSOL is 1.0341970473037272 which multiples 1000000000 somehow becomes 1034197046.9999999 However, I check the console in Chrome, the multiplication answer is different: 1034197047.3037271

Anyway, I just have to truncate the decima values and this should fix the problem.

Thank you for using the Swap tool!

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
