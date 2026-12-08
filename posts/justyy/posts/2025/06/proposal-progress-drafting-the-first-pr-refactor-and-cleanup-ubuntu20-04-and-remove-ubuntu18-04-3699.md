---
type: post
author: justyy
permlink: proposal-progress-drafting-the-first-pr-refactor-and-cleanup-ubuntu20-04-and-remove-ubuntu18-04-3699
title: 'Proposal Progress: Drafting the First PR: Refactor and Cleanup: Ubuntu20.04 and Remove Ubuntu18.04 #3699'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-06-27T14:19:24Z'
updated: '2025-06-27T14:19:24Z'
url: /hive-102132/@justyy/proposal-progress-drafting-the-first-pr-refactor-and-cleanup-ubuntu20-04-and-remove-ubuntu18-04-3699
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWm2RjVp6hM23vubtyXCLdkVuKfpKY1MsM84r4HWys9PD/image.png
children: 0
votes: 148
payout: 18.072
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)


![image.png](https://cdn.steemitimages.com/DQmWm2RjVp6hM23vubtyXCLdkVuKfpKY1MsM84r4HWys9PD/image.png)


## Progress Update
I've drafted the first PR as the first milestone for the DAO project.

https://github.com/steemit/steem/pull/3699

I am meanwhile performing some final tests:

This is the first PR of the DAO Project [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os). I would suggest tag the existing main branch as ubuntu18.04

I am going to do more changes so I think this PR is big enough for now.

This PR does the following:
1. removes ubuntu18.04 as it is too old and in-secure.
2. adds ubuntu20.04
3. updates the boost library to 1.78
4. moves docker files to deploy
5. cleans up code and update readmes
6. fix submodules
7. updates rocksdb, websocketpp, cyoencode, secp256k1-zkp and diff-match-patch-cpp-stl

## Testing
See:

- [Proposal Progress: steemd runs on Ubuntu20.04! (At least a good sign)](https://steemit.com/witness-activities/@justyy/proposal-progress-steemd-runs-on-ubuntu20-04-at-least-a-good-sign)
- [Proposal Progress: steemd runs on Ubuntu20.04 normally for TWO days](https://steemit.com/witness-activities/@justyy/proposal-progress-steemd-runs-on-ubuntu20-04-normally-for-two-days)
- [Proposal Progress: Downloading the Latest Snapshot to Test Block Generation](https://steemit.com/witness-activities/@justyy/proposal-progress-downloading-the-latest-snapshot-to-test-block-generation)
- [Proposal Progress: Generated Two Blocks in a Row on Ubuntu20.04 (WSL)](https://steemit.com/witness-activities/@justyy/proposal-progress-generated-two-blocks-in-a-row-on-ubuntu20-04-wsl)
- [Proposal Progress: Submodules Fixed but some code fixes are required](https://steemit.com/witness-activities/@justyy/proposal-progress-submodules-fixed-but-some-code-fixes-are-required)
- [Proposal Progress: Update to Latest CyoEncode](https://steemit.com/witness-activities/@justyy/proposal-progress-update-to-latest-cyoencode)
- [Proposal Progress: Testing steemd with curl](https://steemit.com/witness-activities/@justyy/proposal-progress-testing-steemd-with-curl)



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
