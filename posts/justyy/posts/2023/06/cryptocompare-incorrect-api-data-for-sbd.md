---
type: post
author: justyy
permlink: cryptocompare-incorrect-api-data-for-sbd
title: CryptoCompare Incorrect API Data for SBD
category: crypto
tags: [crypto, sbd, steem, blog, api]
created: '2023-06-04T10:24:06Z'
updated: '2023-06-04T10:24:06Z'
url: /crypto/@justyy/cryptocompare-incorrect-api-data-for-sbd
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPMCGma9Wbz2DUYsMByY1RHarYMAmZX1xoF1bpEzsJL6a/image.png
children: 4
votes: 666
payout: 31.838
---

The SBD price returned by CryptoCompare API seems incorrect:

> $ curl -s -X GET "https://min-api.cryptocompare.com/data/price?fsym=SBD&tsyms=USDT"
> {"USDT":0.16}

However, as you probably notice: the Steem Dollars (SBD) has been unpegged to USD for a long time - currently around $2.

It was causing the problem of the [Crypto Query API](https://helloacm.com/bash-script-to-query-and-monitor-the-crypto-prices-exchange-rate-to-fiat/) - so I have removed CryptoCompare for SBD pairs.

![image.png](https://cdn.steemitimages.com/DQmPMCGma9Wbz2DUYsMByY1RHarYMAmZX1xoF1bpEzsJL6a/image.png)



![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
