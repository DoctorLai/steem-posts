---
type: post
author: justyy
permlink: simple-strategy-to-keep-your-rc-in-control
title: Simple strategy to keep your RC in control
category: steem
tags: [steem, blog, steemit, steemitdev, steemdev, resource-credits, strategy, development]
created: '2023-09-10T16:21:09Z'
updated: '2023-09-10T16:21:09Z'
url: /steem/@justyy/simple-strategy-to-keep-your-rc-in-control
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmURiWUEdY2ZzkaBoki8bSZhx1U5mVGdhuS6iSEwupsbBh/image.png
children: 2
votes: 131
payout: 25.069
---

RC (Resource Credit) is to prevent abuse behaviors on steem blockchains. Some operations are more expensive than others, for example, claiming an account ticket is way expensive than voting a post.

I have a script that claims account tickets regularly and those tickets are used to register accounts via [Steem Account Registration](https://steemyy.com/reg.php) however, as the RC recovers rate is not fixed, so sometimes I had to manually adjusted the RC by either registering more tickets (to avoid the RC overflow 100%) or pausing to let RC recovers before it is drained.

Last week, the script broke a bit, and my RC was 100% for a few days. So, I added a simple strategy for claiming accounts: if it is more than 25%, do claim the tickets, otherwise skip.

The RC is now maintained at the level of 25%.


![image.png](https://cdn.steemitimages.com/DQmURiWUEdY2ZzkaBoki8bSZhx1U5mVGdhuS6iSEwupsbBh/image.png)



![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
