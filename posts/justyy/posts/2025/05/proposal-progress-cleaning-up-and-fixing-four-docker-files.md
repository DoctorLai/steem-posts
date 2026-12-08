---
type: post
author: justyy
permlink: proposal-progress-cleaning-up-and-fixing-four-docker-files
title: 'Proposal Progress: Cleaning up and Fixing Four Docker Files'
category: witness-category
tags: [witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-05-10T20:51:36Z'
updated: '2025-05-10T20:51:36Z'
url: /witness-category/@justyy/proposal-progress-cleaning-up-and-fixing-four-docker-files
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmd6U3NCUH3mVxsArUH6u4dAUoXYDGq78j31SaZVAmGj2P/d27f0c90056110289a40ad415d9a675.png
children: 0
votes: 158
payout: 23.302
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I took a general look—currently, there are four Dockerfiles. 

One is from a third party [rocksdb](https://github.com/steemit/steem/blob/main/libraries/vendor/rocksdb/tools/Dockerfile), so we can ignore it. 

1. [Dockerfile.new](https://github.com/steemit/steem/blob/main/Dockerfile.new) at root/ - This is the main Dockerfile for building steemd
2. [Dockerfile](https://github.com/steemit/steem/blob/main/Dockerfile) at root/ - not sure what is this used for?
3. [Dockerfile](https://github.com/steemit/steem/blob/main/tests/smoketest/Dockerfile) - at tests/smoketests - This is used in [docker_build_and_run.sh](https://github.com/steemit/steem/blob/main/tests/smoketest/docker_build_and_run.sh) which is clearly related to tests

Some of them are too outdated—some packages have even been removed from pip.

![d27f0c90056110289a40ad415d9a675.png](https://cdn.steemitimages.com/DQmd6U3NCUH3mVxsArUH6u4dAUoXYDGq78j31SaZVAmGj2P/d27f0c90056110289a40ad415d9a675.png)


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
