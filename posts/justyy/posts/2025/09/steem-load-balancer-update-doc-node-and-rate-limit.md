---
type: post
author: justyy
permlink: steem-load-balancer-update-doc-node-and-rate-limit
title: 'Steem Load Balancer: Update Doc, Node and Rate Limit'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, loadbalancer, steemitdev, dev]
created: '2025-09-13T11:35:21Z'
updated: '2025-09-13T11:35:21Z'
url: /hive-102132/@justyy/steem-load-balancer-update-doc-node-and-rate-limit
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdsA9wg1zDQmA4puqpvCbr1XUEPyAPyV46NKAQxqvvpdr/image.png
children: 0
votes: 184
payout: 23.525
---

As you may know, I’ve set up two [Steem Load Balancer RPC nodes](https://helloacm.com/using-cloudflare-worker-serverless-technology-to-deploy-a-load-balancer-rpc-node-for-steem-blockchain/):

1. https://api.steemyy.com (London)
2. https://steem.justyy.com (New York)

The project is open source, so you can easily deploy your own instance if needed:
https://github.com/doctorlai/steem-load-balancer

## Update Doc, Node and Rate Limit
I’ve pushed a small update that includes:
- An updated list of candidate RPC nodes.
- Minor improvements to the README.
- Rate limit policy lifted → now set to a maximum of 600 requests per 10 seconds.

I’ve run several tests (both manually and automatically), and results indicate that both load balancer nodes are performing well.

I've also pushed the latest version so you can do:

```bash
docker pull justyy/steem-load-balancer:latest
```

https://github.com/DoctorLai/steem-load-balancer/pull/35

![image.png](https://cdn.steemitimages.com/DQmdsA9wg1zDQmA4puqpvCbr1XUEPyAPyV46NKAQxqvvpdr/image.png)

![image.png](https://cdn.steemitimages.com/DQmZHzMuUt5ubvXUqvU7E424QwTXU4jZDFmB8NK3XkFVKiA/image.png)

![image.png](https://cdn.steemitimages.com/DQmdxXmpBZGagrVXfJipdDszjV3TPzUmXuu5P6kMUiFCi88/image.png)


![image.png](https://cdn.steemitimages.com/DQmPaepFVQ68WQhf8zfXgnSfNuG1xb3ZbnXpjKxPRJ2g4be/image.png)

![image.png](https://cdn.steemitimages.com/DQmby2Jpz197kYFspVakgJBwSyL1mDd3rxRLLGG1VNaisuJ/image.png)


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

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
