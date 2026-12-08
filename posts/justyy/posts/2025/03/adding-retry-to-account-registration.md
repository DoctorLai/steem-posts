---
type: post
author: justyy
permlink: adding-retry-to-account-registration
title: Adding Retry to Account Registration
category: hive-102132
tags: [hive-102132, steem, steemitdev, steemit, steemtools, account, signup, programming]
created: '2025-03-24T21:37:03Z'
updated: '2025-03-24T21:37:03Z'
url: /hive-102132/@justyy/adding-retry-to-account-registration
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 0
votes: 151
payout: 22.516
---

Given that I have seen many errors for [Account Sign Up Tool](https://steemyy.com/reg.php) I have added a simple retry and a retry in this case won't hurt much (it is not like sending assets or voting a post with different weight)

```js
    const retry = 6;
    let count = 0;
    while (count < retry) {
      try {
        const result = await client.broadcast.sendOperations(ops, privateKey);
        console.log(result);
        await saveUser(id, password, result);
        sendEmail("Account created: " + id, JSON.stringify(result));
        break;
      } catch (error) {
        console.log(error);
        sendEmail(`Error in account creation: ${retry}, id=` + id, JSON.stringify(error));
        count++;
        await sleep(1000);
      }
    }
```

The errors:

Error in account creation: 7934: {name":"RPCError","jse_shortmsg":"(skip & skip_transaction_dupe_check) || trx_idx.indices().get().find(trx_id) == trx_idx.indices().get().end(): Duplicate transaction check failed trx_ix=xxxx","jse_info":{"code":10,"name":"assert_exception","message":"Assert Exception","stack":[{"context":{"level":"error","file":"database.cpp","line":3644,"method":"_apply_transaction","hostname":"","timestamp":"2025-03-24T17:02:32"},"format":"(skip & skip_transaction_dupe_check) || trx_idx.indices().get().find(trx_id) == trx_idx.indices().get().end(): Duplicate transaction check failed","data":{"trx_ix":"xxxx"}},{"context":{"level":"warn","file":"database.cpp","line":3712,"method":"_apply_transaction","hostname":"","timestamp":"2025-03-24T17:02:32"},"format":"","data":{"trx":{"ref_block_num":57249,"ref_block_prefix":534969471,"expiration":"2025-03-24T17:03:27","operations":[{"type":"create_claimed_account_operation","value":{"creator":"justyy","new_account_name":"rizwan-tariq","owner":{"weight_threshold":1,"account_auths":[],"key_auths":[["xxxx",1]]},"active":{"weight_threshold":1,"account_auths":[],"key_auths":[["xxxx",1]]},"posting":{"weight_threshold":1,"account_auths":[],"key_auths":[["xxxx",1]]},"memo_key":"xxxx","json_metadata":"","extensions":[]}}],"extensions":[],"signatures":["xxxx"]}}},{"context":{"level":"warn","file":"database.cpp","line":915,"method":"push_transaction","hostname":"","timestamp":"2025-03-24T17:02:32"},"format":"","data":{"trx":{"ref_block_num":57249,"ref_block_prefix":534969471,"expiration":"2025-03-24T17:03:27","operations":[{"type":"create_claimed_account_operation","value":{"creator":"justyy","new_account_name":"rizwan-tariq","owner":{"weight_threshold":1,"account_auths":[],"key_auths":[["xxxx",1]]},"active":{"weight_threshold":1,"account_auths":[],"key_auths":[["xxxx",1]]},"posting":{"weight_threshold":1,"account_auths":[],"key_auths":[["xxxx",1]]},"memo_key":"xxxx","json_metadata":"","extensions":[]}}],"extensions":[],"signatures":["xxxx"]}}}]},"message":"(skip & skip_transaction_dupe_check) || trx_idx.indices().get().find(trx_id) == trx_idx.indices().get().end(): Duplicate transaction check failed trx_ix=xxxx"}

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
