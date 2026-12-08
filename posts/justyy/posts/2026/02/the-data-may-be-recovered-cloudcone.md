---
type: post
author: justyy
permlink: the-data-may-be-recovered-cloudcone
title: The Data May be Recovered? (CloudCone)
category: blog
tags: [blog, dev, cloudcone, recover, data, hdd, harddisk]
created: '2026-02-14T11:10:24Z'
updated: '2026-02-14T11:10:24Z'
url: /blog/@justyy/the-data-may-be-recovered-cloudcone
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQgQkLUR9AxVeUCHzbH7P16Ty1gwNch1zH18cVHPoozer/image.png
children: 2
votes: 109
payout: 20.489
---

## Recover Data
See: https://lowendtalk.com/discussion/214073/what-happened-to-cloudcone-was-it-hacked

![image.png](https://cdn.steemitimages.com/DQmQgQkLUR9AxVeUCHzbH7P16Ty1gwNch1zH18cVHPoozer/image.png)


![image.png](https://cdn.steemitimages.com/DQmVSXe4v8pY2aRUeSvUZptUq925E1gyvTevJ4xQaTpywNu/image.png)

You can test this yourself to prove that quite a lot of data really is recoverable:

```
# create filesystem and populate it with example files
fallocate -l 10G testfs
mke2fs -t ext4 -d /usr/share testfs

# damage filesystem in the manner of the "ransomware" script
dd if=/dev/urandom of=testfs bs=1M count=512 conv=notrunc
dd if=/dev/urandom of=testfs bs=1M count=512 conv=notrunc oseek=9728

# attempt to recover data
photorec testfs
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
