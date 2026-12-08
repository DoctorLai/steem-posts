---
type: post
author: justyy
permlink: proposal-progress-cleaning-up-steemd-repo
title: 'Proposal Progress: Cleaning up steemd repo'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-05-10T13:02:54Z'
updated: '2025-05-10T13:02:54Z'
url: /hive-102132/@justyy/proposal-progress-cleaning-up-steemd-repo
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQEyWtWBmDtNTUdwuyRHzye6XczpwmkHUnKR3RZ6Lm3Dw/bb957ab6db3de4a471c25bf4240d294.png
children: 0
votes: 124
payout: 20.636
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I've started cleaning up the repository and noticed that there is currently no CI tool configured. I reached out to @ety001, who explained that the CI was removed when the project branched from the old master to the current main branch.

Building Steem requires a minimum of 8 GB of memory, but GitHub-hosted runners only provide 4 GB, which causes the GitHub Actions pipeline to fail. As a workaround, the CI must currently be manually approved (by steemit team) and executed on an AWS EC2 instance.

For reference:
[🔗 build_and_test.yml on GitHub](https://github.com/steemit/steem/blob/master/.github/workflows/build_and_test.yml)

Until a better solution is in place, all community contributors are expected to run the CI locally before submitting PRs.

![bb957ab6db3de4a471c25bf4240d294.png](https://cdn.steemitimages.com/DQmQEyWtWBmDtNTUdwuyRHzye6XczpwmkHUnKR3RZ6Lm3Dw/bb957ab6db3de4a471c25bf4240d294.png)

First time: [+] Building 1427.4s (18/18) FINISHED 
Second time: [+] Building 1285.2s (18/18) FINISHED  

### Stay tuned.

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
