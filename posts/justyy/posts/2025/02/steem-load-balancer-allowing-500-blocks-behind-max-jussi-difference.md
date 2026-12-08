---
type: post
author: justyy
permlink: steem-load-balancer-allowing-500-blocks-behind-max-jussi-difference
title: 'Steem Load Balancer: Allowing 500 Blocks Behind (Max Jussi Difference)'
category: hive-102132
tags: [hive-102132, witness-category, jussi, steem, steemit, steemitdev, loadbalancer, devops]
created: '2025-02-11T16:43:03Z'
updated: '2025-02-11T16:43:03Z'
url: /hive-102132/@justyy/steem-load-balancer-allowing-500-blocks-behind-max-jussi-difference
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSSKLvGX7hRQ3MDksrv5HCyiux6EB23h1S7fCd9v8Kso2/image.png
children: 0
votes: 158
payout: 27.905
---

I've noticed that many nodes were not chosen because the jussi number check failed (more than 100 blocks behind the latest one). I am not sure why but those nodes seemed OK.

![image.png](https://cdn.steemitimages.com/DQmSSKLvGX7hRQ3MDksrv5HCyiux6EB23h1S7fCd9v8Kso2/image.png)

Thus, I have relaxed the [max_jussi_number_diff](https://github.com/DoctorLai/steem-load-balancer/commit/ef8f3433a29426c4bba9ad9a9ff4c8752e990faa)

![image.png](https://cdn.steemitimages.com/DQmTMjGQpxDZ7XyLqNkJwSmcUJMo1ZdtaNCqrB3VqxjLhHS/image.png)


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
