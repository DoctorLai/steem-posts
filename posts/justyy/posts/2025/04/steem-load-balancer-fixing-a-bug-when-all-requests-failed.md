---
type: post
author: justyy
permlink: steem-load-balancer-fixing-a-bug-when-all-requests-failed
title: 'Steem Load Balancer: Fixing a Bug when All Requests Failed'
category: steem
tags: [steem, crypto, witness, steemit, steemitdev, devops, programming]
created: '2025-04-17T18:20:27Z'
updated: '2025-04-17T18:20:27Z'
url: /steem/@justyy/steem-load-balancer-fixing-a-bug-when-all-requests-failed
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWHanheaVndsvXSEiQmAdx6qYAMiPdXGcdPg8yrohqbRn/d426a4ab1478005eb7e9fa233e4c12f.png
children: 0
votes: 137
payout: 44.19
---

When all requests failed (the server has a intermediate network issue), the code breaks. This crashes the [load balancer](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/)'s container. 

I have to add this as a test even though this is unlikely to occur. A proper test would be to check the http response code in this case.

![d426a4ab1478005eb7e9fa233e4c12f.png](https://cdn.steemitimages.com/DQmWHanheaVndsvXSEiQmAdx6qYAMiPdXGcdPg8yrohqbRn/d426a4ab1478005eb7e9fa233e4c12f.png)

## Current Load Balancers
- https://api.steemyy.com (London, UK)
- https://steem.justyy.com (Dallas, TX, USA).

Open source: https://github.com/DoctorLai/steem-load-balancer

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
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
