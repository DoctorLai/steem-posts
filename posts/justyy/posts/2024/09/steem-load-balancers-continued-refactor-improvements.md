---
type: post
author: justyy
permlink: steem-load-balancers-continued-refactor-improvements
title: 'Steem Load Balancers: Continued Refactor/Improvements'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, loadbalancers, nodes]
created: '2024-09-22T18:13:00Z'
updated: '2024-09-22T18:13:00Z'
url: /hive-102132/@justyy/steem-load-balancers-continued-refactor-improvements
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/nodes.png
children: 0
votes: 113
payout: 32.415
---

I've spent a few hours today to improve the Three Steem [Load Balancers](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/), which are:

- [api.steemyy.com](https://api.steemyy.com): located at London, UK.
- [steem.justyy.com](https://steem.justyy.com): located at New York, USA.
- [steem.senior.workers.dev](https://steem.senior.workers.dev/): located at [CloudFlare Edge Network](https://helloacm.com/4-reasons-to-upgrade-the-cloudflare-free-plan-to-pro/) Please note that this has a **daily 100K requests cap**.

The first two are based on [Open Source](https://github.com/DoctorLai/steem-load-balancer/)

Here are [My witness nodes and servers](https://steemyy.com/witness-nodes.php)

https://steemyy.com/images/nodes.png

## Changes:
1. Filter out the nodes that do not meet `min_blockchain_version` which is set to 0.23.0 by default.
2. Set `max_age` caching value for GET requests only.
3. NODE_ENV=production to improve the performance.
4. Fix that only 5 servers maximum are chosen. For [cloudflare workers](https://helloacm.com/a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores/), there is a maximum 5 requests in parallel.
5. Add more logging.

![image.png](https://cdn.steemitimages.com/DQmdwKFiXkyD5PKoQsSXZqwKpXA6DE4uSHg7BHDWX5qnSLy/image.png)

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
