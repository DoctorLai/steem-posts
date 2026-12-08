---
type: post
author: justyy
permlink: adding-retry-to-some-of-the-voting-functions
title: Adding Retry to some of the voting functions
category: blog
tags: [blog, programming, steem, steemit, steemitdev, voting, retry, rpc]
created: '2025-04-06T10:20:42Z'
updated: '2025-04-06T10:20:42Z'
url: /blog/@justyy/adding-retry-to-some-of-the-voting-functions
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPgawoG6X8W6UGF1KVHMBHUfoWCrkqvTYnoQarsKenBgt/image.png
children: 0
votes: 194
payout: 24.593
---

I've taken a deeper look to the code relating to voting and it seems the call fails because of RPC node issues, therefore, the quickest way is to ensure we have a simple retry logics.

Hopefully this will improve the quality of the service, but as usual, if your votes are missing, contact me. Thanks.


![image.png](https://cdn.steemitimages.com/DQmPgawoG6X8W6UGF1KVHMBHUfoWCrkqvTYnoQarsKenBgt/image.png)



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
