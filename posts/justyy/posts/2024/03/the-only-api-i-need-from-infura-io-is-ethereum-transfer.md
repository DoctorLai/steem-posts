---
type: post
author: justyy
permlink: the-only-api-i-need-from-infura-io-is-ethereum-transfer
title: The Only API I need from Infura.io is Ethereum Transfer eth_getTransactionReceipt
category: crypto
tags: [crypto, steem2eth, api, infura, blog, programming, steemit, steemitdev]
created: '2024-03-28T11:43:36Z'
updated: '2024-03-28T11:48:12Z'
url: /crypto/@justyy/the-only-api-i-need-from-infura-io-is-ethereum-transfer
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZo8G9eqyF9NoLKzhicMdaBuxJCB9aksG1bLyiqdqcvF6/image.png
children: 1
votes: 138
payout: 31.997
---

A few while ago (on [valentines' day](https://helloacm.com/magik-says-happy-valentines-by-drawing-a-heart-to-console/) this year), the Infura API started to limiting free-plans to 1 App, and 10 Requests per second:


![image.png](https://cdn.steemitimages.com/DQmZo8G9eqyF9NoLKzhicMdaBuxJCB9aksG1bLyiqdqcvF6/image.png)

Then, I quickly seek alternatives, this includes [Alchemy API](https://justyy.com/out/alchemy) which is very generious, and also Lava API, Etherscan API.

I have move most APIs away from Infura since it sets a hard limit 15 requests per second. But there is one API which I have not migrated yet, the final transfer funds API. As it needs more efforts e.g. I need to test this thoroughly on test net first.

The following is the usage of Infura API in the last 30 days. Most peaks/spikes are the occurences when a [steem2eth](https://steemyy.com/steem2eth.php) swap occurred.

![image.png](https://cdn.steemitimages.com/DQmfNCQn2XABPhkgdf2QbUPNMu6sKpR6BktPm3KM4LKZPYm/image.png)

![image.png](https://cdn.steemitimages.com/DQmW774q3UUmwGsWgm7XovbdWFJuG2mrusiNuzLCGWZtGVi/image.png)

![image.png](https://cdn.steemitimages.com/DQmUBRLjdXP74rHuKgQiiSjF57Qs8M24iA2qRXQHKT5G5gf/image.png)

![image.png](https://cdn.steemitimages.com/DQmYfArRVQUYtmP4mJozhfpKxtRJ7GbbxVVjxN82ZDhdmuY/image.png)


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
