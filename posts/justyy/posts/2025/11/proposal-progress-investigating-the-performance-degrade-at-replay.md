---
type: post
author: justyy
permlink: proposal-progress-investigating-the-performance-degrade-at-replay
title: 'Proposal Progress: Investigating the Performance Degrade at Replay'
category: hive-102132
tags: [hive-102132, steemd, witness-category, sps, steem, steemit, dev, steemitdev]
created: '2025-11-30T19:00:48Z'
updated: '2025-11-30T19:00:48Z'
url: /hive-102132/@justyy/proposal-progress-investigating-the-performance-degrade-at-replay
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRx3eP7h4GjKiPBaX8SZH9Pyk99Bgkpvj23JAqseConXX/image.png
children: 0
votes: 172
payout: 21.572
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I became recently aware that the steemd's performance of replay degrades 36% on ubuntu24.04 compared to the 0.23.1 (ubuntu18.04 - the main branch).

The findings were given by @moecki @steemchiller

![image.png](https://cdn.steemitimages.com/DQmRx3eP7h4GjKiPBaX8SZH9Pyk99Bgkpvj23JAqseConXX/image.png)

The 8 PRs merged to `dev` so far DO NOT change any logic apart from lib upgrade and fixing the build due to  the code warnings or other code issues. Thus, my gut's feeling is due to the rocksdb upgrade.


![image.png](https://cdn.steemitimages.com/DQmeNoFtkVfB2z7AFoAibqyMXUHC3UWz7NqW1VcgqBcuhzd/image.png)


The old main steemd uses [v6.0.2](https://github.com/steemit/steem/tree/main/libraries/vendor/rocksdb) and the updated steemd uses submodule which points to the latest v10.7.5 in particular [1601da40](https://github.com/facebook/rocksdb/tree/1601da40496d456419bb23946bbea4ceb1bd9d78)

On hive, they use [ae8fb3e500](https://github.com/facebook/rocksdb/tree/ae8fb3e5000e46d8d4c9dbf3a36019c0aaceebff)


![image.png](https://cdn.steemitimages.com/DQmbVEtbVbkQEBUCCKgoLgMLHgBeoEyPn7G4Vmi4uncrvc4/image.png)


I'll investigate the performance degrade in replay. In particular:
- I'll revert to previous versions of rocksdb to find out if this is the cause.

There could be many contributing factors such as C++ version which I had to force C++17 due to the library upgrades.

Here is what chatgpt says: https://chatgpt.com/share/692c83a5-5160-800f-af5a-58f200624288

Stay tuned!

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

<a href="https://justyy.com/out/bmc"><img src="https://cdn.steemitimages.com/DQmbux3pRFf41cbK2yxTXS2pJMrkLSSwcFuhVTELz4XQ8sw/image.png" /></a>

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
