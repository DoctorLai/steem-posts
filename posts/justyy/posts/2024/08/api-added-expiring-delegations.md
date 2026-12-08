---
type: post
author: justyy
permlink: api-added-expiring-delegations
title: 'API added: expiring-delegations'
category: hive-102132
tags: [hive-102132, witness-category, witness, api, steemit, steemitdev, programming, delegations]
created: '2024-08-19T07:28:24Z'
updated: '2024-08-19T13:28:15Z'
url: /hive-102132/@justyy/api-added-expiring-delegations
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/design/steem-api-design.jpg
children: 0
votes: 164
payout: 34.231
---

## API
List of APIs provided by @justyy can be found [here](https://steemyy.com/list-of-api.php)

### Design

https://steemyy.com/images/design/steem-api-design.jpg


![image.png](https://cdn.steemitimages.com/DQmTvMnGVCWTLfemhGxZxiSY6UUwXFFmfQCPnzk1ymHkfEc/image.png)

API expiring-delegations added, now you can use:

> curl -s "https://api.justyy.workers.dev/api/steemit/expiring-delegations/?cached&id=justyy"

```json
[
  {
    "id": 14543680,
    "delegator": "justyy",
    "vesting_shares": 296459748.408969,
    "expiration": "2024-08-21T08:00:09",
    "sp": 173784.16767793059
  },
  {
    "id": 14544169,
    "delegator": "justyy",
    "vesting_shares": 25905305.416771,
    "expiration": "2024-08-22T14:00:09",
    "sp": 15185.64312510202
  },
  {
    "id": 14544207,
    "delegator": "justyy",
    "vesting_shares": 69199641.724364,
    "expiration": "2024-08-22T15:00:09",
    "sp": 40564.70466975466
  }
]
```

### Parameters:
**Required** id: the steem account name
**Optional**  limit: default to 100
**Optional** start: default to current timestamp "YYYY-MM-DDT00:11:22" for example "2023-01-02T01:02:03"

### Error cases:

If the limit is invalid
```
{
  "name": "RPCError",
  "code": -32003,
  "data": {
    "code": 10,
    "name": "assert_exception",
    "message": "Assert Exception",
    "stack": [
      {
        "context": {
          "level": "error",
          "file": "database_api.cpp",
          "line": 821,
          "method": "list_vesting_delegation_expirations",
          "hostname": "",
          "timestamp": "2024-08-19T07:24:27"
        },
        "format": "args.limit <= DATABASE_API_SINGLE_QUERY_LIMIT: ",
        "data": {}
      }
    ]
  }
}
```

If the account is invalid: it returns null.
If the account is not found or no expiring delegations are found, it will return empty array [].
If the start parameter is invalid: it will return "Invalid Time Stamp"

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
