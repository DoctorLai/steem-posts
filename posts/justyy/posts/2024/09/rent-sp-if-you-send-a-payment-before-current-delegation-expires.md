---
type: post
author: justyy
permlink: rent-sp-if-you-send-a-payment-before-current-delegation-expires
title: 'Rent SP: If you send a payment before current delegation expires...'
category: hive-102132
tags: [hive-102132, witness-category, steem, delegation, rent, sp, steemit, steemitdev]
created: '2024-09-08T11:39:15Z'
updated: '2024-09-08T11:39:15Z'
url: /hive-102132/@justyy/rent-sp-if-you-send-a-payment-before-current-delegation-expires
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSJuJ2emYt4hbpXkQ34ChgfTfNnyBoxvyoATkjpjwzFsL/image.png
children: 4
votes: 144
payout: 37.375
---

If your current [SP lease](https://steemyy.com/rent-sp.php) hasn't expired but you send another payment to start a new lease, then things may not work as expected.

See below:
![image.png](https://cdn.steemitimages.com/DQmSJuJ2emYt4hbpXkQ34ChgfTfNnyBoxvyoATkjpjwzFsL/image.png)

So, here is what happens:
1. @xiaobao's  previous delegation was expected to expire at 	2024-09-08 06:00:00
2. He sent a new payment at 2024-09-08 01:09:42 which is before the expiry date (see above)
3. Ideally, this should cancel the previous delegation but somehow there was a bug.

What actually happened is that:  the new delegation was given, but when the timestamp passed 2024-09-08 06:00:00, the delegation was cancelled. Because on steem blockchain, you can only have one delegation at the same time.

I've manually [delegate to @xiaobao](https://steemyy.com/steemit-tools/block.php?b=88436593) to fix this issue.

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
