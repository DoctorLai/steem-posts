---
type: post
author: justyy
permlink: raised-a-pr-for-adding-steem-api-findrcaccountsasync
title: Raised a PR for adding steem.api.findRcAccountsAsync
category: hive-102132
tags: [hive-102132, witness-category, witness, steemjs, steemit, steemitdev, programming, steem]
created: '2023-09-09T15:30:06Z'
updated: '2023-09-09T15:30:06Z'
url: /hive-102132/@justyy/raised-a-pr-for-adding-steem-api-findrcaccountsasync
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 10
votes: 107
payout: 25.498
---

[steem-js](https://github.com/steemit/steem-js) github hasn't been updated for like 4+ years. And many would think it is dead.

Since, rc_api.find_rc_accounts is not supported directly by steem-js, however you can do this for the time-being:

<pre>
steem.api.send(
   "rc_api",
   {
      method: "find_rc_accounts",
      params: { accounts: [ "justyy" ] }
   },
   ( err, result ) => { log(result)}
);
</pre>

You can also curl with the command:

<blockquote>
curl -s --data '{"jsonrpc":"2.0", "method":"rc_api.find_rc_accounts", "params":{"accounts": ["justyy"]}, "id":1}' https://api.steemit.com
</blockquote>

I have raised a PR here: https://github.com/steemit/steem-js/pull/498

So, when it is merged and deployed to CDN, you can do this:

<pre lang=js>
async function test() {
    return await steem.api.findRcAccountsAsync(["justyy"]);
}
</pre>

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
