---
type: post
author: justyy
permlink: status-of-two-lb-nodes-api-steemyy-com-and-steem-justyy-com
title: Status of Two LB Nodes (api.steemyy.com and steem.justyy.com)
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, loadbalancer, steemtools]
created: '2025-01-07T16:10:09Z'
updated: '2025-01-07T16:10:09Z'
url: /hive-102132/@justyy/status-of-two-lb-nodes-api-steemyy-com-and-steem-justyy-com
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 2
votes: 185
payout: 27.032
---

## Status of Two LB Nodes
I've maintained two LB Nodes, and open sourced the code [here](https://github.com/doctorlai/steem-load-balancer):

### api.steemyy.com
Location: London, UK

<pre>
{
    "status": "OK",
    "datetime": "2025-01-07T16:03:05.974604",
    "source_commit": "ae6c6c77601436e496a8816ece2cbc6e26fbe3c2",
    "docker_tag": "latest",
    "jussi_num": 91916994,
    "status_code": 200,
    "__server__": "https://api.steemit.com",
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
        "https://rpc.amarbangla.net",
        "https://api.steemit.com",
        "https://steemapi.boylikegirl.club",
        "https://api.wherein.io",
        "https://api.steemitdev.com",
        "https://api2.justyy.com",
        "https://api.moecki.online",
        "https://api.dlike.io",
        "https://api.campingclub.me",
        "https://api.steememory.com",
        "https://api.justyy.com",
        "https://api.pennsif.net"
    ],
    "__ip__": "::ffff:51.6.217.216",
    "__load_balancer_version__": "2024-11-23",
    "__stats__": {
        "total": 16850746,
        "rps": 4.41,
        "rps_stats": {
            "1min": 6.67,
            "5min": 7.32,
            "15min": 5.89
        },
        "seconds": 3818485,
        "uptime": {
            "startTime": "2024-11-24T11:23:09.538Z",
            "currentTime": "2025-01-07T16:04:35.133Z",
            "seconds": 25,
            "minutes": 41,
            "hours": 4,
            "days": 14,
            "month": 1,
            "year": 0
        },
        "access_counters": {
            "https://api.steemitdev.com": {
                "percent": 19.08,
                "count": 3215043
            },
            "https://api.steemit.com": {
                "percent": 14.06,
                "count": 2369070
            },
            "https://api.justyy.com": {
                "percent": 63.98,
                "count": 10780486
            },
            "https://api2.justyy.com": {
                "percent": 2.86,
                "count": 482513
            },
            "https://api.wherein.io": {
                "percent": 0.01,
                "count": 1943
            },
            "https://rpc.amarbangla.net": {
                "percent": 0,
                "count": 75
            },
            "https://api.campingclub.me": {
                "percent": 0,
                "count": 710
            },
            "https://api.dlike.io": {
                "percent": 0,
                "count": 78
            },
            "https://api.moecki.online": {
                "percent": 0,
                "count": 542
            },
            "https://api.steememory.com": {
                "percent": 0,
                "count": 69
            },
            "https://api.pennsif.net": {
                "percent": 0,
                "count": 198
            },
            "https://steemapi.boylikegirl.club": {
                "percent": 0,
                "count": 19
            }
        },
        "error_counters": {
            "https://api.steemitdev.com": {
                "errRate": 1.528,
                "total": 3215043,
                "errorCount": 49121,
                "succRate": 98.472
            },
            "https://api.steemit.com": {
                "errRate": 1.448,
                "total": 2369070,
                "errorCount": 34311,
                "succRate": 98.552
            },
            "https://api.justyy.com": {
                "errRate": 0.356,
                "total": 10780486,
                "errorCount": 38357,
                "succRate": 99.644
            },
            "https://api2.justyy.com": {
                "errRate": 0.183,
                "total": 482513,
                "errorCount": 884,
                "succRate": 99.817
            }
        }
    }
}
</pre>

The Steemit API ecosystem demonstrates robust performance and reliability, as evidenced by recent operational statistics. The system's uptime since November 24, 2024, spans over 44 days, with steady request rates averaging 4.41 requests per second (RPS) and peaking at 7.32 RPS over 5-minute intervals. The platform has handled a total of 16,850,746 requests during this period, reflecting its extensive usage and scalability.

Among the servers, https://api.justyy.com emerges as the dominant endpoint, processing 63.98% of all requests, equivalent to over 10.7 million calls, with an impressive success rate of 99.644%. Other prominent servers include https://api.steemitdev.com and https://api.steemit.com, handling 19.08% and 14.06% of traffic, respectively. Both these endpoints maintain high success rates above 98%, although they exhibit slightly higher error rates (1.528% and 1.448%, respectively) compared to Justyy's main API.

The API's load balancing mechanism effectively distributes traffic across multiple endpoints, including lesser-used servers like https://rpc.amarbangla.net, https://api.wherein.io, and others. These servers contribute marginally to the total traffic but serve as valuable redundancies, ensuring uninterrupted service during peak loads or outages.

Error counters highlight areas for potential optimization. The main contributors to error rates are https://api.steemitdev.com and https://api.steemit.com, collectively accounting for nearly 83,000 errors. While these rates are minor relative to their high request volumes, further refinements in request handling could improve the overall reliability of the network.

In terms of software versions, the [blockchain](https://helloacm.com/crypto-is-just-the-tip-of-the-blockchain-iceberg/) operates on version 0.23.0, with the latest Steem and fc revisions, ensuring compatibility and security. The backend's commit source and Docker infrastructure ("latest" tag) underline the system's alignment with up-to-date development practices. Together, these statistics highlight a well-maintained, high-performing API infrastructure capable of supporting the dynamic demands of the Steem ecosystem.

### steem.justyy.com
Location: Dallas, TX, USA

<pre>
{
    "status": "OK",
    "datetime": "2025-01-07T16:05:40.944182",
    "source_commit": "ae6c6c77601436e496a8816ece2cbc6e26fbe3c2",
    "docker_tag": "latest",
    "jussi_num": 91917049,
    "status_code": 200,
    "__server__": "https://api.wherein.io",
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
        "https://api.steemit.com",
        "https://api.wherein.io",
        "https://steemapi.boylikegirl.club",
        "https://api.campingclub.me",
        "https://api.moecki.online",
        "https://api.steemitdev.com",
        "https://api.dlike.io",
        "https://api2.justyy.com",
        "https://api.justyy.com",
        "https://api.steememory.com",
        "https://rpc.amarbangla.net",
        "https://api.pennsif.net"
    ],
    "__ip__": "::ffff:51.6.217.216",
    "__load_balancer_version__": "2024-11-23",
    "__stats__": {
        "total": 6699822,
        "rps": 1.75,
        "rps_stats": {
            "1min": 3.13,
            "5min": 2.87,
            "15min": 1.56
        },
        "seconds": 3818529,
        "uptime": {
            "startTime": "2024-11-24T11:23:31.871Z",
            "currentTime": "2025-01-07T16:05:40.934Z",
            "seconds": 9,
            "minutes": 42,
            "hours": 4,
            "days": 14,
            "month": 1,
            "year": 0
        },
        "access_counters": {
            "https://api.wherein.io": {
                "percent": 82.08,
                "count": 5498961
            },
            "https://api.pennsif.net": {
                "percent": 12.93,
                "count": 866310
            },
            "https://api.moecki.online": {
                "percent": 2.2,
                "count": 147101
            },
            "https://api.campingclub.me": {
                "percent": 2.19,
                "count": 146979
            },
            "https://rpc.amarbangla.net": {
                "percent": 0.26,
                "count": 17248
            },
            "https://api2.justyy.com": {
                "percent": 0.04,
                "count": 2812
            },
            "https://api.dlike.io": {
                "percent": 0.11,
                "count": 7195
            },
            "https://api.justyy.com": {
                "percent": 0.05,
                "count": 3082
            },
            "https://api.steememory.com": {
                "percent": 0.02,
                "count": 1357
            },
            "https://api.steemitdev.com": {
                "percent": 0.06,
                "count": 4312
            },
            "https://api.steemit.com": {
                "percent": 0.06,
                "count": 4327
            },
            "https://steemapi.boylikegirl.club": {
                "percent": 0,
                "count": 138
            }
        },
        "error_counters": {
            "https://api.wherein.io": {
                "errRate": 0,
                "total": 5498961,
                "errorCount": 2,
                "succRate": 100
            },
            "https://api.steemit.com": {
                "errRate": 7.164,
                "total": 4327,
                "errorCount": 310,
                "succRate": 92.836
            },
            "https://api.steemitdev.com": {
                "errRate": 5.45,
                "total": 4312,
                "errorCount": 235,
                "succRate": 94.55
            }
        }
    }
}
</pre>

The WhereIn API demonstrates its prominence within the Steemit network as it handles the majority of requests routed through its servers. With 82.08% of traffic directed to https://api.wherein.io, equating to 5,498,961 requests, this endpoint operates with impeccable reliability, achieving a remarkable 100% success rate and recording only two errors during its operational period.

While other endpoints like https://api.pennsif.net and https://api.moecki.online contribute to the system’s redundancy and load distribution, their traffic share is significantly smaller, at 12.93% and 2.2%, respectively. Lesser-utilized servers such as https://api.campingclub.me and https://rpc.amarbangla.net collectively handle about 4.65% of requests, reflecting a robust distribution strategy to manage smaller workloads and provide backup options.

The performance of https://api.steemit.com and https://api.steemitdev.com stands in stark contrast. Despite handling fewer requests (0.06% of the total traffic), these servers exhibit higher error rates of 7.164% and 5.45%, respectively. Such figures indicate potential inefficiencies in request processing, resulting in diminished success rates of 92.836% and 94.55%. Addressing these issues could further enhance the reliability of these nodes.

The overall traffic rate for the network is relatively modest, averaging 1.75 requests per second (RPS) over the uptime period. However, the 5-minute peak rate of 2.87 RPS demonstrates occasional bursts in activity. The consistent operation since November 24, 2024, underscores the stability of the underlying infrastructure, even with variations in load distribution.

The system's reliance on up-to-date blockchain software (version 0.23.0) and alignment with the latest Steem and FC revisions further ensures secure and efficient processing. Collectively, these statistics emphasize a high-performing API network with room for targeted improvements in specific endpoints.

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
