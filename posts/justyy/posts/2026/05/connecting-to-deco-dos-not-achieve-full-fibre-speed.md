---
type: post
author: justyy
permlink: connecting-to-deco-dos-not-achieve-full-fibre-speed
title: Connecting to Deco dos not achieve full fibre speed
category: blog
tags: [blog, plusnet, fibre, broadband, speedtest, raspberrypi, dev, devops]
created: '2026-05-19T08:09:51Z'
updated: '2026-05-19T08:09:51Z'
url: /blog/@justyy/connecting-to-deco-dos-not-achieve-full-fibre-speed
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmaThndsJao7r4TPE399w7npaFHmqKuNePpDG6zNYiSq3D/image.png
children: 2
votes: 148
payout: 13.123
---

I connected a [Raspberry Pi](https://helloacm.com/turn-your-raspberry-pi-into-a-family-network-drive-2tb-wd-hard-drive-setup-for-kids-macs/) directly to the Plusnet router, and it shows the expected Fibre 900 speeds for both upload and download.

However, I don’t get the full speed when connecting through the Deco router, even though the device itself is connected by Ethernet. The Deco router is connected to the Plusnet Hub 2.

My guess is that the issue is the Deco mesh backhaul: the satellite Deco units are connecting to the main Deco wirelessly, so the wireless backhaul becomes the bottleneck. Ideally, the Deco units should use wired Ethernet backhaul to achieve close to full Fibre 900 speeds.

![image.png](https://cdn.steemitimages.com/DQmaThndsJao7r4TPE399w7npaFHmqKuNePpDG6zNYiSq3D/image.png)

![image.png](https://cdn.steemitimages.com/DQmW1oQoMyNjzLb571DsKYGccancoegvK3HinUupcPLG5kN/image.png)

![image.png](https://cdn.steemitimages.com/DQmakjxt5U2DAN3y35du9e7ZitUH33UP5qBS6LG1wdgnjJN/image.png)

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
