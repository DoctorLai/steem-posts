---
type: post
author: justyy
permlink: api-of-fetching-delegatees-now-sorted-by-timestamp
title: API of Fetching Delegatees Now Sorted by Timestamp
category: steem
tags: [steem, steemit, delegatees, api, blog, programming, coding, steemitdev]
created: '2024-08-04T08:16:00Z'
updated: '2024-08-04T08:16:00Z'
url: /steem/@justyy/api-of-fetching-delegatees-now-sorted-by-timestamp
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmchZH7VgUKRhs3bmPS1egrjNzwUCuYfGFTVn23pSzRAHh/image.png
children: 4
votes: 155
payout: 37.465
---

Recently I added the [SP Renting Service](https://steemyy.com/rent-sp.php), and I found out the [Delegatee Viewer Tool](https://steemyy.com/delegatees/?id=justyy) did not return the results sorted by timestamp.

I then added a quick fix by modifying the underlying API, so that the delegators records are now sorted by timestamp descending.

## curl -s "https://steemyy.com/api/steemit/delegatees/?cached&id=justyy" | jq

![image.png](https://cdn.steemitimages.com/DQmchZH7VgUKRhs3bmPS1egrjNzwUCuYfGFTVn23pSzRAHh/image.png)


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!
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
