---
type: post
author: justyy
permlink: cloudflare-provides-free-rate-limiter-for-api
title: Cloudflare Provides Free Rate Limiter for API
category: cloudflare
tags: [cloudflare, api, node, steem, steemit, blog, tech]
created: '2022-11-26T13:47:18Z'
updated: '2022-11-26T13:47:18Z'
url: /cloudflare/@justyy/cloudflare-provides-free-rate-limiter-for-api
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQf1FifXRmHrrqnXMWapvSyTekBLDtdVzYXQoWU1jBZpe/image.png
children: 0
votes: 102
payout: 29.79
---

Previously, the [Cloudflare](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/) has a metered rate limiter, which is not cheap.  Now, the cloudflare decides to provide this for free (even for free plans):

https://blog.cloudflare.com/unmetered-ratelimiting/

Free plans has 1 rate limiter rule and Pro plans has 2.

![image.png](https://cdn.steemitimages.com/DQmQf1FifXRmHrrqnXMWapvSyTekBLDtdVzYXQoWU1jBZpe/image.png)


![image.png](https://cdn.steemitimages.com/DQmQyZ4geeTttm1zv3CYc9Sqeyk2QUggJfRa1Dzw1TJN4bf/image.png)

For free plans, the rate limit period is 10 seconds, for Pro, it can be set to 1 minute, and for Enterprise, it can be up to 10 minutes.

![image.png](https://cdn.steemitimages.com/DQmfVwjCgNxMkPGvff2WKZyEzzCGFqVQMLJ9jtmSgmqdWF4/image.png)

I have added a Rate Limiting rule to the [Proxy Node](https://steemyy.com/node/)

<hr/>

## [Steem](https://steemyy.com) to the moon!
