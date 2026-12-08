---
type: post
author: justyy
permlink: show-error-statistics-and-more-on-steem-load-balancer-node
title: Show Error Statistics and More on Steem Load Balancer Node
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, loadbalancer, steemitdev, steemtools]
created: '2024-10-18T17:15:06Z'
updated: '2024-10-18T17:15:06Z'
url: /hive-102132/@justyy/show-error-statistics-and-more-on-steem-load-balancer-node
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfVUkGjaZtqwVtTtfkX91fuu9bLLXtroib8XhwZAAKN5E/image.png
children: 2
votes: 155
payout: 35.691
---

I've been adding a few PRs to [Steem Load Balancer](https://github.com/doctorlai/steem-load-balancer):

![image.png](https://cdn.steemitimages.com/DQmfVUkGjaZtqwVtTtfkX91fuu9bLLXtroib8XhwZAAKN5E/image.png)

The changes are all deployed to:
- [steem.justyy.com](https://steem.justyy.com) - New York, USA
- [api.steemyy.com](https://api.steemyy.com) - London, UK

![image.png](https://cdn.steemitimages.com/DQmVvCE7Vvj7V8eRbYJDkaMj16ghLQqmedKUU7ADHbxRjTw/image.png)

Stats shown includes:
1. Requests Per Second: which is simply dividing total requests by the number of seconds since it was up.
2. Total Requests
3. [Uptime](https://helloacm.com/two-linux-api-added-uptime-and-cal/) shows how long since the Load Balancer was up and running.
4. The number of requests for each node (chosen)
5. The error counters - when the requests are forwarded to the chosen node, it might fail as well.

To investigate: it seems the failure rates are still quite high.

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
