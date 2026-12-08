---
type: post
author: justyy
permlink: adding-docker-compose-to-steem-load-balancer
title: Adding Docker Compose to Steem Load Balancer
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, programming, docker, docker-compose]
created: '2025-04-07T08:10:57Z'
updated: '2025-04-07T08:10:57Z'
url: /hive-102132/@justyy/adding-docker-compose-to-steem-load-balancer
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeatf1FcmR1CoCUw7KFjX6MJgMdNAZ8TsFxwd5Mcb6SKH/image.png
children: 0
votes: 184
payout: 46.079
---

A simple update that I added that allows you to start the [steem load balancer](https://github.com/DoctorLai/steem-load-balancer) via docker compose:

And I've also updated the latest image to docker hub.

You can now do:

```bash
source setup-env.sh
docker-compose up -d --build
```

PR: https://github.com/DoctorLai/steem-load-balancer/pull/16/files


![image.png](https://cdn.steemitimages.com/DQmeatf1FcmR1CoCUw7KFjX6MJgMdNAZ8TsFxwd5Mcb6SKH/image.png)


![image.png](https://cdn.steemitimages.com/DQmWdRnkbi9E7RY4Dcep3CjTkzGXN7aqkWhHtkypYbm9Kc2/image.png)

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
