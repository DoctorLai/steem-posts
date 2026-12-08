---
type: post
author: justyy
permlink: don-t-send-sbd-to-swap-tools-yet
title: Don't send SBD to Swap Tools... yet
category: steem
tags: [steem, crypto, steem2eth, refund, blog, sbd, steemitdev, steemit]
created: '2024-02-18T12:58:48Z'
updated: '2024-02-18T12:58:48Z'
url: /steem/@justyy/don-t-send-sbd-to-swap-tools-yet
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSH7ToUDUpfFUw89bmTwo83DooZYYDtayw4KGidoDePM5/image.png
children: 1
votes: 272
payout: 30.049
---

A few while ago, the SBD swaps are [disabled](https://steemit.com/crypto/@justyy/disabling-sbd-swaps-temporarily-because), and @starrouge sent some SBDs two days ago.

The tool actually crashed a bit and failed to include it in the database, because the ticker SBD/ETH actually returned NULL somehow, throwing [an exception](https://helloacm.com/the-true-exception-handlers-in-php-and-javascript/) that the "NaN" cannot be put into the database.

I have to manually fix this and refunded the [transaction](https://steemyy.com/block.php?b=82595226).

![image.png](https://cdn.steemitimages.com/DQmSH7ToUDUpfFUw89bmTwo83DooZYYDtayw4KGidoDePM5/image.png)

So, for now, please don't send any SBD to the swap tools, thank you. (I 've also fixed the error when ticker returns NULL).


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
