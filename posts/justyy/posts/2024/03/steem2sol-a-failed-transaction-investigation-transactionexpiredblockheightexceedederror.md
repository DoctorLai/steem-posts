---
type: post
author: justyy
permlink: steem2sol-a-failed-transaction-investigation-transactionexpiredblockheightexceedederror
title: 'steem2sol: a failed transaction investigation (TransactionExpiredBlockheightExceededError)'
category: sol
tags: [sol, steem2sol, steem, crypto, blog, steemyy, steemswaps, steemit]
created: '2024-03-17T11:50:18Z'
updated: '2024-03-17T11:50:18Z'
url: /sol/@justyy/steem2sol-a-failed-transaction-investigation-transactionexpiredblockheightexceedederror
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmanBgszgypCJaB5tzurSFtEPEHknDyPAUAMBkhhmKpxGD/image.png
children: 3
votes: 104
payout: 35.143
---

@ghasemkiani sent me 600 STEEM for Swap yesterday at block [Block 83400658](https://steemyy.com/block.php?b=83400658)

![image.png](https://cdn.steemitimages.com/DQmanBgszgypCJaB5tzurSFtEPEHknDyPAUAMBkhhmKpxGD/image.png)

However, the [steem2sol](https://steemyy.com/steem2sol.php) failed and here is the error log:

Error transferring SOL: TransactionExpiredBlockheightExceededError: Signature XXX has expired: block height exceeded.

![image.png](https://cdn.steemitimages.com/DQmeTcg3y2YatvczRr3QApYhTsJYqDWFPRLPP7Wm9ZEfnnc/image.png)

For now. I have refunded the transaction at [Block 83421768](https://steemyy.com/block.php?b=83421768)

![image.png](https://cdn.steemitimages.com/DQmVrwHphFjx3rZzk2MTYZFsYzPrkhYWQr6DqyY3T9y4GzP/image.png)

### Investigation
I have checked the error, seems caused by network conjestion. I have amended the logics, so that when this happens, the STEEM will be returned immediately.

Some said that I could retry sending the SOL, however, this might seem a bit risky on my side (this could empty the account if the code/logics is buggy).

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
