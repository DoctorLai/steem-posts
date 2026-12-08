---
type: post
author: justyy
permlink: steem-rpc-node-updated-2023-07-18
title: Steem RPC Node Updated (2023-07-18)
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, rpc, nodes]
created: '2023-07-18T22:22:39Z'
updated: '2023-07-18T22:22:39Z'
url: /hive-102132/@justyy/steem-rpc-node-updated-2023-07-18
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmY5nTfYyPX4p4jwe22jnwRXUfeozdv2h6hGkgTmehgTCr/image.png
children: 2
votes: 1125
payout: 26.135
---

Once a while - I'll update the following Steem RPC Nodes e.g. Remove/Add Deprecated Candidate Nodes. Last updated was at [2023-05-09](https://steemit.com/hive-102132/@justyy/steem-rpc-node-updated-2023-05-09).

- [Steem Proxy Node](https://steemyy.com/node/)
- [Steem Azure Load Balancer Node](https://justyy.azurewebsites.net/api/steem)
- [Steem CloudFlare Load Balancer Node](https://steem.senior.workers.dev/)
I no longer update [Steem AWS Load Balancer Node](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) as it is not very cost effective.

In today's update - I added the Full Node by @moecki 
https://api.moecki.online
See his post: https://steemit.com/@moecki/moecki-witness-update-july-2023

## How to Get the Version?
```bash
$ curl -s -X GET "https://steem.senior.workers.dev/" | jq ".__serverless_version__"
"2023-05-09"
```

## How to Get the Current List of Candidate Nodes?
These nodes on the list are in general available/reliable with a high probability.


![image.png](https://cdn.steemitimages.com/DQmY5nTfYyPX4p4jwe22jnwRXUfeozdv2h6hGkgTmehgTCr/image.png)

```bash
$ curl -s -X GET "https://steem.senior.workers.dev/" | jq ".__steem_servers__"
[
  "https://api.upvu.org",
  "https://api.moecki.online",
  "https://steemapi.boylikegirl.club",
  "https://api.pennsif.net",
  "https://api.campingclub.me",
  "https://api.blokfield.io",
  "https://api.dlike.io",
  "https://api.justyy.com",
  "https://api.steememory.com",
  "https://api.wherein.io",
  "https://api.steemit.com"
]
```

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
