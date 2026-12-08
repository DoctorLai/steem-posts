---
type: post
author: justyy
permlink: steem-rpc-node-updated-2023-05-09
title: Steem RPC Node Updated (2023-05-09)
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, rpc, nodes]
created: '2023-05-09T22:31:51Z'
updated: '2023-07-18T22:23:30Z'
url: /hive-102132/@justyy/steem-rpc-node-updated-2023-05-09
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 6
votes: 907
payout: 27.458
---

Once a while - I'll update the following Steem RPC Nodes e.g. Remove/Add Deprecated Candidate Nodes. Last updated was at [2023-03-29](https://steemit.com/hive-102132/@justyy/updating-load-balancer-candidate-nodes-2023-3-29).

- [Steem Proxy Node](https://steemyy.com/node/)
- [Steem Azure Load Balancer Node](https://justyy.azurewebsites.net/api/steem)
- [Steem CloudFlare Load Balancer Node](https://steem.senior.workers.dev/)
I no longer update [Steem AWS Load Balancer Node](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) as it is not very cost effective.

In today's update - I remove @jrcornel.wit's Node (steem.techs.exchange) as it seems no longer accessible for a few days.

## How to Get the Version?
```bash
$ curl -s -X GET "https://steem.senior.workers.dev/" | jq ".__serverless_version__"
"2023-05-09"
```

## How to Get the Current List of Candidate Nodes?
These nodes on the list are in general available/reliable with a high probability.

```bash
$ curl -s -X GET "https://steem.senior.workers.dev/" | jq ".__steem_servers__"
[
  "https://api.dlike.io",
  "https://api.steememory.com",
  "https://api.blokfield.io",
  "https://api.pennsif.net",
  "https://api.justyy.com",
  "https://api.campingclub.me",
  "https://api.wherein.io",
  "https://api.upvu.org",
  "https://steemapi.boylikegirl.club",
  "https://api.steemit.com"
]
```

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>

**Next Update: <a href="https://steemit.com/hive-102132/@justyy/steem-rpc-node-updated-2023-07-18">Steem RPC Node Updated (2023-07-18)</a>**
