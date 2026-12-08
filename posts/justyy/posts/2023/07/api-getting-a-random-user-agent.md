---
type: post
author: justyy
permlink: api-getting-a-random-user-agent
title: 'API: Getting a Random User Agent'
category: blog
tags: [blog, api, user-agent, programming]
created: '2023-07-29T09:19:45Z'
updated: '2023-07-29T09:19:45Z'
url: /blog/@justyy/api-getting-a-random-user-agent
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWu9ZAYE4qsozUuYLqxAih4y3LcCf8FpsKfZo42pkdnrr/image.png
children: 0
votes: 382
payout: 28.224
---

I have added a API so that you can get a random <a href="https://helloacm.com/how-to-ban-bad-bots-by-user-agent-in-htaccess/">user agent string</a>. Please note that is still in beta, and not recommended  for use in production.

Also, the requests may be <a href="https://helloacm.com/a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores/">rate limited</a>.

```bash
curl -s "https://str.justyy.workers.dev/random-user-agent/" | jq
```

```json
{
  "total": 104,
  "picked": 67,
  "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36"
}
```


![image.png](https://cdn.steemitimages.com/DQmWu9ZAYE4qsozUuYLqxAih4y3LcCf8FpsKfZo42pkdnrr/image.png)


### List of User Agents
I have put some user agents here: https://gist.github.com/DoctorLai/febe5d6d422a77562ee9bca194d219a5

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
