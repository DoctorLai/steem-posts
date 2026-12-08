---
type: post
author: justyy
permlink: proposal-progress-initial-testing-of-azurelinux3-code-changes-and-test-image
title: 'Proposal Progress: Initial Testing of AzureLinux3 Code Changes and Test Image'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemd, dev, steemitdev]
created: '2025-09-30T08:28:00Z'
updated: '2025-09-30T08:28:00Z'
url: /hive-102132/@justyy/proposal-progress-initial-testing-of-azurelinux3-code-changes-and-test-image
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeYudrQ5efTbwmSU3F4X29JPjT9ne6uTyJHrGPNcC5eZh/b877dc75ff6c1bdf1c2a304352cdba1c.png
children: 0
votes: 196
payout: 23.702
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I've tested initially the code changes to ensure that it won't break the existing supported OS:
- [Ubuntu20.04](https://github.com/steemit/steem/pull/3699)
- [Ubuntu22.04](https://github.com/steemit/steem/pull/3700)
- [Ubuntu24.04](https://github.com/steemit/steem/pull/3701)

And here are the built image sizes:


![b877dc75ff6c1bdf1c2a304352cdba1c.png](https://cdn.steemitimages.com/DQmeYudrQ5efTbwmSU3F4X29JPjT9ne6uTyJHrGPNcC5eZh/b877dc75ff6c1bdf1c2a304352cdba1c.png)


I've also uploaded the Azure Linux 3 image:

```bash
docker pull justyy/steem:azurelinux3
```

You can also test:

```bash
docker pull justyy/steem:ubuntu20.04
docker pull justyy/steem:ubuntu22.04
docker pull justyy/steem:ubuntu24.04
```

All images can be found at:  https://hub.docker.com/r/justyy/steem/tags


![image.png](https://cdn.steemitimages.com/DQmUQ4ga6AKNHATthDo74u4sThAG8XzGxJhxm3PVirczNe2/image.png)

**I have not created PR yet, as I have a few tests left to do. Stay tuned.**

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
