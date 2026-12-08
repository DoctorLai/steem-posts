---
type: post
author: justyy
permlink: cloudcone-backup-witness-node-recovered
title: CloudCone Backup Witness Node Recovered
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, devops, cloudcone]
created: '2025-04-17T13:18:06Z'
updated: '2025-04-17T13:18:06Z'
url: /hive-102132/@justyy/cloudcone-backup-witness-node-recovered
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUygMW7hqbL9YNAUsz97szb1L2aYgJSto7r4NCY8LvGrg/image.png
children: 0
votes: 205
payout: 24.031
---

I haven't checked my backup witness node from [cloudcone](https://justyy.com/out/cloudcone) for a while, and I was surprised to find out it stopped a while ago.

The error was "unexpected EOF".

The server specs:
- 960 GB SSD
- 10 Cores
- 8 GB RAM

![image.png](https://cdn.steemitimages.com/DQmUygMW7hqbL9YNAUsz97szb1L2aYgJSto7r4NCY8LvGrg/image.png)

![d86cf5b3114cecb384fa6db077e1740.png](https://cdn.steemitimages.com/DQmbg7aiXmmaJZKArd9TBmeJnbSQ9v4S2SbXkLGa2VqdG7v/d86cf5b3114cecb384fa6db077e1740.png)

## Time to restore
About a day to download and zip at the same time:

![image.png](https://cdn.steemitimages.com/DQmeWA4EuTxm4QV6XYumgU1dZEJ3y2iNx3FaXTQdW7MW1H5/image.png)

Here is the BASH Script
```bash
#!/bin/bash
set -ex

cd /root/steem-docker/data/witness_node_data_dir

rm -rf blockchain

(wget -c -O- https://files.steem.fans/hetzner/steem_witness_20250414.tar.lz4 | lz4 -d -v | tar x -v)

cd /root/simple-steem-docker
./run.sh restart
./run.sh logs
```

The last 3 commands require: https://github.com/doctorlai/simple-steem-docker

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
