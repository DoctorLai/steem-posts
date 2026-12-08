---
type: post
author: justyy
permlink: community-pr-merged-add-steem-api-getexpiringvestingdelegationsasync-to-steemjs
title: 'Community PR Merged: Add steem.api.getExpiringVestingDelegationsAsync to SteemJs'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemjs, steemit, steemitdev, delegation]
created: '2024-08-13T07:59:51Z'
updated: '2024-08-13T07:59:51Z'
url: /hive-102132/@justyy/community-pr-merged-add-steem-api-getexpiringvestingdelegationsasync-to-steemjs
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdqwTMDmyyRGVP7aVKPw1TAKQd7yq9cq4sA1cFNp4Yagh/image.png
children: 2
votes: 126
payout: 66.417
---

`steem.api.getExpiringVestingDelegations` is missing from steemjs:

> The VM94:4 Uncaught TypeError: steem.api.getExpiringVestingDelegations is not a function

Thus, I have [commited a PR to steemjs](https://github.com/steemit/steem-js/pull/506) and it got merged.

![image.png](https://cdn.steemitimages.com/DQmdqwTMDmyyRGVP7aVKPw1TAKQd7yq9cq4sA1cFNp4Yagh/image.png)

Tested using <a href="https://steemyy.com/steemjs/?s=const%20account%20%3D%20%22justyy%22%3B%0D%0Aconst%20start%20%3D%20%222024-01-01T01%3A02%3A03%22%3B%0D%0Aconst%20limit%20%3D%20100%3B%0D%0A%0D%0Asteem.api.send(%0D%0A%20%20%20%20%22condenser_api%22%2C%0D%0A%20%20%20%20%7B%0D%0A%20%20%20%20%20%20%20%20method%3A%20%22get_expiring_vesting_delegations%22%2C%0D%0A%20%20%20%20%20%20%20%20params%3A%20%5B%20account%2C%20start%2C%20limit%20%5D%0D%0A%20%20%20%20%7D%2C%0D%0A%20%20%20%20function(err%2C%20result)%20%7B%0D%0A%20%20%20%20%20%20%20%20log(err%2C%20result)%3B%0D%0A%20%20%20%20%7D%0D%0A)%3B&__cf_chl_rt_tk=2iBSiaepqNeuFc1ZO2f3bNx.KmLZVv1JLO_f9k.Ms0M-1723535692-0.0.1.1-10004">SteemJs Editor</a>

```js
const account = "justyy";
const start = "2024-01-01T01:02:03";
const limit = 100;

steem.api.send(
    "condenser_api",
    {
        method: "get_expiring_vesting_delegations",
        params: [ account, start, limit ]
    },
    function(err, result) {
        log(err, result);
    }
);

```

![image.png](https://cdn.steemitimages.com/DQmRL2T1SEDpWK9ZDoptwXj8N7yCCMibtycSovERtbLMamz/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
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
