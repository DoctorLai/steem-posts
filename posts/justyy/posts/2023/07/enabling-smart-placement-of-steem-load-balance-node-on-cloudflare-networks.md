---
type: post
author: justyy
permlink: enabling-smart-placement-of-steem-load-balance-node-on-cloudflare-networks
title: Enabling Smart Placement of STEEM Load Balance Node on CloudFlare Networks
category: steem
tags: [steem, blog, rpc, node, loadbalancer, cloudflare, steemit, steemitdev]
created: '2023-07-22T11:09:42Z'
updated: '2023-07-22T11:09:42Z'
url: /steem/@justyy/enabling-smart-placement-of-steem-load-balance-node-on-cloudflare-networks
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmTEAM7ViGwce5MDBMTJmiARaPGchct6qwak329RN3xGSv/image.png
children: 4
votes: 124
payout: 29.5
---

I have enabled the "Smart Placement" for the STEEM RPC Node: https://steem.senior.workers.dev/


![image.png](https://cdn.steemitimages.com/DQmTEAM7ViGwce5MDBMTJmiARaPGchct6qwak329RN3xGSv/image.png)


For more information, please visit this: https://developers.cloudflare.com/workers/configuration/smart-placement/

Ideally, this will shorten the latency of the requests. The request will be served to a cloudflare worker server that is close to a backend STEEM RPC node.


![image.png](https://cdn.steemitimages.com/DQmcxYadToJvMoPm516vG38kjc3LaxUBa6oS8D4kk6gVBbu/image.png)

For example, if I do this:

```bash
curl -s -I https://steem.senior.workers.dev/ | grep cf-placement
cf-placement: remote-FRA
```
It shows that the request is being served to remote-FRA


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
