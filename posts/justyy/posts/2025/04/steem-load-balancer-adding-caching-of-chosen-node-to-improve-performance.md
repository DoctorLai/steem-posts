---
type: post
author: justyy
permlink: steem-load-balancer-adding-caching-of-chosen-node-to-improve-performance
title: 'Steem Load Balancer: Adding Caching of Chosen Node to Improve Performance'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, loadbalancer, programming, steemit, steemitdev]
created: '2025-04-14T20:41:27Z'
updated: '2025-04-14T20:41:27Z'
url: /hive-102132/@justyy/steem-load-balancer-adding-caching-of-chosen-node-to-improve-performance
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSPNr4vXqqQqY7pjUGUkiHBPjQ7LhugPsSMxb2t6ygZAL/image.png
children: 3
votes: 164
payout: 39.754
---

I've spent much effort in optimising the algorithm for the Steem Load Balancer: https://github.com/DoctorLai/steem-load-balancer/

## Steem Load Balancers
- https://api.steemyy.com (London, UK)
- https://steem.justyy.com (Dallas, TX, USA)

For other nodes: see [here](https://steemyy.com/witness-nodes.php)

## Cache
The recent changes have introduced the caching for the last chosen node. This will improve performance and reduces the number of "poking" requests significantly.

"poking" requests are sent to a list of steem candidate RPC nodes to measure the latency i.e. a fastest node will be chosen to serve the request.

![image.png](https://cdn.steemitimages.com/DQmSPNr4vXqqQqY7pjUGUkiHBPjQ7LhugPsSMxb2t6ygZAL/image.png)

I've also added more tests.


![image.png](https://cdn.steemitimages.com/DQmU7CndqbeKugxXHJ4xS3DhH2Ud48wLZPj7jspkwXHrHqr/image.png)


See [core changes](https://github.com/DoctorLai/steem-load-balancer/blob/main/index.js#L438C1-L477C4)
![image.png](https://cdn.steemitimages.com/DQmaV8Nc9ST4sGMDbJ5RJ7maQmkTA7zrLT6U1k37m2U6MqK/image.png)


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
