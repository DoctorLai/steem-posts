---
type: post
author: justyy
permlink: add-retry-to-steem-load-balancer-nodes
title: Add Retry to Steem Load Balancer Nodes
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, loadbalancer, devops]
created: '2024-09-25T09:26:54Z'
updated: '2024-09-25T09:26:54Z'
url: /hive-102132/@justyy/add-retry-to-steem-load-balancer-nodes
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfWpemKuAXCCH6ufVS3v581dtHyJEkWf9GAsLPrN56GrX/06724599b133902923a56e545574cc9.png
children: 0
votes: 173
payout: 33.294
---

I've let two Steem Load Balancer Nodes running - and was surprised to see they both crashed at some points:

London, UK: [api.steemyy.com](https://api.steemyy.com)
![06724599b133902923a56e545574cc9.png](https://cdn.steemitimages.com/DQmfWpemKuAXCCH6ufVS3v581dtHyJEkWf9GAsLPrN56GrX/06724599b133902923a56e545574cc9.png)

New York, USA: [steem.justyy.com](https://steem.justyy.com)
![2f5b3ba9570783cb25d3ba4af0c4ec1.png](https://cdn.steemitimages.com/DQmPgbEif654Qoga29dP2wyK3qC6LCGC6AVHs4siHYMQgrE/2f5b3ba9570783cb25d3ba4af0c4ec1.png)

I dig into the logs and fixed the problem by adding the Retry.

The reason it crashed was that when forwarding the Requests (GET or POST) to the chosen node, it might fail due to network intermitent issues.

The commit is [here](https://github.com/DoctorLai/steem-load-balancer/commit/c776c602f64e9f0dddefc4d52106c271f4f641e1).


![image.png](https://cdn.steemitimages.com/DQmWR2EBK3NLBEWjwTujWLx6vZPXrK9YBo1CNoGTVUh58ey/image.png)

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
