---
type: post
author: justyy
permlink: boost-c-won-t-even-install-on-a-2gb-server
title: Boost C++ won't even install on a 2GB Server
category: blog
tags: [blog, boost, cpp, steem, steemd]
created: '2025-05-31T09:49:27Z'
updated: '2025-06-01T19:05:24Z'
url: /blog/@justyy/boost-c-won-t-even-install-on-a-2gb-server
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQqea9mYxaQaZua2qcnYn1ic9rYQ43Z6kn5Mi2Gnw3jUA/image.png
children: 1
votes: 240
payout: 22.842
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I have a spare server which is due to expire in 2 months, but it only has 2GB of RAM. It is from [cloudcone](https://justyy.com/out/cloudcone), and while it’s not particularly powerful, I thought I’d try to put it to some use before it gets decommissioned. One of my side projects lately has involved working with legacy blockchain software, and I figured it might be interesting to try compiling Steem on this box to see if I could turn it into a lightweight full node or at least a seed node for some experiments.

However, I quickly ran into trouble during the build process. The Steem codebase has a heavy dependency on Boost C++, and unsurprisingly, the installation failed midway due to memory exhaustion. Boost’s compilation process is infamously resource-intensive—it tries to parallelize by default, and on a system with just 2GB of RAM and no swap configured, it's a recipe for out-of-memory errors and processes being killed by the OOM killer.

I tried mitigating the issue by reducing parallel build jobs (-j1) and even creating a temporary swap file, but it still wasn't stable enough to complete a full build reliably. This highlighted the unfortunate reality that 2GB is now borderline unusable for most modern development workflows that involve compiling large C++ codebases from source. Containerized builds or pre-built binaries might help here, but Steem is picky about its build environment, and official binaries are long outdated.

Now I’m weighing whether to repurpose the server for something lighter—perhaps as a proxy node, a caching layer, or a load testing instance—or if it’s even worth putting in the time given its limited specs and short remaining lifespan. One alternative might be to build Steem on a beefier machine and transfer the binaries over, assuming no major compatibility issues arise with the CloudCone kernel or glibc version.

![image.png](https://cdn.steemitimages.com/DQmQqea9mYxaQaZua2qcnYn1ic9rYQ43Z6kn5Mi2Gnw3jUA/image.png)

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
