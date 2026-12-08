---
type: post
author: justyy
permlink: overclocking-raspberry-pi-model-b-rev-2-to-800mhz
title: 'Overclocking  Raspberry Pi: Model B Rev 2 to 800MHz'
category: blog
tags: [blog, rpi, overclock, tech, dev, cpu, raspberrypi, speed]
created: '2026-04-23T09:46:09Z'
updated: '2026-04-23T09:46:09Z'
url: /blog/@justyy/overclocking-raspberry-pi-model-b-rev-2-to-800mhz
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfTTmo46NFzmhorYkx8eN3wpNuHt8k5uo5oaLij781gHP/image.png
children: 0
votes: 167
payout: 14.492
---

## Overclocking
Here is the config to jump to 800Mhz - [Overclocking](https://helloacm.com/overclocking-raspberry-pi-4-and-400-with-temperature-cooling/) RPi for a better performance.

```
## /boot/config.txt
arm_freq=800
core_freq=250
sdram_freq=400
over_voltage=2
```

I might try 900Mhz

```
## /boot/config.txt
arm_freq=900
core_freq=250
sdram_freq=450
over_voltage=4
```

`vcgencmd measure_temp` needs to be under 70 degree.

![image.png](https://cdn.steemitimages.com/DQmfTTmo46NFzmhorYkx8eN3wpNuHt8k5uo5oaLij781gHP/image.png)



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
