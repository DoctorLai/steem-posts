---
type: post
author: justyy
permlink: some-advices-to-improve-the-slow-queries-recent-steemit-crash-incidence
title: Some Advices to Improve the Slow Queries (Recent Steemit Crash Incidence)
category: steem
tags: [steem, blog, programming, steemit, steemdev, steemitdev, hivemind]
created: '2023-08-31T09:29:57Z'
updated: '2023-08-31T09:33:30Z'
url: /steem/@justyy/some-advices-to-improve-the-slow-queries-recent-steemit-crash-incidence
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUFhQQSbTcvKjeirQq3uR9qBC7cStqk1N9tB3nRL2pKhC/image.png
children: 6
votes: 41
payout: 34.552
---

The recent downtime of SteemIt UI (Condenser) is due to two slow APIs that impacted the hivemind server. According to @ety001

![image.png](https://cdn.steemitimages.com/DQmUFhQQSbTcvKjeirQq3uR9qBC7cStqk1N9tB3nRL2pKhC/image.png)

Currently, the service has resumed normal (it seems, but sometimes page takes time to load), but this is not the first time that the steemit site is down due to the same reason.

Here are a few suggestions that we can try:
1. seek ways to improve the efficiency of those two queries e.g. add proper [caching](https://helloacm.com/beginners-introduction-to-php-memcached/)/indices
2. isolate the APIs to not to impact the whole sites
3. seek alternatives to replace the slow APIs (deprecate them)
4. upgrade hardware (e.g. [SSD/NVme](https://helloacm.com/testing-the-hddssd-disk-speed-on-vpsdedicated-server/))

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
