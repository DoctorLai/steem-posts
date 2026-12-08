---
type: post
author: justyy
permlink: steem-apis-not-atomic
title: Steem APIs not atomic?
category: steem
tags: [steem, api, atomic, blog, programming]
created: '2025-03-23T20:09:00Z'
updated: '2025-03-23T20:09:00Z'
url: /steem/@justyy/steem-apis-not-atomic
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZ7YyGAf7JVokYw9X2SxiKrFXEfvtEGHCtAX49ZMDkteG/image.png
children: 0
votes: 145
payout: 22.532
---

## Atomic API
In API design, the term "atomic" refers to ensuring that operations are indivisible — they either complete fully or not at all. Think of it like a transaction in a database: either all changes happen, or none do. 

I noticed a few times that the steem APIs such as [steem.broadcast.delegateVestingShares](https://steemyy.com/sp-delegate-form/) and dsteem.broadcast.sendOperations will succeed but the API will return error.  Not sure how they happened in the first place?

![image.png](https://cdn.steemitimages.com/DQmZ7YyGAf7JVokYw9X2SxiKrFXEfvtEGHCtAX49ZMDkteG/image.png)

So, this will lead to [account emails](https://steemyy.com/reg.php) not sent properly or/and the lease status not updated correctly in [SP lease](https://steemyy.com/rent-sp.php).

## Account Emails
I've processed a dozens of records and the account details were sent out.  If you don't receive steem account details - please do get in touch.


![image.png](https://cdn.steemitimages.com/DQmcMnhNGDK1kB12jbswS9rvrtJMTiTNbcoPN5qds6VDNNW/image.png)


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
