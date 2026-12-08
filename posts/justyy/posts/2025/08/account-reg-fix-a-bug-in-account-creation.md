---
type: post
author: justyy
permlink: account-reg-fix-a-bug-in-account-creation
title: 'Account Reg: Fix a bug in account creation'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, account, reg, blog, steemit]
created: '2025-08-17T11:23:06Z'
updated: '2025-08-17T11:23:06Z'
url: /hive-102132/@justyy/account-reg-fix-a-bug-in-account-creation
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfKQLjrgNm4Tkb8EgVHuBoHYu4AHB1HzqvaD4b9yp84i6/image.png
children: 1
votes: 103
payout: 18.816
---

A few days ago, there was an error in creating one of the accounts - which appears to that the account name has a Upper case character, which is invalid.

Somehow, it passes the account validation. I've addressed this and it should be fine now:

<blockquote>
2025-08-15 09:02:40: Error in account creation: 0/6, id=8493: {name":"RPCError","jse_shortmsg":"is_valid_account_name( name ): Account name Idris643 is invalid","jse_info":{"code":10,"name":"assert_exception","message":"Assert Exception","stack":[{"context":{"level":"error","file":"validation.hpp","line":19,"method":"validate_account_name","hostname":"","timestamp":"2025-08-15T21:02:40"},"format":"is_valid_account_name( name ): Account name ${n} is invalid","data":{"n":"Idris643"}},{"context":{"level":"warn","file":"database.cpp","line":3712,"method":"_apply_transaction","hostname":"","timestamp":"2025-08-15T21:02:40"},"format":"","data":{"trx":{"ref_block_num":3903,"ref_block_prefix":2948485708,"expiration":"2025-08-15T21:03:39","operations":[{"type":"create_claimed_account_operation","value":{"creator":"justyy","new_account_name":"Idris643","owner":{"weight_threshold":1,"account_auths":[],"key_auths":[["",1]]},"active":{"weight_threshold":1,"account_auths":[],"key_auths":[["",1]]},"posting":{"weight_threshold":1,"account_auths":[],"key_auths":[["",1]]},"memo_key":"","json_metadata":"","extensions":[]}}],"extensions":[],"signatures":[""]}}},{"context":{"level":"warn","file":"database.cpp","line":915,"method":"push_transaction","hostname":"","timestamp":"2025-08-15T21:02:40"},"format":"","data":{"trx":{"ref_block_num":3903,"ref_block_prefix":2948485708,"expiration":"2025-08-15T21:03:39","operations":[{"type":"create_claimed_account_operation","value":{"creator":"justyy","new_account_name":"Idris643","owner":{"weight_threshold":1,"account_auths":[],"key_auths":[["",1]]},"active":{"weight_threshold":1,"account_auths":[],"key_auths":[["",1]]},"posting":{"weight_threshold":1,"account_auths":[],"key_auths":[["",1]]},"memo_key":"","json_metadata":"","extensions":[]}}],"extensions":[],"signatures":[""]}}}]},"message":"is_valid_account_name( name ): Account name Idris643 is invalid"}
</blockquote>

I've manually fixed this for the account creation:


![image.png](https://cdn.steemitimages.com/DQmfKQLjrgNm4Tkb8EgVHuBoHYu4AHB1HzqvaD4b9yp84i6/image.png)


![a6b582543db8dec4fb4782cf40edf1fc.png](https://cdn.steemitimages.com/DQmY8EHiFHyir6a4MW3xFKyBb7xmCAbLzUzSKhLk4KyzN1Z/a6b582543db8dec4fb4782cf40edf1fc.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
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
