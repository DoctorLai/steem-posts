---
type: post
author: justyy
permlink: steemit-post-price-showed-usdna
title: SteemIt Post Price Showed $NA
category: blog
tags: [blog, steem, steemit, steemitdev, crypto, design, system, systemdesign]
created: '2023-10-27T15:21:18Z'
updated: '2023-10-27T15:21:18Z'
url: /blog/@justyy/steemit-post-price-showed-usdna
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZSm4FKH3zh54LfqxnwjG59q7hAb9iuyUsAZ1rBgarE7Z/image.png
children: 10
votes: 145
payout: 28.415
---

You may notice that yesterday? the steemit posts showed $NA for some time.

![image.png](https://cdn.steemitimages.com/DQmZSm4FKH3zh54LfqxnwjG59q7hAb9iuyUsAZ1rBgarE7Z/image.png)

This was likely caused by the inaccessibility to the ticker server. So, when the server (that we fetch the price) was down, the calculation in rewards shown Na (Not Available).

This is [a single point of failure](https://helloacm.com/avoid-single-point-of-failures-by-introducing-multiple-master-backup-reader-node-on-steem-bot-applications/) - we can avoid this by adding a separate server or source of truth. So we can send 2 requests in parallel e.g. Promise.All, and return the average of it - and if a server is down, we still have one data - which is good enough.

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
