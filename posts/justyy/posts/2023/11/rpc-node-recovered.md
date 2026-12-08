---
type: post
author: justyy
permlink: rpc-node-recovered
title: RPC Node Recovered
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, steemd, rpc]
created: '2023-11-15T11:04:03Z'
updated: '2023-11-15T11:04:03Z'
url: /hive-102132/@justyy/rpc-node-recovered
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmegHUdYiiuW3zVdWRvjj6CXcjcgYv6GvioWBFLL1Wbqg4/image.png
children: 2
votes: 151
payout: 28.003
---

After a few days, my RPC node https://api.justyy.com is restored and fully functional again !

![image.png](https://cdn.steemitimages.com/DQmegHUdYiiuW3zVdWRvjj6CXcjcgYv6GvioWBFLL1Wbqg4/image.png)

## Lessons learned
sometimes the node may seem stuck - and the `./run.sh logs` doesn't seem to print anymore, but the node is still trying very hard to catch up the latest blocks.

I restarted a few times which I shouldn't have as it was working fine, but I thought the steemd was down :( thus delaying the process of recovery.

You can verify by:
1. visit the node URL to see if the "jussi_number" is incrementing
2. Use this command to print the raw log `tail -f /var/lib/docker/containers/*/*-json.log`

![image.png](https://cdn.steemitimages.com/DQmTNLrvZU46VaXLwQrMBxWcnYPk4aNzRbDTQMtyp6UG9HV/image.png)



![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
