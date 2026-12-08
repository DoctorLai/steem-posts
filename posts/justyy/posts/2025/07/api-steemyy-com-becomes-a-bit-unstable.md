---
type: post
author: justyy
permlink: api-steemyy-com-becomes-a-bit-unstable
title: api.steemyy.com becomes a bit unstable
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, loadbalancer, steemd, devops]
created: '2025-07-22T06:28:45Z'
updated: '2025-07-22T06:28:45Z'
url: /hive-102132/@justyy/api-steemyy-com-becomes-a-bit-unstable
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmV5gacHwhD8WnsjNAbsnAoMjFkcoLbUQN62jtvVJfm2Pj/image.png
children: 0
votes: 135
payout: 20.127
---

The [load balancer node](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) started to become "unhealty" since 8 hours ago
![image.png](https://cdn.steemitimages.com/DQmV5gacHwhD8WnsjNAbsnAoMjFkcoLbUQN62jtvVJfm2Pj/image.png)
![image.png](https://cdn.steemitimages.com/DQmcvQ7Gs2UcBi9z7y4pBJSfjVPVGkyRdUbxAeKDgmDx3cK/image.png)


while I was investigating, it became "healthy" again"
![image.png](https://cdn.steemitimages.com/DQmdW85KWqt8LDemKQaAv18CQfqWziBEGqGXpH7sRpfpQs5/image.png)

Here are the stats:
```
{
  "status": "OK",
  "datetime": "2025-07-22T06:19:39.579315",
  "source_commit": "ae6c6c77601436e496a8816ece2cbc6e26fbe3c2",
  "docker_tag": "latest",
  "jussi_num": 97535054,
  "status_code": 200,
  "__server__": "https://api.pennsif.net",
  "__version__": {
    "id": 0,
    "jsonrpc": "2.0",
    "result": {
      "blockchain_version": "0.23.0",
      "steem_revision": "5feab9b78d30a37506f252d7c72cfcdc88c34231",
      "fc_revision": "5feab9b78d30a37506f252d7c72cfcdc88c34231"
    }
  },
  "__servers__": [
    "https://api2.justyy.com",
    "https://api.pennsif.net",
    "https://api.steemitdev.com",
    "https://api.justyy.com",
    "https://api.steemit.com",
    "https://api.moecki.online",
    "https://api.botsteem.com"
  ],
  "__ip__": "::ffff:51.6.217.133",
  "__load_balancer_version__": "2025-03-07",
  "__stats__": {
    "total": 13110042,
    "rps": 7.43,
    "rps_stats": {
      "1min": 12.73,
      "5min": 4.94,
      "15min": 1.68
    },
    "rate_limit": {
      "windowMs": 30000,
      "maxRequests": 600
    },
    "seconds": 1765485,
    "uptime": {
      "startTime": "2025-07-01T19:54:54.339Z",
      "currentTime": "2025-07-22T06:19:39.408Z",
      "seconds": 45,
      "minutes": 24,
      "hours": 10,
      "days": 20,
      "month": 0,
      "year": 0
    },
    "access_counters": {
      "https://api.pennsif.net": {
        "percent": 47.06,
        "count": 6170061
      },
      "https://api.steemit.com": {
        "percent": 1.66,
        "count": 217864
      },
      "https://api.moecki.online": {
        "percent": 37.87,
        "count": 4965270
      },
      "https://api2.justyy.com": {
        "percent": 4.46,
        "count": 584418
      },
      "https://api.justyy.com": {
        "percent": 5.75,
        "count": 754102
      },
      "https://api.botsteem.com": {
        "percent": 2.58,
        "count": 338266
      },
      "https://api.steemitdev.com": {
        "percent": 0.61,
        "count": 80061
      }
    },
    "error_counters": {
      "https://api.steemit.com": {
        "errRate": 0.062,
        "total": 217864,
        "errorCount": 135,
        "succRate": 99.938
      },
      "https://api.moecki.online": {
        "errRate": 0.014,
        "total": 4965270,
        "errorCount": 718,
        "succRate": 99.986
      },
      "https://api.justyy.com": {
        "errRate": 0.034,
        "total": 754102,
        "errorCount": 255,
        "succRate": 99.966
      },
      "https://api.botsteem.com": {
        "errRate": 0.029,
        "total": 338266,
        "errorCount": 98,
        "succRate": 99.971
      },
      "https://api.pennsif.net": {
        "errRate": 0.016,
        "total": 6170061,
        "errorCount": 1001,
        "succRate": 99.984
      },
      "https://api2.justyy.com": {
        "errRate": 0.053,
        "total": 584418,
        "errorCount": 307,
        "succRate": 99.947
      },
      "https://api.steemitdev.com": {
        "errRate": 0.299,
        "total": 80061,
        "errorCount": 239,
        "succRate": 99.701
      }
    },
    "not_chosen_counters": {
      "https://api.pennsif.net": 1177,
      "https://api.botsteem.com": 1036,
      "https://api2.justyy.com": 93906,
      "https://api.steemit.com": 197,
      "https://api.justyy.com": 120,
      "https://api.steemitdev.com": 6517,
      "https://api.moecki.online": 467
    },
    "jussi_behind_counters": {
      "https://api.pennsif.net": 1828,
      "https://api2.justyy.com": 333
    },
    "timed_out_counters": {

    }
  }
}
```

I've restarted the docker container.


![image.png](https://cdn.steemitimages.com/DQme3PkYmcE4qSp8uzN4npCDAPdDM4J76uDuWjJixnbLgGN/image.png)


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
