---
type: post
author: justyy
permlink: steem2sol-the-profit-math-calculation
title: 'steem2sol: the profit  math calculation'
category: crypto
tags: [crypto, steem2sol, profit, steem, steemitdev, steemdev, solana, blog]
created: '2024-02-24T12:18:27Z'
updated: '2024-02-24T12:18:27Z'
url: /crypto/@justyy/steem2sol-the-profit-math-calculation
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/steem-to-sol.jpg
children: 3
votes: 286
payout: 33.137
---

https://steemyy.com/images/steem-to-sol.jpg

Is it profitable to make [steem2sol](https://steemyy.com/steem2sol.php)? Let's do some calculations:

I usually have $1000 USD worth of the coins in the pool. So, if $1000 USD is swapped, ideally, I should have 1% of profit which is $10 (not considering the coin price fluctuating) .

When the funds run low (e.g. 50% = $500), I should send the STEEM to exchange, and sell it as USDT, and then buy the SOL back and then withdraw to the pool to fill it up. There is a transaction fee per trade in the exchanges, and most importantly, a one-time withdraw fee is 0.02 SOL (in both MXEC and HTX), which is about $2 USD.

So, the fee is 0.02 SOL x 2 which is $4 per $1000 Swaps. This calculation does not consider the coin/change/transaction fee.

A better way of doing this, is to have some funds in the exchange, when there is a swap, in the exchange, we should invoke the API to sell STEEM, and buy SOL using the [limit order](https://helloacm.com/introduction-to-order-book-hft-high-frequency-trading-and-simple-strategy-buy-low-sell-high/) to make sure it is profitable . But this is complicated and sometimes risky as the price may fluctuate a lot causing the limit order not fulfilled.

### TLDR; So, I am just hoping $6 is enough to make both ends meet.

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
