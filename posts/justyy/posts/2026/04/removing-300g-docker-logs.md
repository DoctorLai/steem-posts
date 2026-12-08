---
type: post
author: justyy
permlink: removing-300g-docker-logs
title: Removing 300G Docker Logs
category: steem
tags: [steem, docker, blog, dev, devops, steemit, steemitdev, witness]
created: '2026-04-14T07:56:51Z'
updated: '2026-04-14T07:56:51Z'
url: /steem/@justyy/removing-300g-docker-logs
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRhVguEsMxMahaB2zR3RH2azstbTB4TXzBbkD2eMdkSPf/image.png
children: 0
votes: 176
payout: 15.825
---

Received hourly low disk space alerts for 2.5 months — finally tracked it down and fixed it.

Turned out to be ~300GB of [Docker](https://helloacm.com/docker-virtual-machines-vms-and-kubernetes-k8s/) logs. I used ncdu to inspect disk usage and quickly spotted the issue under:

> /var/snap/docker/common/var-lib-docker/containers/<container-id>/

One container log alone had grown to over 300GB.
It was generating roughly ~1GB every 2 days.

Resolved it by truncating the log file (safe for running containers):

> sudo truncate -s 0 <log-file>

Next step is to enable Docker log rotation to prevent this from happening again 👍


![image.png](https://cdn.steemitimages.com/DQmRhVguEsMxMahaB2zR3RH2azstbTB4TXzBbkD2eMdkSPf/image.png)


![image.png](https://cdn.steemitimages.com/DQmXYbnZeRemwb86Zgzb3aYjRraYvBHdxckNaC1ashsnFCt/image.png)

![image.png](https://cdn.steemitimages.com/DQmUHijRxQRnxU3BkdsVTfdeasrzp91JaQByWcetLyUzy5v/image.png)


![f5bf0847691da53f595ce3abe7a7b076.png](https://cdn.steemitimages.com/DQmUAZFREfFgo1eD4ujr1kotFoF9b9SpsCY434ygdBkmPtE/f5bf0847691da53f595ce3abe7a7b076.png)

![e077aa444fb0bec4c6edeea0ee559293.png](https://cdn.steemitimages.com/DQmULcerK7Wok1ZD3WNFNmBsgGWJJHmrC3rAR2puy4RBpCB/e077aa444fb0bec4c6edeea0ee559293.png)


![812523fe898b091b66860f81b0cefbb7.png](https://cdn.steemitimages.com/DQmQtY1fm4ugESZGwF9tr8WAMRpWDoZ4sYpPfYkFsjdFxAt/812523fe898b091b66860f81b0cefbb7.png)

![40db2eedee925351758d1ca6c948ef54.png](https://cdn.steemitimages.com/DQmeZgsz1erzrxvhjGP1HLZQWbb1adC2sbWZwE74aMrgRWy/40db2eedee925351758d1ca6c948ef54.png)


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
