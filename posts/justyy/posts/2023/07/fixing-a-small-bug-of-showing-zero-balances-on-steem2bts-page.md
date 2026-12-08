---
type: post
author: justyy
permlink: fixing-a-small-bug-of-showing-zero-balances-on-steem2bts-page
title: Fixing a small bug of showing zero balances on Steem2BTS page
category: witness-category
tags: [witness-category, witness, steemyy, steem, steemit, steem2bts, blog, crypto]
created: '2023-07-13T10:31:06Z'
updated: '2023-07-13T10:31:06Z'
url: /witness-category/@justyy/fixing-a-small-bug-of-showing-zero-balances-on-steem2bts-page
app: steemit/0.2
format: markdown
image: https://steemitimages.com/640x0/https://cdn.steemitimages.com/DQmfNMBWHGpKxpBMNxnLcQaZ4BgWn8N7Gy1pcwYTdTtz1ir/Screenshot%202023-07-13%20124326.png
children: 5
votes: 1841
payout: 26.325
---

Thank you for @rme to use the [Steem2BTS Swap](https://steemyy.com/steem2bts.php) Tool ! His post: https://steemit.com/hive-129948/@rme/justyy-steem-to-bts

As you can see in this post - @rme has made a successful swap from STEEM to BTS.

When he was using it, the page shows zero balance which is a bug (there is actually BTS in the account).

https://steemitimages.com/640x0/https://cdn.steemitimages.com/DQmfNMBWHGpKxpBMNxnLcQaZ4BgWn8N7Gy1pcwYTdTtz1ir/Screenshot%202023-07-13%20124326.png

I did notice that occasionally, and after investigation, I think this is a bug, therefore, I fixed it accordingly.

The BTS node may have issues - and when that happens, I added a check to skip [updating the DB](https://helloacm.com/ms-sql-server-database-is-it-possible-to-identify-the-corruption/).


![5072ea3f5f20e6115a098bafc6d004b.png](https://cdn.steemitimages.com/DQmVqgUGmLVdCnoRkoRhSKjLWyovaJ9KjSwKLdasMpxY14G/5072ea3f5f20e6115a098bafc6d004b.png)

I switched to a more robust BTS node located in USA.

![image.png](https://cdn.steemitimages.com/DQmWhLEkkzcuJcwWEhxS6DVGWgaTcCxpx4LP1U4R9XhrtVz/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
