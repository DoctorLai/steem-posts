---
type: post
author: justyy
permlink: fixed-the-steem2sol-swap-hopefully-by-adding-a-priority-fee-for-sending-sol
title: Fixed the Steem2SOL Swap (hopefully) by adding a Priority Fee for sending SOL
category: hive-102132
tags: [hive-102132, witness-category, witness, crypto, steem2sol, solana, steemit, steemitdev]
created: '2024-03-21T12:12:42Z'
updated: '2024-03-21T12:12:42Z'
url: /hive-102132/@justyy/fixed-the-steem2sol-swap-hopefully-by-adding-a-priority-fee-for-sending-sol
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXjTBAaGA74JagDFJefQ5etUK56r8NhM8Tzm4EKQwZ48Z/image.png
children: 1
votes: 93
payout: 38.518
---

Recently, there are a few [steem2sol](https://steemyy.com/steem2sol.php) swaps that failed with the same error that I mentioned a few days ago [steem2sol: a failed transaction investigation (TransactionExpiredBlockheightExceededE](https://steemit.com/sol/@justyy/steem2sol-a-failed-transaction-investigation-transactionexpiredblockheightexceedederror)

I was reading this:
https://solana.com/developers/guides/advanced/how-to-use-priority-fees

And I think the problem is that when the [SOL network](https://helloacm.com/introduce-to-solana-blockchain/) is congested, the transactions without setting a Priority Fees may be likely to fail.

Thus, I have added the priority fee when transfering the SOL (the last step of the swap!) and hopefully this should address the issue!.


![image.png](https://cdn.steemitimages.com/DQmXjTBAaGA74JagDFJefQ5etUK56r8NhM8Tzm4EKQwZ48Z/image.png)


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
