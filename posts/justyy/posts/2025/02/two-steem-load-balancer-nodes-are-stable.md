---
type: post
author: justyy
permlink: two-steem-load-balancer-nodes-are-stable
title: Two Steem Load Balancer Nodes are Stable
category: crypto
tags: [crypto, buythedip, dip, steem, steemit, faith, blog]
created: '2025-02-03T16:43:18Z'
updated: '2025-02-03T16:43:18Z'
url: /crypto/@justyy/two-steem-load-balancer-nodes-are-stable
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPVqDZXGTfAnyoVAHfQGXKAE5wpZP1tfPxXTT1LrJWGrB/image.png
children: 0
votes: 119
payout: 32.811
---

I've fixed a critical bug:

See [this commit](https://github.com/DoctorLai/steem-load-balancer/commit/fb2fc202190ac34540f805cf196ed0c84c960866). This bug caused the node to crash when the host server failed to connect to any nodes - most likely the outbound connection was faulty due to network latency.

![image.png](https://cdn.steemitimages.com/DQmPVqDZXGTfAnyoVAHfQGXKAE5wpZP1tfPxXTT1LrJWGrB/image.png)

Then, I've restarted both nodes, and so far it seems fine:
![image.png](https://cdn.steemitimages.com/DQmZCdXTh63Q5dvbezFajaZnpRAxxFeo37dScHcEngojuPj/image.png)

Both nodes have been running more than a day. The timeout for requests have been set to 2 second, and the [Rate limit](https://helloacm.com/protect-the-blockchain-or-the-dapp-from-ddos-by-rate-limiting/) is set to 600 requests per 60 seconds.


![image.png](https://cdn.steemitimages.com/DQmPr141ncqQnEx6GKmPbmAWGRUJpEUJ3iJDR3hVVXTPnBK/image.png)


![image.png](https://cdn.steemitimages.com/DQmYNfNntZC5hxGPUE8DUAByg7fZZq2nvqEygUV1XdmDz3A/image.png)

I've continued features and bug fixes for the Steem Load Balancer Nodes which is open sourced here: https://github.com/DoctorLai/steem-load-balancer

I have deployed/maintained two:
- London, UK: https://api.steemyy.com
- Dallas, TX, USA: https://steem.justyy.com

See [witness nodes](https://steemyy.com/witness-nodes.php).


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
