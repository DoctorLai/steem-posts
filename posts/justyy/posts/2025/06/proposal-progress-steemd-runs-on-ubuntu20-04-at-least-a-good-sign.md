---
type: post
author: justyy
permlink: proposal-progress-steemd-runs-on-ubuntu20-04-at-least-a-good-sign
title: 'Proposal Progress: steemd runs on Ubuntu20.04! (At least a good sign)'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-06-03T20:59:48Z'
updated: '2025-06-03T20:59:48Z'
url: /hive-102132/@justyy/proposal-progress-steemd-runs-on-ubuntu20-04-at-least-a-good-sign
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZPVtSrP1TsgBMEvAucf6VWasCPr3bUCTHR5goWvsvJHt/image.png
children: 2
votes: 102
payout: 21.417
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
As I mentioned a few days ago, some tests are still failing:
![image.png](https://cdn.steemitimages.com/DQmZPVtSrP1TsgBMEvAucf6VWasCPr3bUCTHR5goWvsvJHt/image.png)

I thought I broke it - but it turns out the tests are also failing on "main" branch.

I then ran `/usr/local/steemd/bin/steemd --replay-blockchain`

![image.png](https://cdn.steemitimages.com/DQmZt3w9ShUt7Hm2xFePjtWFPuvEXSTuefYnAwkuj8gXPDv/image.png)

![image.png](https://cdn.steemitimages.com/DQmdrio9tYx7GfWuKqXByYrzzK2iUuFvFo5qBy4dKsz4PNK/image.png)

![image.png](https://cdn.steemitimages.com/DQmPY1Z2fTW3fFjn14TauvDNKEyfkBFH8vTJU95hMtueesT/image.png)

## TLDR; and next steps
1. steemd builds on ubuntu20.04
2. websocketpp upgraded to latest version
3. rocksdb upgraded to latest version
4. tests are failing (even on main branch)

Next steps:
1. fix tests
2. perform intensive tests
3. build/test on ubuntu22 and 24 (I guess it will be a lot easier since I have already addressed the C++ incompatibility issues in the steemd source code).
4. build/test on azurelinux.
5. tidy up docs and CI.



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
