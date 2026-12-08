---
type: post
author: justyy
permlink: node-recovered-within-hours
title: Node Recovered within Hours
category: witness-category
tags: [witness-category, witness, steem, steemit, steemitdev, snapshot, node, rpc]
created: '2024-01-21T21:12:33Z'
updated: '2024-01-21T21:12:33Z'
url: /witness-category/@justyy/node-recovered-within-hours
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPT3VchMHv9tfaNCVT9RRPQDoDNFQ8c4CZrcdHYw91J4t/image.png
children: 0
votes: 295
payout: 29.407
---

Previously, yesterday, [Unplanned Reboot Causes the Node Down](https://steemit.com/witness-category/@justyy/unplanned-reboot-causes-the-node-down)

And I was able to restore/recover the node within hours. I downloaded the snapshot from @ety001 at https://files.steem.fans/

And then, apply the snapshot and restart the container:

### apply the snapshot
```bash
tar xf $1 -I lz4 -C /root/steem-docker/data/witness_node_data_dir/
```

### restart the container
```bash
./run.sh restart
```

![image.png](https://cdn.steemitimages.com/DQmPT3VchMHv9tfaNCVT9RRPQDoDNFQ8c4CZrcdHYw91J4t/image.png)


![image.png](https://cdn.steemitimages.com/DQmPzsywdWhnP3oBXnfsb69byvj8eWUBT7pnPY5T2SW318t/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
