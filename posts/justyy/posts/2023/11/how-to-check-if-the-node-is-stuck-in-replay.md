---
type: post
author: justyy
permlink: how-to-check-if-the-node-is-stuck-in-replay
title: How to Check if the Node is Stuck in Replay?
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, rpc, replay]
created: '2023-11-14T14:42:09Z'
updated: '2023-11-14T14:42:09Z'
url: /hive-102132/@justyy/how-to-check-if-the-node-is-stuck-in-replay
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWgDcrH2Z3YD5UNPxxJgNTQxhhYQ5c456uqmwdtLEc4bg/image.png
children: 2
votes: 985
payout: 27.244
---

I've again re-downloaded the latest snapshot from @ety001 which was about 3 weeks old. I then replayed it again, previously, the node was stuck after a while at some certain block number. 

![image.png](https://cdn.steemitimages.com/DQmWgDcrH2Z3YD5UNPxxJgNTQxhhYQ5c456uqmwdtLEc4bg/image.png)

From the screenshot, we are still not sure if this goes smooth, but here is a way to find out if the node is still alive:

You visit the RPC Node URL:


![ce4358db7e2314b463bcf2f4e02b9b5.png](https://cdn.steemitimages.com/DQmfMfnRrhqeHsXBQrWiV7QURfxojzxLvMMHGNY3bDuw5cP/ce4358db7e2314b463bcf2f4e02b9b5.png)

And if the jussi number is increasing, it means currently it is ok - still catching up, but if it stays the same for some time (a few minute), then something isn't right, you may have to restart the steemd process.

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
