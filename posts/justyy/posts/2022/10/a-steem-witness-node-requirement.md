---
type: post
author: justyy
permlink: a-steem-witness-node-requirement
title: A Steem Witness Node Requirement
category: hive-102132
tags: [hive-102132, witness-category, witness, steemit, steemdev, steemitdev, vps, blog]
created: '2022-10-06T21:54:45Z'
updated: '2022-10-06T21:54:45Z'
url: /hive-102132/@justyy/a-steem-witness-node-requirement
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQ8J1Fj4k2zgkznUHSHUwZr9R9fjyk93pTvNDu54kxFA6/image.png
children: 1
votes: 185
payout: 29.703
---

![image.png](https://cdn.steemitimages.com/DQmQ8J1Fj4k2zgkznUHSHUwZr9R9fjyk93pTvNDu54kxFA6/image.png)

Steem is based on DPOS (Delegated Proof of Stake), thus requiring less CPU resources than POW e.g. bitcoins.

As of today, one of my witness node consumes the following:

- 397 GB or steem directory including the blockchain data - you can download a snapshot from https://files.steem.fans/ for a faster replay/reindex.
- slightly more than 2G RAM used. 

![image.png](https://cdn.steemitimages.com/DQmf92CvvHZe63BLgTqyzGaEEMZZ7fXYbTZBetiFCnan6gu/image.png)

For a witness node, here are the plugins that I turn on on my node

```
plugin = witness block_api webserver condenser_api
```
You probably  only need to turn on `witness`. The other plugins are for local services.

So, to run a [Steem Witness Node](https://steemyy.com/witness-nodes.php), you probably need a VPS or a dedicated server if you don't want noisy neighbours with the following settings:

1. 8GB RAM but recommended 16GB because during replay, it would consume more.
2. Dual core, but in theory, a single core would be fine
3. 1TB hard disk, because you would need to download the snapshot and unzip. Unless you want to replay from the block 1. SSD recommended. 

<hr/>
Follow me at https://steemyy.com 

Find a  VPS  and dedicated servers via [VPS Database](https://anothervps.com/vps-database/)
