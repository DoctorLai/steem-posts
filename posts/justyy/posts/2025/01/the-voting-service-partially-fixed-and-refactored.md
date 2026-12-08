---
type: post
author: justyy
permlink: the-voting-service-partially-fixed-and-refactored
title: The Voting Service Partially Fixed and Refactored
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, voting, steemyy]
created: '2025-01-10T22:24:06Z'
updated: '2025-01-10T22:24:06Z'
url: /hive-102132/@justyy/the-voting-service-partially-fixed-and-refactored
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXYgA5aP7chwd6r2MiC3x6gqzC1h6zDxnUkeszynyW4kX/image.png
children: 1
votes: 118
payout: 31.445
---

In the last 3 days - the voting service was not working properly - mainly because the Jussi Error from the `steem.api.getDiscussionsByAuthorBeforeDate`:

See [this post](https://steemit.com/blog/@justyy/comment-for-missing-votes-upvoting-service-investigation-error-fetching-latest-posts)

<blockquote>
Jan  9 14:20:02 ip-172-31-16-189 beta-jussi[3406]: {"exception":"TypeError(\"'<=' not supported between instances of 'str' and 'int'\",)","message":"Internal Error","error_id":"5376fdde-cee2-47af-b41b-848aa663f7a5","jrpc_request_id":0,"jussi_request_id":"000012022854007820","event":"Internal Error","logger":"jussi.errors","level":"error"}
</blockquote>

And

<blockquote>
{"name":"RPCError","code":-32603,"data":{"error_id":"84a265d7-deeb-4e67-9b5e-ef563d01c609","jussi_request_id":"000041156441395752"}}
</blockquote>

Now, I've taken the chance to refactor the code, and restraint the node selections to 3 nodes which don't seem having the problem:

> https://api.moecki.online
> https://api.steem.fans
> https://steemapi.boylikegirl.club


![image.png](https://cdn.steemitimages.com/DQmXYgA5aP7chwd6r2MiC3x6gqzC1h6zDxnUkeszynyW4kX/image.png)
![20feca69bf8ed120386a2ab4d277598.png](https://cdn.steemitimages.com/DQmRURx13z2ZsjKb2MsUW7anoP8Ux59KrZctNkt67fszHVt/20feca69bf8ed120386a2ab4d277598.png)


## So, as usual - comment if your post misses a vote.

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
