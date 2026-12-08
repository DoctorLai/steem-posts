---
type: post
author: justyy
permlink: pr-merged-add-steem-api-findchangerecoveryaccountrequests
title: 'PR Merged: Add steem.api.findChangeRecoveryAccountRequests'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemjs, steemit, steemitdev, programming]
created: '2024-08-31T08:24:15Z'
updated: '2024-08-31T08:24:15Z'
url: /hive-102132/@justyy/pr-merged-add-steem-api-findchangerecoveryaccountrequests
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXNDqmJqr4TPC3MBaNYM2WnNgCQVqUwmamH8SUv69jLf9/image.png
children: 0
votes: 138
payout: 34.51
---

I have made a PR to improve the [steemjs](https://steemyy.com/steemjs):  https://github.com/steemit/steem-js/pull/509


![image.png](https://cdn.steemitimages.com/DQmXNDqmJqr4TPC3MBaNYM2WnNgCQVqUwmamH8SUv69jLf9/image.png)

So, with this PR, instead of calling via steem.api.send, you can use:

```js
steem.api.findChangeRecoveryAccountRequests(['justyy222', 'ety001', 'justyy'], function(err, data) {
	console.log(err, data);
});
```

Example return:

```json
{"requests":
  [
    {
      "id":2238,
      "account_to_recover":"justyy222",
      "recovery_account":"happyukgo",
      "effective_on":"2024-09-24T06:15:33"
    }
  ]
}
```

I've also add a test in the PR to ensure this works as expected.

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
