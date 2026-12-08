---
type: post
author: justyy
permlink: maybe-i-just-need-to-wait-a-bit-longer-for-hivemind-to-finish-caching
title: Maybe I just need to wait a bit longer for hivemind to finish caching
category: hive-102132
tags: [hive-102132, witness-category, witness, hivemind, steem, steemit, steemitdev, devops]
created: '2025-03-06T18:01:45Z'
updated: '2025-03-06T18:18:18Z'
url: /hive-102132/@justyy/maybe-i-just-need-to-wait-a-bit-longer-for-hivemind-to-finish-caching
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmW5kx2mpvEPWpmaQ2vi7SJPFSmgqKAaYTHxNev8wvjMng/4a239be9ead52dd774f9cb325f8ae77.png
children: 0
votes: 129
payout: 25.061
---

Previously, the hivemind seems hanging at [block 93383500](https://steemyy.com/block.php?b=93383500). See [this post](https://steemit.com/steem/@justyy/hivemind-seems-to-stuck-at-block-93383500).

I tried a few times: reboot the server, re-start the containers (via docker-compose down and up) but none worked. However, as @ety001 told me, it may be just fine. It was just doing some work.. basically see following:

> INFO:hive.indexer.cached_post: -- post 206000 of 2478577 (36/s, 38rps, 657wps) -- eta 17h 19m 57s


![4a239be9ead52dd774f9cb325f8ae77.png](https://cdn.steemitimages.com/DQmW5kx2mpvEPWpmaQ2vi7SJPFSmgqKAaYTHxNev8wvjMng/4a239be9ead52dd774f9cb325f8ae77.png)

This is atomic operation, meaning when the container restarts, it will need to re start from the begining.

And the Server is a dedicated server from [dacentec](https://steemyy.com/out/da) and the hard disks are HDD (2 x 1 TB) thus it may take a bit longer than [SSD](https://helloacm.com/how-to-check-hard-disk-type-nvme-ssd-on-servers-vms/).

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
