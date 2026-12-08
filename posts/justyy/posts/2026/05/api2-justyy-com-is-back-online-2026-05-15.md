---
type: post
author: justyy
permlink: api2-justyy-com-is-back-online-2026-05-15
title: api2.justyy.com is back online! (2026-05-15)
category: steem
tags: [steem, steemit, steemitdev, dev, devops, blog, witness, witness-category]
created: '2026-05-15T07:12:45Z'
updated: '2026-05-15T07:12:45Z'
url: /steem/@justyy/api2-justyy-com-is-back-online-2026-05-15
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 0
votes: 106
payout: 13.257
---

Took me a while to get it back up because I accidentally mess-ed it up 2 times when downloading the snapshot and restoring at the same time.

The first time - the files were not completely downloaded due to network errors (the script was faulty) - and the second time it unzipped to another directory but I accidentally deleted block, block_index and shared_memory.bin while moving files around.

<blockquote>
<pre>
{"ref_block_num":54369,"ref_block_prefix":1263193050,"expiration":"2026-05-13T21:55:51","operations":[{"type":"vote_operation","value":{"voter":"tipu","author":"web2.support","permlink":"mp4l8gm7gu6wc0","weight":500}}],"extensions":[],"signatures":["2029a618db6396b1ba64b1f1c66bdbd7222bbf0d4d2855db3817a267f6ba004f113df3e5c38dcd43cdefde415a4ea5f8a2be11b071e51fbbaeac4d6b0a850f9af3"]},{"ref_block_num":54353,"ref_block_prefix":244290622,"expiration":"2026-05-13T22:04:51","operations":[{"type":"vote_operation","value":{"voter":"mk-gg-token","author":"web2.support","permlink":"mp4l8gm7gu6wc0","weight":1500}}],"extensions":[],"signatures":["1f4e56133e5d3e5f66d1047a3f5c71487e7a6271c145aa372017d80ae782f9930359d7c981fcb3cff29e447c90ead352465d358f17c9dbd01914639bfd43784123"]}]}}
    database.cpp:764 operator()
178902ms chain_plugin.cpp:642          accept_block         ] Syncing Blockchain --- Got block: #106030000 time: 2026-05-14T01:10:57 producer: moecki
219003ms rc_plugin.cpp:296             operator()           ] Accepting transaction by yettareade, has 74281485 RC, needs 89467288 RC, block 106037506, witness h4lab.witness.
230359ms chain_plugin.cpp:642          accept_block         ] Syncing Blockchain --- Got block: #106040000 time: 2026-05-14T09:32:00 producer: faisalamin
289195ms chain_plugin.cpp:642          accept_block         ] Syncing Blockchain --- Got block: #106050000 time: 2026-05-14T17:53:09 producer: symbionts
344491ms chain_plugin.cpp:642          accept_block         ] Syncing Blockchain --- Got block: #106060000 time: 2026-05-15T02:14:12 producer: steem.history
440822ms p2p_plugin.cpp:212            handle_block         ] Got 2 transactions on block 106065851 by bountyking5 -- Block Time Offset: -177 ms
443956ms p2p_plugin.cpp:212            handle_block         ] Got 0 transactions on block 106065852 by dev.supporters -- Block Time Offset: -43 ms
446904ms p2p_plugin.cpp:212            handle_block         ] Got 0 transactions on block 106065853 by rnt1 -- Block Time Offset: -95 ms
449847ms p2p_plugin.cpp:212            handle_block         ] Got 1 transactions on block 106065854 by xpilar.witness -- Block Time Offset: -152 ms
452757ms p2p_plugin.cpp:212            handle_block         ] Got 0 transactions on block 106065855 by ety001 -- Block Time Offset: -242 ms
455982ms p2p_plugin.cpp:212            handle_block         ] Got 2 transactions on block 106065856 by dev.supporters -- Block Time Offset: -17 ms
</pre>
</blockquote>

Tested:

$ curl -s --data '{"jsonrpc":"2.0", "method":"rc_api.find_rc_accounts", "params":{"accounts": ["justyy"]}, "id":1}' https://api2.justyy.com | jq
<blockquote>
<pre>
{
  "jsonrpc": "2.0",
  "result": {
    "rc_accounts": [
      {
        "account": "justyy",
        "rc_manabar": {
          "current_mana": "930904188636867",
          "last_update_time": 1778829051
        },
        "max_rc_creation_adjustment": {
          "amount": "2020748973",
          "precision": 6,
          "nai": "@@000000037"
        },
        "max_rc": "4615528135794417"
      }
    ]
  },
  "id": 1
}
</pre>
</blockquote>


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

<a href="https://justyy.com/out/bmc"><img src="https://cdn.steemitimages.com/DQmbux3pRFf41cbK2yxTXS2pJMrkLSSwcFuhVTELz4XQ8sw/image.png" /></a>

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
