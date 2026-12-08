---
type: post
author: justyy
permlink: adding-xdc-and-lunc-in-crypto-query-api
title: Adding XDC and LUNC in Crypto Query API
category: crypto
tags: [crypto, blog, api, query, xdc, lunc, steem, steemitdev]
created: '2023-05-02T19:23:24Z'
updated: '2023-05-02T19:23:24Z'
url: /crypto/@justyy/adding-xdc-and-lunc-in-crypto-query-api
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPfYTigVZHZKK1KJxuE4AEWZcPeZHii7r2fbTuGbwCWdr/image.png
children: 8
votes: 422
payout: 28.578
---

Getting an email today, titled "Missing coin for price.justyy.workers.dev/query" which is the [Crypto Lookup/Query API](https://helloacm.com/bash-script-to-query-and-monitor-the-crypto-prices-exchange-rate-to-fiat/) I made 

![image.png](https://cdn.steemitimages.com/DQmPfYTigVZHZKK1KJxuE4AEWZcPeZHii7r2fbTuGbwCWdr/image.png)

Adding support for two coins is trivial - just checking the coin symbol and adding them to json.

Tested it manually and seems working as expected!

```bash
$curl -X POST "https://price.justyy.workers.dev/query/" --data "xdc"
{"query":["xdc"],"time":"2023-05-02T19:12:06.601Z","result":["1 XDC = 0.038089864924999994 USD"]}

$ curl -X POST "https://price.justyy.workers.dev/query/" --data "lunc"
{"query":["lunc"],"time":"2023-05-02T19:12:16.321Z","result":["1 LUNC = 0.0001067 USD"]}
```

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
