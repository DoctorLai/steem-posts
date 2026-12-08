---
type: post
author: justyy
permlink: steem2eth-swap-using-the-alchemy-api
title: 'Steem2ETH Swap: Using the Alchemy API'
category: crypto
tags: [crypto, steem2eth, steem, eth, swap, alchemy, programming, api]
created: '2024-02-11T09:43:51Z'
updated: '2024-02-11T09:43:51Z'
url: /crypto/@justyy/steem2eth-swap-using-the-alchemy-api
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbfVNtDSokGa5TG3QaeeUV2eXovuwRZNntGgNgp9DK4H6/image.png
children: 3
votes: 322
payout: 71.917
---

[Yesterday](https://steemit.com/blog/@justyy/another-method-of-getting-the-gas-fee-on-eth) I mentioned that from 14/Feb (in 3 days), the Infura API will be restricted. Luckily I found out that the [Alchemy API](https://justyy.com/out/alchemy) provides free and generous API accesses to ETH and other blockchains.

Thus, I have migrated the eth_gasPrice and eth_getBlockNumber two heavy APIs to  [Alchemy API](https://justyy.com/out/alchemy).

Infrua (Before/After)

![image.png](https://cdn.steemitimages.com/DQmbfVNtDSokGa5TG3QaeeUV2eXovuwRZNntGgNgp9DK4H6/image.png)

[Alchemy API](https://justyy.com/out/alchemy)
![image.png](https://cdn.steemitimages.com/DQmWch6pKQBERxDsvppf5n8ywMtDMuHhnZC1cDVdPqugaY1/image.png)

Now, the load to Infrua is trivial, juist one API per minute or so (eth_getBalance)

![image.png](https://cdn.steemitimages.com/DQmbo9a47NUD4DsCLXxhwR1jbJZXWXMg1dUdr5yKzHbBgaE/image.png)

For [Alchemy API](https://justyy.com/out/alchemy), the average call is 11 CU (call unit) per second, which averages to 28 Million per months, so the free plan of [Alchemy API](https://justyy.com/out/alchemy) is more than enough as it provides 300 M per months free quota.

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
