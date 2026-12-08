---
type: post
author: justyy
permlink: a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores
title: A Simple Rate Limiter for CloudFlare Workers (Serverless API) based on KV Stores
category: blog
tags: [blog, tech, programming, cloudflare, serverless, api]
created: '2022-08-27T20:21:18Z'
updated: '2022-08-28T22:51:48Z'
url: /blog/@justyy/a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRTdQguNDBC9r1ZL3QQE7omFQxQksVwJok3EWMsQnAPVU/image.png
children: 3
votes: 130
payout: 28.41
---

![image.png](https://cdn.steemitimages.com/DQmRTdQguNDBC9r1ZL3QQE7omFQxQksVwJok3EWMsQnAPVU/image.png)

CloudFlare Workers is a Serverless Technology. We can use it to host the Serverless APIs. However, no matter what the status code or content is returned from the cloudflare worker, it will be counted as one request because the worker function is hit. Therefore, it is necessary to <a href="https://helloacm.com/design-a-logger-rate-limiter-in-c-java/" title="Design a Logger Rate Limiter in C++/Java">rate limit</a> the CloudFlare Worker APIs in order to avoid <a href="https://helloacm.com/cloudflare-unexpected-high-usage-of-api-requests-how-to-avoid-surprising-billing/" title="Cloudflare Worker Unexpected High Usage of API Requests – How to Avoid Surprising Billing?">surprising billing</a>.

Please note that, the Free Tier of CloudFlare worker has a daily 100K requests cap. Requests exceeding that threshold will fail (either soft or hard returning 1027 status code). For Paid plan, there is no Usage Cap, but we can always set a Usage-based Notification once the number of requests exceeds a threshold.

<h3>Using CloudFlare Rate Limiter Product to Rate Limiting the CLoudFlare Workers</h3>
The CloudFlare provides a inhouse Rate Limiter. However, in order to use the CloudFlare Rate Limiter on Worker, we have to bind the worker functions to a domain (and add a route) first in order to configure and enable the rate limiting.

Currently, CloudFlare Rate Limiter charges like 2 cent per 10K requests, so maybe it is better to utilize this feature without managing the rate limiting ourselves.

<h3>A Simple Rate Limiter for CloudFlare (Serverless API) based on KV Stores</h3>
CloudFlare provides a KV Store (Key Value) which is a eventually consistent data storage. In order to use this, we have to first create a namespace in Workers/KV and then bind it to the worker function (under Workers/Settings/Variables). Assume we have binded the NAMESPACE to KV, then we can add the following <a href="https://helloacm.com/easy-rate-limit-in-php-using-simple-strategy-an-api-example/" title="Easy Rate Limit in PHP using Simple Strategy – An API Example">Rate Limiter</a> logics at the begining of handling the requests.

```
async function handleRequest(request) {
  let res;
  const MAX_REQUESTS = 60;
  const ip = request.headers.get("CF-Connecting-IP");

  let value = await KV.get(ip)
  if (value === null) {
    value = 1;
  }
  if (value >= MAX_REQUESTS) {
      res = new Response(null, {
        status: 429,
        statusText: 'Too Many Requests',
      });
      res.headers.set('Access-Control-Allow-Origin', '*');
      res.headers.set('Cache-Control', 'max-age=3');    
      return res;
  }

  try {    
    await KV.put(ip, parseInt(value) + 1, { expirationTtl: 61 });
  } catch (e) {
    // ignore
  }  
  // the main Worker API logics 
  // ...
}
```

However, there are limitations:

<ul>
<li>The expirationTtl parameter setting the key-value expires in seconds from now - should be set to at least 60 or more. This is due to that the CloudFlare KV will be propagated to edge servers no more than 60 seconds.</li>
<li>The KV supports unlimited reads and writes (different keys). For same keys, max 1 write per second. For Free Tier, there is a daily cap of 100K reads and 1000 writes. Therefore, we have to put the KV.put in a try-catch to ignore the failure especially if it is under Free Tier.</li>
<li>The KV is an event consistent storage, so the read may reflect to an old state. So it might not work precisely.</li>
<li>Since there is only 1 write per second, thus any MAX REQUESTS larger than 60 may not be actually hit.</li>
<li>We use the <a href="https://helloacm.com/c-macro-function-to-convert-a-ip-address-into-a-32-bit-integer/" title="C Macro/Function to Convert a IP Address into a 32-bit Integer">IP address</a> as the keys (the buckets), so therefore might not work the best especially if an IP address is shared among many.</li>
</ul>

But, still, better than nothing. We can still apply the above simple <a href="https://helloacm.com/design-a-rate-limiter-in-python/" title="Design a Rate Limiter in Python">rate limiter</a> logics to avoid flood spam the CloudFlare Worker!

Reposted to [Blog](https://helloacm.com/a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores/)



^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
- [Steem Blockchain Tools](https://steemyy.com)
- [Free Cryptos API](https://steemit.com/witness-category/@justyy/serverless-api-to-query-the-cryptos-and-fiat)
- [VPS Database](https://anothervps.com/vps-database/)
- [Computing Technology Blog](https://helloacm.com)
- [A few useless tools](https://helloacm.com/tools/)
- [And some other online software/tools](https://steakovercooked.com/Software.Home)
- [Merge Files/Videos](https://slowapi.com/merge-videos/)
- [LOGO Turtle Programming Chrome Extension](https://chrome.google.com/webstore/detail/logo-turtle-graphics/dcoeaobaokbccdcnadncifmconllpihp)
- [Teaching Kids Programming - Youtube Channel](https://www.youtube.com/channel/UCK2ugmUOoYne1qQfSAph4nQ?view_as=subscriber) and [All Contents](https://github.com/DoctorLai/Teaching-Kids-Programming/blob/main/README.md)

#### Steem/Swap to USDT Swap
I also made this [Super Easy/Handy Service to Convert your STEEM or SBD to USDT (TRC-20)](https://steemyy.com/steem2usdt.php)

#### Delegation Service
[Voting Power Considered in Voting Schema](https://steemit.com/blog/@justyy/voting-power-considered-in-voting-schema) and [Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
