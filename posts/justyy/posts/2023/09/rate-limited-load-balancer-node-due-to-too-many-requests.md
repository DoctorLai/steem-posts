---
type: post
author: justyy
permlink: rate-limited-load-balancer-node-due-to-too-many-requests
title: Rate Limited Load Balancer Node due to Too Many Requests
category: witness-category
tags: [witness-category, witness, steem, steemitdev, steemdev, steemtools, load-balancer, cloudflare]
created: '2023-09-03T23:26:36Z'
updated: '2023-09-03T23:32:48Z'
url: /witness-category/@justyy/rate-limited-load-balancer-node-due-to-too-many-requests
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmTDhWarkKSCiEdmx1BEyT923Xwm23w4V64PwxyZFLdJpT/image.png
children: 4
votes: 155
payout: 28.657
---

The [STEEM Load Balance Node (hosted on CloudFlare Edge Technology)](https://helloacm.com/using-cloudflare-worker-serverless-technology-to-deploy-a-load-balancer-rpc-node-for-steem-blockchain/) has been rate limited due to exceeding 100K requests today.

## 429 Too Many Requests
CloudFlare 1027 Error - Over the Quota
![image.png](https://cdn.steemitimages.com/DQmTDhWarkKSCiEdmx1BEyT923Xwm23w4V64PwxyZFLdJpT/image.png)

## Requests Per Second
![image.png](https://cdn.steemitimages.com/DQmf5MXrHFVPkZSxi4Lkm1XnG7EhrX8bDVrubAz3YrZzGSJ/image.png)

## Requests Count
![image.png](https://cdn.steemitimages.com/DQmPPxwNwQgSHD75juDHZfsRpQm8Xyamuws3QW6C9MPfKxK/image.png)

It is on Free Plan - so it has a Hard-cap at 100K per day, and the quota will be reset at UTC-0, so should be available soon. This is the first time that it exceeds the requests limit.

As you probably notice, CloudFlare stops all the requests after exceeding 20%.

![image.png](https://cdn.steemitimages.com/DQmToJUq6YxaAAheDZwRDPLc11KsPhmCuDRuGTZnuDB4r9k/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
