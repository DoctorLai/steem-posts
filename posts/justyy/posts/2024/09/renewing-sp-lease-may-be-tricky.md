---
type: post
author: justyy
permlink: renewing-sp-lease-may-be-tricky
title: Renewing SP Lease may be tricky
category: blog
tags: [blog, steemit, thinking, rent, steem, lease, witness, steemitdev]
created: '2024-09-09T15:09:45Z'
updated: '2024-09-09T15:09:45Z'
url: /blog/@justyy/renewing-sp-lease-may-be-tricky
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSYdZBVccrG9bwdUKFFm9TDaT8eTu22VDibPPQEuKmLY4/image.png
children: 1
votes: 153
payout: 35.672
---

@hykwf678233 is kind to suggest that to add the support of [renewing SP](https://steemyy.com/rent-sp.php).

![image.png](https://cdn.steemitimages.com/DQmSYdZBVccrG9bwdUKFFm9TDaT8eTu22VDibPPQEuKmLY4/image.png)

> Xiaobao is my friend's account. She saw that the expiration time was 6 am on the 8th, but she didn't consider the time difference. So she sent a new commission at 9 am on the 8th Beijing time. In fact, can we consider launching a renewal function, which can also save the 5 days of withdrawal time, which is more cost-effective and naturally more people will come to rent.

The idea is simple:

If a previous delegation is still not expired, and a payment is received, then we should update the new expiry date for the delegation to be revoked.

However, there is a pitfall here. when the user sends less than the previous payment. For example, he/she only sends 1 STEEM. we should take into consideration this.

The solution is to work out the new expiry date (extended period) for the [new delegation](https://steemyy.com/delegators/?id=justyy), based on the new payment.

I'll need to carefully think about this. Stay tuned!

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
