---
type: post
author: justyy
permlink: api-added-account-recovery
title: 'API Added: account-recovery'
category: hive-102132
tags: [hive-102132, witness-category, api, steem, steemit, steemitdev, steemtools, witness]
created: '2024-08-26T07:07:12Z'
updated: '2024-08-26T07:07:12Z'
url: /hive-102132/@justyy/api-added-account-recovery
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmTFShLdB5DAFbqhLaQTD9CNzzeHJGW3aM5vskt4UUAEKY/image.png
children: 1
votes: 122
payout: 37.302
---

I've added an API to find the account recovery:

>  curl -s "https://api.justyy.workers.dev/api/steemit/account-recovery/?cached&id=justyy222" | jq
{
  "requests": [
    {
      "id": 2238,
      "account_to_recover": "justyy222",
      "recovery_account": "happyukgo",
      "effective_on": "2024-09-24T06:15:33"
    }
  ]
}


![image.png](https://cdn.steemitimages.com/DQmTFShLdB5DAFbqhLaQTD9CNzzeHJGW3aM5vskt4UUAEKY/image.png)

Passing parameter with POST is also fine:

>  curl -s -X POST -d "id=justyy222" "https://api.justyy.workers.dev/api/steemit/account-recovery/?cached" | jq

If no account recovery changes in process, you will find the "requests" field an empty array.

When account id is not given, or not found, it will return "null". When account name is not valid, it will report error.  For example:

> curl -s "https://api.justyy.workers.dev/api/steemit/account-recovery/?cached&id=justyy222asdfasdfasdf" | jq
> "Account name should be shorter."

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
