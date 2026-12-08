---
type: post
author: justyy
permlink: fix-api2-justyy-com-by-a-single-command
title: Fix api2.justyy.com by a single command
category: hive-102132
tags: [hive-102132, witness-category, witness, blog, steem, steemit, api2, api]
created: '2025-10-20T07:18:45Z'
updated: '2025-10-20T07:20:09Z'
url: /hive-102132/@justyy/fix-api2-justyy-com-by-a-single-command
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmTJhuVtEoRsuENqounCUzVdJ2jqyrQ6ARmadxBsDdCR5L/image.png
children: 0
votes: 110
payout: 22.892
---

api2.justyy was unfortunately down for a few hours due to an expired SSL certificate. Fortunately, the issue was resolved simply by running service nginx restart.

![image.png](https://cdn.steemitimages.com/DQmTJhuVtEoRsuENqounCUzVdJ2jqyrQ6ARmadxBsDdCR5L/image.png)

![751833c17890e2866ec1fa2a39d37805.png](https://cdn.steemitimages.com/DQmeDmnLzbBPWBvbgdCyUFRtebyvk3pUqhM8j9eKEd4Xnph/751833c17890e2866ec1fa2a39d37805.png)

![image.png](https://cdn.steemitimages.com/DQmSaikMNesqfP9go2pLbEFBfQZEQNLRsGMNNYd1EMeLaUA/image.png)

![image.png](https://cdn.steemitimages.com/DQmaSQJNobpkKB4v5An4tGw4nBSi8oaEejrpFohREVZyPzX/image.png)


![image.png](https://cdn.steemitimages.com/DQmYqdCd41xNzMkJxy1TVT1HbT1gJNNc79JdfFKk2s2yzPd/image.png)


## Automatically Reload
```bash
acme.sh --set-default-ca --server letsencrypt
acme.sh --renew -d api2.justyy.com --force --reloadcmd "service nginx reload"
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
