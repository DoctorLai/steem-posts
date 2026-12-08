---
type: post
author: justyy
permlink: the-steem-load-balancer-at-london-crashed-with-out-of-memory
title: The Steem Load Balancer at London Crashed with Out of Memory
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, oom, blog, programming]
created: '2025-02-15T16:16:54Z'
updated: '2025-02-15T16:16:54Z'
url: /hive-102132/@justyy/the-steem-load-balancer-at-london-crashed-with-out-of-memory
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQma9EHNHMqv9i6kTSRPacVgTpR3Scg9MYhWF8EQJP6D5FE/9e4eabc95c5455c65455eeca7b9c2b8.png
children: 0
votes: 105
payout: 25.194
---

## The Steem Load Balancer at London Crashed with Out of Memory
This isn't common - as the [Load Balancer](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) runs in the docker container.

![9e4eabc95c5455c65455eeca7b9c2b8.png](https://cdn.steemitimages.com/DQma9EHNHMqv9i6kTSRPacVgTpR3Scg9MYhWF8EQJP6D5FE/9e4eabc95c5455c65455eeca7b9c2b8.png)

And somehow, the node became laggy, and often all the poke-requests failed but they should not:

![c183c976fc18a4734102600df55451e.png](https://cdn.steemitimages.com/DQmUEhALqsB4wqTL7pnT9BpFbotv7Hf8WwUdcbrYUxSGiGd/c183c976fc18a4734102600df55451e.png)

I've spent some time today debugging and fixing:
- I've introduced the p-limit which limits the concurrency of the poke requests.
- I've changed the json config to yaml, as I think yaml is far better, because it supports comments.

See [today's commit](https://github.com/DoctorLai/steem-load-balancer/commit/bcb3b9c358e2cef1ce732869c340c744d930bace)

## Load Balancer Node for STEEM
I've continued features and bug fixes for the Steem Load Balancer Nodes which is open sourced here: https://github.com/DoctorLai/steem-load-balancer

I have deployed/maintained two:
- London, UK: https://api.steemyy.com
- Dallas, TX, USA: https://steem.justyy.com

See [witness nodes](https://steemyy.com/witness-nodes.php).


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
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
