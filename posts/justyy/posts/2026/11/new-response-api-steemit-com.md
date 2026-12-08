---
type: post
author: justyy
permlink: new-response-api-steemit-com
title: 'New Response: api.steemit.com'
category: steem
tags: [steem, steemit, api, circuitbreaker, blog, dev, devops, steemitdev]
created: '2026-11-18T08:57:12Z'
updated: '2026-11-18T08:57:12Z'
url: /steem/@justyy/new-response-api-steemit-com
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdCN9PLiYNrnVby8tXaPi8Angp61eqAxxzyRKFBuvuBEv/image.png
children: 3
votes: 154
payout: 12.37
---

I've noticed that the api.steemit.com has something new i.e. the circuit breaker for the downstreams.


```
$ curl -s https://api.steemit.com | jq
{
  "circuit_degraded": true,
  "circuit_states": {
    "appbase": "closed",
    "conveyor": "closed",
    "hive": "closed",
    "overseer": "closed",
    "steemd": "closed",
    "turtle": "open"
  },
  "circuit_worst_state": "open",
  "datetime": "2026-11-18T08:37:26Z",
  "docker_tag": "next-404bc29",
  "jussi_num": 111427517,
  "source_commit": "404bc29",
  "status": "OK"
}
```

![image.png](https://cdn.steemitimages.com/DQmdCN9PLiYNrnVby8tXaPi8Angp61eqAxxzyRKFBuvuBEv/image.png)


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
