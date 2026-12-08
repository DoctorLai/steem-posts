---
type: post
author: justyy
permlink: supporting-strategy-in-steem-load-balancer
title: Supporting Strategy in STEEM Load Balancer
category: steem
tags: [steem, steemit, steemitdev, dev, devops, blog, programming, loadbalancing]
created: '2025-10-19T17:03:09Z'
updated: '2025-10-19T17:03:09Z'
url: /steem/@justyy/supporting-strategy-in-steem-load-balancer
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSniycZdRrywYHUmqCZzEw2TQ3cXYCdNZhhSmd3w7nYf5/image.png
children: 1
votes: 102
payout: 22.91
---

I've implemented a feature to support different strategies in picking the node for [load balancer](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/):

https://github.com/DoctorLai/steem-load-balancer/pull/43/files

```js
function getStrategyByName(name) {
  switch (name) {
    case "first":
      return strategyFirst;
    case "random":
      return strategyRandom;
    case "max_jussi_number":
      return strategyMaxJussiNumber;
    case "latest_version":
      return strategyLatestVersion;
    default:
      throw new Error(`Unknown strategy name: ${name}`);
  }
}
```

In the [config.json](https://github.com/DoctorLai/steem-load-balancer/blob/main/config.yaml#L38)


![image.png](https://cdn.steemitimages.com/DQmSniycZdRrywYHUmqCZzEw2TQ3cXYCdNZhhSmd3w7nYf5/image.png)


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
