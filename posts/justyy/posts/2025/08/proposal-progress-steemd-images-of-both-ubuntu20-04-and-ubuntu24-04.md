---
type: post
author: justyy
permlink: proposal-progress-steemd-images-of-both-ubuntu20-04-and-ubuntu24-04
title: 'Proposal Progress: Steemd Images of Both Ubuntu20.04 and Ubuntu24.04'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-08-06T15:42:09Z'
updated: '2025-08-06T15:42:57Z'
url: /hive-102132/@justyy/proposal-progress-steemd-images-of-both-ubuntu20-04-and-ubuntu24-04
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmenbujtcqSkKws43vqGFqXV3DaiYc55BsJW2FFxxVTveH/image.png
children: 0
votes: 91
payout: 19.902
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
Given the following two PRs have been merged to dev branch, I would like to provide a prebuilt images for steemd so you can test them easily. 

- https://github.com/steemit/steem/pull/3700: **Merged** Ubuntu22.04
- https://github.com/steemit/steem/pull/3699: **Merged** Ubuntu20.04

Images:
- `docker pull justyy/steem:ubuntu20.04`
- `docker pull justyy/steem:ubuntu22.04`

For example:

```bash
docker pull justyy/steem:ubuntu20.04
ubuntu20.04: Pulling from justyy/steem
Digest: sha256:eadb2c73223dde430a3a2e4c40ac1a6b5704888d356242f44d70bdbef178ce33
Status: Image is up to date for justyy/steem:ubuntu20.04
docker.io/justyy/steem:ubuntu20.04
```

These two images are built on **ubuntu24.04** branch which I am still working on, so they are not exactly the same if you build them from dev branch:

```bash
git checkout dev
docker build -t steem:ubuntu20.04 -f deploy/Dockerfile.ubuntu20.04
docker build -t steem:ubuntu22.04 -f deploy/Dockerfile.ubuntu22.04
```

![image.png](https://cdn.steemitimages.com/DQmenbujtcqSkKws43vqGFqXV3DaiYc55BsJW2FFxxVTveH/image.png)

## After you download the image
You can use this to start the witness node: http://github.com/doctorlai/simple-steem-docker


@hungry-griffin @steemcurator01  @steemcurator02 @steemcurator03 @steemcurator04 @steemcurator05 @steemcurator06 @steemcurator07 @steemcurator08 @steemcurator09 @steemcurator10 @booming01 @booming02 @booming03 @booming04 @rme @cryptopie @trafalgar @thevpnboss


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
