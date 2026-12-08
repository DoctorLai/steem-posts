---
type: post
author: justyy
permlink: refactor-polish-the-edge-load-balancer-node-api2-steemyy-com
title: 'Refactor/Polish the Edge Load Balancer Node: api2.steemyy.com'
category: steem
tags: [steem, steemit, rpc, steemitdev, dev, devops, cloudflare, blog]
created: '2025-10-13T19:13:00Z'
updated: '2025-10-13T19:13:00Z'
url: /steem/@justyy/refactor-polish-the-edge-load-balancer-node-api2-steemyy-com
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQ2xV5Lg6MXkXPcWRRs76ZTSQEYtSyT29ABxztWB68qsp/image.png
children: 0
votes: 115
payout: 21.35
---

I've spent some time to polish/refactor the  Edge Load Balancer Node: https://api2.steemyy.com which is running using the CloudFlare's snippets. For [Pro Plan](https://helloacm.com/4-reasons-to-upgrade-the-cloudflare-free-plan-to-pro/), the max sub requests is 2 which works fine now. 

I may open source this.

Snippets comparisons per plan: https://developers.cloudflare.com/rules/snippets/
![image.png](https://cdn.steemitimages.com/DQmQ2xV5Lg6MXkXPcWRRs76ZTSQEYtSyT29ABxztWB68qsp/image.png)

Trace the request for testing - disable WAF
![image.png](https://cdn.steemitimages.com/DQmdipxao5eUDDh8WgwsE4H5xF7YHJbPbLVUFUhMvrLXaqa/image.png)

Testing console - shows **exceededSnippetsSubrequests** when there are 3 nodes or more.
![image.png](https://cdn.steemitimages.com/DQmey5h9ppcmSZtbH4aAo8EgLxZNQaQqDPEnDvpnDRA5NEn/image.png)

Tested OK!
![image.png](https://cdn.steemitimages.com/DQmNaU7HJ6CNhwwJpDyDbRanucEySEBPykNZ4bahu598Jdr/image.png)

<blockquote>
curl -s --data '{"jsonrpc":"2.0", "method":"condenser_api.get_accounts", "params":[["bdhivesteem"]], "id":1}'  https://api2.steemyy.com | jq
{
  "jsonrpc": "2.0",
  "result": [
    {
      "id": 1811491,
      "name": "bdhivesteem",
      "owner": {
        "weight_threshold": 1,
        "account_auths": [],
        "key_auths": [
          [
            "STM585FBW4C3jWGVtjkC2h6uWJEdaosr9Z4sNnHGjs2iMhDHZ3JV8",
            1
          ]
        ]
      },
      "active": {
        "weight_threshold": 1,
        "account_auths": [],
        "key_auths": [
          [
            "STM585FBW4C3jWGVtjkC2h6uWJEdaosr9Z4sNnHGjs2iMhDHZ3JV8",
            1
          ]
        ]
      },
      "posting": {
        "weight_threshold": 1,
        "account_auths": [],
        "key_auths": [
          [
            "STM585FBW4C3jWGVtjkC2h6uWJEdaosr9Z4sNnHGjs2iMhDHZ3JV8",
            1
          ]
        ]
      },
      "memo_key": "STM585FBW4C3jWGVtjkC2h6uWJEdaosr9Z4sNnHGjs2iMhDHZ3JV8",
      "json_metadata": "",
      "posting_json_metadata": "",
      "proxy": "",
      "last_owner_update": "1970-01-01T00:00:00",
      "last_account_update": "1970-01-01T00:00:00",
      "created": "2023-04-27T04:56:42",
      "mined": false,
      "recovery_account": "frank0222",
      "last_account_recovery": "1970-01-01T00:00:00",
      "reset_account": "null",
      "comment_count": 0,
      "lifetime_vote_count": 0,
      "post_count": 0,
      "can_vote": true,
      "voting_manabar": {
        "current_mana": "403736232791",
        "last_update_time": 1759399116
      },
      "downvote_manabar": {
        "current_mana": "100934058197",
        "last_update_time": 1759399116
      },
      "voting_power": 0,
      "balance": "0.000 STEEM",
      "savings_balance": "0.000 STEEM",
      "sbd_balance": "47993.693 SBD",
      "sbd_seconds": "115103634298014",
      "sbd_seconds_last_update": "2025-10-07T09:11:21",
      "sbd_last_interest_payment": "2025-09-09T13:06:24",
      "savings_sbd_balance": "0.000 SBD",
      "savings_sbd_seconds": "0",
      "savings_sbd_seconds_last_update": "1970-01-01T00:00:00",
      "savings_sbd_last_interest_payment": "1970-01-01T00:00:00",
      "savings_withdraw_requests": 0,
      "reward_sbd_balance": "0.000 SBD",
      "reward_steem_balance": "0.000 STEEM",
      "reward_vesting_balance": "0.000000 VESTS",
      "reward_vesting_steem": "0.000 STEEM",
      "vesting_shares": "182069.798799 VESTS",
      "delegated_vesting_shares": "0.000000 VESTS",
      "received_vesting_shares": "226373.684614 VESTS",
      "vesting_withdraw_rate": "0.000000 VESTS",
      "next_vesting_withdrawal": "1969-12-31T23:59:59",
      "withdrawn": 0,
      "to_withdraw": 0,
      "withdraw_routes": 0,
      "curation_rewards": 0,
      "posting_rewards": 0,
      "proxied_vsf_votes": [
        0,
        0,
        0,
        0
      ],
      "witnesses_voted_for": 0,
      "last_post": "1970-01-01T00:00:00",
      "last_root_post": "1970-01-01T00:00:00",
      "last_vote_time": "1970-01-01T00:00:00",
      "post_bandwidth": 0,
      "pending_claimed_accounts": 0,
      "vesting_balance": "0.000 STEEM",
      "reputation": 0,
      "transfer_history": [],
      "market_history": [],
      "post_history": [],
      "vote_history": [],
      "other_history": [],
      "witness_votes": [],
      "tags_usage": [],
      "guest_bloggers": []
    }
  ],
  "id": 1,
  "__server__": "https://api.justyy.com",
  "__version__": "0.23.1",
  "__country__": "US",
  "__serverless_version__": "2025-10-13",
  "__steem_servers__": [
    "https://api.justyy.com",
    "https://api.steemit.com"
  ]
}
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
