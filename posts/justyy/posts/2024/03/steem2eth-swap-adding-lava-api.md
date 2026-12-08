---
type: post
author: justyy
permlink: steem2eth-swap-adding-lava-api
title: 'steem2eth Swap: Adding Lava API'
category: crypto
tags: [crypto, steem2edth, lava, api, blog, programming, steem, steemitdev]
created: '2024-03-26T10:27:33Z'
updated: '2024-03-26T10:27:33Z'
url: /crypto/@justyy/steem2eth-swap-adding-lava-api
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWHiZnUDx8PSxPMtpCxsy1crt3EEUxByvx7VZt8Ycbc8e/image.png
children: 0
votes: 126
payout: 37.845
---

![image.png](https://cdn.steemitimages.com/DQmWHiZnUDx8PSxPMtpCxsy1crt3EEUxByvx7VZt8Ycbc8e/image.png)

I was told the Lava API, so I tried, and it works great. I have then added to [steem2eth](https://steemyy.com/steem2eth.php) swap, to improve the resilience (and avoid [Single Point of Failures](https://helloacm.com/avoid-single-point-of-failures-by-introducing-multiple-master-backup-reader-node-on-steem-bot-applications/))

For example, to get the [ETH gas price](https://helloacm.com/how-to-get-the-gas-price-and-gas-fee-on-ethereum-blockchain/), this function allows fail-over: [alchemy api](https://justyy.com/out/alchemy), the lava api, the etherscan api and the infura api.

![7a018a7c8b03af1a9545bd432c7b8ba.png](https://cdn.steemitimages.com/DQmYNTfr2YRz94kJ7Ezkc4yCBh2mpewWyxet9FBG2zMWzU6/7a018a7c8b03af1a9545bd432c7b8ba.png)

The Lava API also supports other chains, for example, [the solana](https://helloacm.com/introduce-to-solana-blockchain/), which I will do the same soon to [steem2sol](https://steemyy.com/steem2sol.php)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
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
