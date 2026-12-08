---
type: post
author: justyy
permlink: running-steem-justyy-com-without-docker
title: Running steem.justyy.com without Docker
category: blog
tags: [blog, steem, steemit, steemitdev, dev, devops, loadbalancer, node]
created: '2025-09-30T17:48:45Z'
updated: '2025-09-30T17:48:45Z'
url: /blog/@justyy/running-steem-justyy-com-without-docker
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfUv2CKoQkmJefA3iDGDsRF7xw28rftoBpFfGpQZnoePk/image.png
children: 1
votes: 152
payout: 24.503
---

A week ago, the Steem Load Balancer node https://steem.justyy.com was down see [this](https://steemit.com/steem/@justyy/fixing-steem-justyy-com-investigating). 

It turned out the issue wasn’t with the code itself, but with running the program inside the Docker container, which for some reason fails to send requests to the outside world. I checked with ChatGPT and tried several fixes, but none of them worked. As a workaround, I added a configurable port parameter so the [load balancer](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) can run directly on the server (outside the container).


![image.png](https://cdn.steemitimages.com/DQmfUv2CKoQkmJefA3iDGDsRF7xw28rftoBpFfGpQZnoePk/image.png)

As usual, you can pull the latest image:

```bash
docker pull justyy/steem-load-balancer:latest
```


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
