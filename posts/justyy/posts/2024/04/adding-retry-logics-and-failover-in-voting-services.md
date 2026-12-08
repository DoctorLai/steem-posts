---
type: post
author: justyy
permlink: adding-retry-logics-and-failover-in-voting-services
title: Adding Retry Logics and Failover in Voting Services
category: steem
tags: [steem, steemit, voting, delegators, programming, bugfixes, steemitdev, algorithms]
created: '2024-04-08T14:57:00Z'
updated: '2024-04-08T14:57:00Z'
url: /steem/@justyy/adding-retry-logics-and-failover-in-voting-services
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQR2Gd4ud6dRtosEqQVEgXDcdSEVFp3jHUpKDVQSWoCza/image.png
children: 14
votes: 68
payout: 31.61
---

I haven't revisited the code of voting services for a long long time since most of the time - it works. Today, there are some problems of the nodes, and that is why I decided to take some time to improve/fix it.

The voting services consist of several components but as you can imagine, it is decoupled, it works as something like this:

1. there are several processes (components) that monitor the posts of [delegators](https://steemyy.com/delegators) and good authors. Once criteras are met, the posts are pushed to database.
2. the reader process checks periodically the database for new posts to vote, and then vote them one by one.

The problem is that sometimes the node API call failed, like this:

![image.png](https://cdn.steemitimages.com/DQmQR2Gd4ud6dRtosEqQVEgXDcdSEVFp3jHUpKDVQSWoCza/image.png)

The error is **Internal Error** which doesn't give enough information of what went wrong here.
** getDiscussionsByAuthorBeforeDate Error [RPCError]: Internal Error **

Since this is scheduled to run every 10 minutes (as a crontab job), usually a next retry would work. But if a [node](https://steemyy.com/node-status.php) is down for some time, then it will cause the problem.

Thus, i have added the [retry](https://helloacm.com/simple-exponential-backoff-retry-class-in-c/) - and also failover logics, so it will choose next RPC node and then try again 3 times before skipping.

```js
for (let tc = 1; tc <= 3; tc ++) {
    console.log(`Try process counter ${tc}...`);
    if (await processForUser(user, totalDelegated)) {
        break;
     }
     failover();
     await sleep(3000);
}
```

It is not perfect, but it is better, and it works for now.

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
