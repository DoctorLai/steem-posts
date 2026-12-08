---
type: post
author: justyy
permlink: proposal-progress-trying-some-low-hanging-fruits-compiling-on-arm-platform
title: 'Proposal Progress: Trying some Low-hanging Fruits (Compiling on ARM platform)'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemd, dev, steemitdev]
created: '2025-10-05T11:00:06Z'
updated: '2025-10-05T11:00:06Z'
url: /hive-102132/@justyy/proposal-progress-trying-some-low-hanging-fruits-compiling-on-arm-platform
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUvocZwEL7hxujEYCGwpwVH1YwEbgqf5w3snEVTrbSDJd/ae3adf1cef10cccba1d82224a7ebb119.png
children: 0
votes: 123
payout: 21.337
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I've tried to build the steemd (Ubuntu24.04) on ARM using the following command - and it won't work yet.

> docker buildx build   --no-cache   --platform linux/arm64   -t steem:ubuntu24-arm64   -f deploy/Dockerfile.ubuntu24.04 .

![ae3adf1cef10cccba1d82224a7ebb119.png](https://cdn.steemitimages.com/DQmUvocZwEL7hxujEYCGwpwVH1YwEbgqf5w3snEVTrbSDJd/ae3adf1cef10cccba1d82224a7ebb119.png)

I'll look into fixing this - hopefully this is just some low hanging fruit. With the ARM64 support, we may just run steemd on raspberry PI (using the docker).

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
