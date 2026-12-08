---
type: post
author: justyy
permlink: coingecko-api-403-forbidden
title: CoinGecko API 403 Forbidden
category: crypto
tags: [crypto, api, coingecko, blog, programming]
created: '2023-06-03T09:42:39Z'
updated: '2023-06-03T09:42:39Z'
url: /crypto/@justyy/coingecko-api-403-forbidden
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZHKMF9ByYEiUbEKRqvHVzsSnNKy22Lr7nghzzDSvAcK5/image.png
children: 6
votes: 617
payout: 30.983
---

The [Crypto Price Query API](https://helloacm.com/bash-script-to-query-and-monitor-the-crypto-prices-exchange-rate-to-fiat/) invokes APIs from several exchanges, and then compute the average.

One of the API is CoinGecko, but it seems return 403. I have set the User-agent in the header:

![image.png](https://cdn.steemitimages.com/DQmZHKMF9ByYEiUbEKRqvHVzsSnNKy22Lr7nghzzDSvAcK5/image.png)

It is likely the IP is blocked. The Crypto API runs at [CloudFlare Worker (Serverless)](https://helloacm.com/a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores/).

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
