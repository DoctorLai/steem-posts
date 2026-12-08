---
type: post
author: justyy
permlink: disable-ssl-verifications-in-proxy-and-azure-node
title: Disable SSL Verifications in Proxy and Azure Node
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, ssl, programming, blog, steemitdev]
created: '2023-02-12T22:52:06Z'
updated: '2023-02-12T22:55:00Z'
url: /hive-102132/@justyy/disable-ssl-verifications-in-proxy-and-azure-node
app: steemit/0.2
format: markdown
image: https://justyy.com/png/whale.png
children: 2
votes: 122
payout: 30
---

For Proxy Node https://steemyy.com/node/ and Azure Load Balance Node: https://justyy.azurewebsites.net/api/steem the SSL verification has been disabled:

```js
const https = require('https');
const httpsAgent = new https.Agent({
    rejectUnauthorized: false,
});
```

And the [fetch API](https://helloacm.com/javascript-nodejs-function-to-check-the-plugins-on-steem-blockchain-rpc-nodes/) can be set to use the above custom agent:

```js
await fetch(URL, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    agent: httpsAgent,
    body: body,
});
```

Adding two more candidate RPC nodes (@upvu https://api.upvu.org and @jrcornel.wit https://steem.techs.exchange):

```json
{
  "__serverless_version__": "2023-02-12",
  "__steem_servers__": [
    "https://api.campingclub.me",
    "https://api.steemwow.com",
    "https://steemapi.3dkrender.com",
    "https://api.steem-fanbase.com",
    "https://api.blokfield.io",
    "https://api.upvu.org",
    "https://api.steemit.com",
    "https://api.justyy.com",
    "https://api.steemzzang.com",
    "https://api.pennsif.net",
    "https://steem.techs.exchange",
    "https://api.dlike.io",
    "https://steemapi.boylikegirl.club",
    "https://api.wherein.io",
    "https://api.steememory.com"
  ]
}
```

Also, added to [Node Status Tool](https://steemyy.com/overview.php)


<hr/>
<img src="https://justyy.com/png/whale.png" />

### [Steem](https://steemyy.com) to the Moon!
You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)
