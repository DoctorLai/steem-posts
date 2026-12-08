---
type: post
author: justyy
permlink: sunset-rpc-lb-on-azure
title: Sunset RPC LB on Azure
category: witness-category
tags: [witness-category, witness, steem, steemit, steemitdev, steemdev, rpc, loadbalancer]
created: '2023-11-25T10:51:45Z'
updated: '2023-11-25T10:51:45Z'
url: /witness-category/@justyy/sunset-rpc-lb-on-azure
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 0
votes: 1405
payout: 27.92
---

I am sunsetting the Steem RPC Node at azure, i.e.:  https://justyy.azurewebsites.net/api/steem

See original post: https://steemit.com/witness-category/@justyy/a-new-load-balancer-for-steem-blockchain-on-serverless-azure-function

### This node has been running for 3 years, but unfortunately this is not sustainable due to costs, especially lately, there is much traffic to this node.
Azure functions currently have free 1M Requests free tier per month, and additional $0.2 per M. However, this does not include the ingress/outgress traffic which is causing a huge billing, in this LB node, as the azure function will send traffic to other nodes worldwide.

Same reasons apply to [AWS Lambda function](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/). I may consider **opening source** these two, if you are intereseted.


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)
