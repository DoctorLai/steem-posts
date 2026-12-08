---
type: post
author: justyy
permlink: useragent-shows-win-10-instead-of-win-11-for-login-alerts
title: UserAgent shows Win 10 instead of Win 11 for Login Alerts
category: blog
tags: [blog, programming, useragent, dev, devops, js, security, windows]
created: '2026-07-06T07:58:57Z'
updated: '2026-07-06T07:58:57Z'
url: /blog/@justyy/useragent-shows-win-10-instead-of-win-11-for-login-alerts
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSxJoL4TA7v4J8PoYNUm2QEoeQiQxiaRLYrWFcNKkZazx/786e12be54be0e0109b06f8c9d2cffa4.jpg
children: 0
votes: 178
payout: 14.395
---

The userAgent cannot tell Windows 11 from Windows 10


![786e12be54be0e0109b06f8c9d2cffa4.jpg](https://cdn.steemitimages.com/DQmSxJoL4TA7v4J8PoYNUm2QEoeQiQxiaRLYrWFcNKkZazx/786e12be54be0e0109b06f8c9d2cffa4.jpg)

However:

```js
parseInt((await navigator.userAgentData.getHighEntropyValues(["platformVersion"])).platformVersion) >= 13
  ? "Windows 11"
  : "Windows 10"
```


![image.png](https://cdn.steemitimages.com/DQmdVDYtKG7hWCMi4XbyCXbvskqtxEn5ehYPLY2shuwDv3J/image.png)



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
