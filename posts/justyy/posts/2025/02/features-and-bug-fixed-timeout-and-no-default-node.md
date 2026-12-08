---
type: post
author: justyy
permlink: features-and-bug-fixed-timeout-and-no-default-node
title: 'Features and Bug Fixed: Timeout and No Default Node'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, load-balancer, steemitdev]
created: '2025-02-02T09:44:42Z'
updated: '2025-02-02T09:44:42Z'
url: /hive-102132/@justyy/features-and-bug-fixed-timeout-and-no-default-node
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfR9hGUrMHuGofhoR769Cq6hSyDhjDmaCyPqk1rgZTyEv/d1974f9b01d88bedc72eb9f4595d933.png
children: 0
votes: 213
payout: 33.619
---

I've continued features and bug fixes for the Steem Load Balancer Nodes which is open sourced here: https://github.com/DoctorLai/steem-load-balancer

I have deployed/maintained two:
- London, UK: https://api.steemyy.com
- Dallas, TX, USA: https://steem.justyy.com

See [witness nodes](https://steemyy.com/witness-nodes.php).

## Timeout for requests
[This commit](https://github.com/DoctorLai/steem-load-balancer/commit/5bea282c0a50fe1d89a8fa0215ca9d0c79b2296d) adds a timeout setting for the requests so they don't hang the process and slow down the [Load Balancer](https://helloacm.com/what-does-aws-do-with-unhealthy-instance-under-load-balancer/).

## No default nodes
There is a bug when all nodes are not accessible (unlikely, but when the host server has outbound connection problem), a default node will be chosen, however, there is a bug - which is fixed by simply returning 500 error code.

[See this commit](https://github.com/DoctorLai/steem-load-balancer/commit/ae2b6b6502cc18377ca7e9904580db3b6267e4b9)
![d1974f9b01d88bedc72eb9f4595d933.png](https://cdn.steemitimages.com/DQmfR9hGUrMHuGofhoR769Cq6hSyDhjDmaCyPqk1rgZTyEv/d1974f9b01d88bedc72eb9f4595d933.png)


![image.png](https://cdn.steemitimages.com/DQmYtAwhpYddUtxaFsVPbvJFQY2cPA9S35McVRSmYn9R5h8/image.png)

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
