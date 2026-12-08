---
type: post
author: justyy
permlink: recover-steemyy-com-by-freeing-the-i-nodes
title: Recover steemyy.com by Freeing the i-nodes
category: steem
tags: [steem, dev, devops, steemit, steemtools, steemdev, recover]
created: '2025-10-05T20:21:45Z'
updated: '2025-10-05T20:21:45Z'
url: /steem/@justyy/recover-steemyy-com-by-freeing-the-i-nodes
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeb71WjTmqh9ENxVmnSi2dSQR2Q34LhisqdwD82RvZxgx/image.png
children: 0
votes: 103
payout: 20.797
---

The steemyy.com was down earlier because of the 100% usage of inodes.


![image.png](https://cdn.steemitimages.com/DQmeb71WjTmqh9ENxVmnSi2dSQR2Q34LhisqdwD82RvZxgx/image.png)


![d91178c3c33a146e6bfcac386a97da29.png](https://cdn.steemitimages.com/DQmaZanQ7xSSKEYyHagaW4DK12kDqcmMV3dhiBhbxPuH3ut/d91178c3c33a146e6bfcac386a97da29.png)

## Root Cause
PHP sessions occupied too many small session files.

![b2209bbd4d301d4545b1b4f0361109e5.png](https://cdn.steemitimages.com/DQmRMdV3ETeRrfs17akc38X1ur5vxQ5aMP3jyR8ZTEZ1TiF/b2209bbd4d301d4545b1b4f0361109e5.png)

## Fix
Remove session files that are older than 1 day:

```bash
find /var/lib/php/sessions -type f -mtime +1 -delete
```


![image.png](https://cdn.steemitimages.com/DQmYxHKZZYrwFswVoPLrgi7exASWqZtkYxDU5qExhUqtuuC/image.png)


![image.png](https://cdn.steemitimages.com/DQmZET8WUTzcZriqYnYvJmW4DWbci6y623BbfAQp6jELZxz/image.png)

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
