---
type: post
author: justyy
permlink: sharing-a-new-rpc-node-based-on-cloudflare-s-latest-snippet-techonlogy-api2-steemyy-com
title: Sharing  a new RPC node based on CloudFlare's latest "snippet" techonlogy (api2.steemyy.com)
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, cloudflare, edge, loadbalancer]
created: '2025-10-12T22:14:06Z'
updated: '2025-10-12T22:14:06Z'
url: /hive-102132/@justyy/sharing-a-new-rpc-node-based-on-cloudflare-s-latest-snippet-techonlogy-api2-steemyy-com
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRx5tSQhz7Thru71KaC8STQLdR8vRLBeCgEU3QVkDCxES/403dae44e6d30114a9f115bd1fc26023.png
children: 4
votes: 73
payout: 20.266
---

I’m excited to share a new RPC node powered by Cloudflare’s latest Snippet technology. Unlike traditional Cloudflare serverless Workers — which have a 100K daily request limit — this implementation runs directly on Cloudflare’s edge network with no such restrictions.

It’s part of the [Cloudflare Pro plan](https://helloacm.com/4-reasons-to-upgrade-the-cloudflare-free-plan-to-pro/) (which I use for steemyy.com, costing $20/month). Deployment was simple: I just added a DNS record for api2.steemyy.com and uploaded a small JavaScript snippet.

The [load balancer node](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/) is designed for high availability. Currently, due to Cloudflare’s upstream fetch constraints, each request is routed to either api.steemit.com or api.justyy.com, depending on which responds faster.

Try it out here: https://api2.steemyy.com/

![403dae44e6d30114a9f115bd1fc26023.png](https://cdn.steemitimages.com/DQmRx5tSQhz7Thru71KaC8STQLdR8vRLBeCgEU3QVkDCxES/403dae44e6d30114a9f115bd1fc26023.png)


![dd3ac298c412a05364de5c3cf3631406.png](https://cdn.steemitimages.com/DQmSSfWW9c8pDgk6MvuKCDynAsoovb9tVZNpBrLZtzwrGaP/dd3ac298c412a05364de5c3cf3631406.png)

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

<a href="https://justyy.com/out/bmc"><img src="https://cdn.steemitimages.com/DQmbux3pRFf41cbK2yxTXS2pJMrkLSSwcFuhVTELz4XQ8sw/image.png" /></a>

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
