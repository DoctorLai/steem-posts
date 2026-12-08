---
type: post
author: justyy
permlink: proposal-merging-dev-changes-to-main-dao-98
title: 'Proposal: Merging dev changes to main (DAO 98)'
category: steem
tags: [steem, sps, steemit, steemitdev, dev, steemd, proposal]
created: '2026-01-25T21:55:54Z'
updated: '2026-01-25T22:07:12Z'
url: /steem/@justyy/proposal-merging-dev-changes-to-main-dao-98
app: steemit/0.2
format: markdown
image: https://github.com/user-attachments/assets/f50da81f-efc2-4b89-a19e-ea344bb5d00e
children: 0
votes: 95
payout: 18.546
---

I've also put this at the following:
- https://github.com/steemit/steem/issues/3709

## Hi Steemians!
The [DAO-98](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os) has finished. So… what’s next? Are we ready to merge these changes into the main branch?

## Summary of Changes
The following PRs are included:
1. [PR 3699](https://github.com/steemit/steem/pull/3699): **Merged** Ubuntu20.04
2. [PR 3700](https://github.com/steemit/steem/pull/3700): **Merged** Ubuntu22.04
3. [PR 3701](https://github.com/steemit/steem/pull/3701): **Merged** Ubuntu24.04
4. [PR 3702](https://github.com/steemit/steem/pull/3702): **Merged** AzureLinux3
5. [PR 3703](https://github.com/steemit/steem/pull/3703): **Merged** Debian13 (Trinix)
6. [PR 3704](https://github.com/steemit/steem/pull/3704): **Merged** Fix test_block_log
7. [PR 3705](https://github.com/steemit/steem/pull/3705): **Merged** Fixes and Refactor the Docker files
8. [PR 3706](https://github.com/steemit/steem/pull/3706): **Merged** Adding a Basic CI to Build steemd
9. [PR 3707](https://github.com/steemit/steem/pull/3707): **Merged** Enable Basic Tests and Use 4 Theads to Build

## Pre-built Docker Images
The following images are already available:
- docker pull **justyy/steem:debian13**
- docker pull **justyy/steem:azurelinux3**
- docker pull **justyy/steem:ubuntu24.04**
- docker pull **justyy/steem:ubuntu22.04**
- docker pull **justyy/steem:ubuntu20.04**

Before: steemd only builds at Ubuntu18.04
**Now: It supports: ubuntu20.04, ubuntu22.04, ubuntu24.04, azurelinux3 and debian13.**

All prebuilt steemd images can be found here:
👉 https://hub.docker.com/r/justyy/steem/tags

## Tests Performed
I’ve been running steemd (built for Ubuntu 24.04) on my NUC-8, which has been running smoothly for ~80 days. The following tests were completed:

1. Partial Sync from block 1 (≈ 2 days)
2. Sync from snapshot, continue to latest block height, and generate blocks
3. Stop/start steemd
4. RPC calls
5. Wallet CLI

<img width="1178" height="271" alt="Image" src="https://github.com/user-attachments/assets/f50da81f-efc2-4b89-a19e-ea344bb5d00e" />

<img width="1179" height="731" alt="Image" src="https://github.com/user-attachments/assets/30800fb9-7f08-4773-9bf7-b433076bf904" />

The following plugins are tested.

```
plugin = witness block_api webserver condenser_api
```

## Known Problem(s)
1. Replay appears to be slower, but this is likely related to parameters or configuration rather than the build itself.

## TLDR;
The changes do not modify any application logic. As you can see, they mainly consist of library (submodules) updates, and fixes for C++ language compatibility issues. As a result, these changes should be safe to merge and, in fact, improve overall security and maintainability.

With these changes in place, we finally have basic builds and tests running in the [GitHub pipeline](https://github.com/steemit/steem/actions)!

<img width="947" height="498" alt="Image" src="https://github.com/user-attachments/assets/9376eab4-ca5e-4cc5-9467-5f0137fbd3ab" />

## Vote to merge!
- If you agree that these changes should be merged, please reply with your witness ID and a statement such as “I approve” or “I vote to merge.”
- If you believe the changes are not yet ready, please share your concerns and explain what still needs to be done.

Let’s work toward moving this forward.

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
