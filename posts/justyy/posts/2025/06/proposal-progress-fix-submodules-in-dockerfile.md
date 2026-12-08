---
type: post
author: justyy
permlink: proposal-progress-fix-submodules-in-dockerfile
title: 'Proposal Progress: Fix Submodules in Dockerfile'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-06-29T12:44:12Z'
updated: '2025-06-29T12:44:12Z'
url: /hive-102132/@justyy/proposal-progress-fix-submodules-in-dockerfile
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbjuNR61V5VqwXcBiwmKZrNJ7xSLseoa8mTRev3LuTxKH/image.png
children: 0
votes: 142
payout: 17.635
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)


## Progress Update
Thanks to @moecki for testing the PR. There was a problem with submodule command in Dockerfile. I was testing with the patches applied before docker build thus not aware of the problem.

Anyway, I pushed a fix and done a testing on a clean machine: fork, checkout the branch, and docker build immediately, it works fine:

```bash
docker build -t steem -f deploy/Dockerfile.ubuntu20.04 .
```

The fix was pushed at:

https://github.com/steemit/steem/pull/3699/commits/f9b17cd088a7f2b1a8df6dc1dc88a280a02d588d

![image.png](https://cdn.steemitimages.com/DQmbjuNR61V5VqwXcBiwmKZrNJ7xSLseoa8mTRev3LuTxKH/image.png)

The patch has to be done in the correct folder:

```bash
pwd && \
    git submodule update --init --recursive && \
    cd libraries/fc/vendor/websocketpp && \
    git apply /usr/local/src/patches/websocketpp-patch-ini-asio.patch
```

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
