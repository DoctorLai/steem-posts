---
type: post
author: justyy
permlink: accidentally-sent-back-600-steem-but-got-returned-thank-you
title: Accidentally Sent Back 600 STEEM but Got Returned - Thank you!
category: crypto
tags: [crypto, steem2sol, solana, swap, steemit, steem, steemitdev, tool]
created: '2024-03-18T03:23:30Z'
updated: '2024-03-18T03:34:51Z'
url: /crypto/@justyy/accidentally-sent-back-600-steem-but-got-returned-thank-you
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/steem-to-sol.jpg
children: 4
votes: 150
payout: 34.652
---

https://steemyy.com/images/steem-to-sol.jpg

Yesterday, [there was a problem in sending the SOL](https://steemit.com/sol/@justyy/steem2sol-a-failed-transaction-investigation-transactionexpiredblockheightexceedederror) I added the logics to send back STEEMs automatically when the API failed.

However, somehow, the transaction did succeed but it returned a failed state which triggered sending back the STEEM. Lucky that I didn't choose the [Retry logics](https://helloacm.com/simple-exponential-backoff-retry-class-in-c/) as this might actually empty the funds of pool.

The worst thing happened - even though I did double check aka [code review](https://helloacm.com/case-study-importance-of-code-review/) my code before I put it online. I should have it tested fully before it is deployed on production. I should have it tested on testnet.

But it did happen - very strange. Thus I have decided to revert this logics for now. As more complex the logics is, more likely it will go wrong. I may come back to revise this when I have more confidence.

At the time of writing, the [SOL](https://helloacm.com/introduce-to-solana-blockchain/) has soared to $200+

![image.png](https://cdn.steemitimages.com/DQma4VtTX4WgbQdWqGMcDjx7EMasEcbTPTg5iPWh9NaA8t7/image.png)


### Special thanks
@ghasemkiani is so nice to return the 600 STEEM back. Thank you!

![image.png](https://cdn.steemitimages.com/DQmc9AdJHhPhbhEppCiwkb3e3Qdqr2xBRu6aBEa7qUNBWMv/image.png)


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
