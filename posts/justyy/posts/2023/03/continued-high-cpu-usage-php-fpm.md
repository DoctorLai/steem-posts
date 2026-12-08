---
type: post
author: justyy
permlink: continued-high-cpu-usage-php-fpm
title: Continued High CPU Usage (PHP-FPM)
category: blog
tags: [blog, steem, server, devops]
created: '2023-03-27T09:43:24Z'
updated: '2023-03-27T09:43:24Z'
url: /blog/@justyy/continued-high-cpu-usage-php-fpm
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmc9qmd4fYnpyQPniFoSNwTWDCZKPLEja1TJepBzGXdy4L/image.png
children: 3
votes: 185
payout: 29.427
---

[Earlier](https://steemit.com/blog/@justyy/high-cpu-usage-for-the-last-few-days-steemyy-com), it was observed that the CPU usage spiked for a longer period of time than expected. I took a deep dive and found no usual activity. However, it was mainly caused by [PHP-FPM process](https://helloacm.com/low-php-fpm-max_children-value-causes-website-slow-to-response-cloudflare-524-error/).

![image.png](https://cdn.steemitimages.com/DQmc9qmd4fYnpyQPniFoSNwTWDCZKPLEja1TJepBzGXdy4L/image.png)

The logs are fine - and not much traffic from bots. so I guess it is due to configurations/settings.

The php-fpm is set to "ondemand" mode with a `pm.max_children` set to 64. It is running on a 4 Core - 6 GB VPS as shown above.

I have in the meantime set a [rate-limiting rule](https://helloacm.com/a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores/) to the / e.g. what-ever traffic comes in for about 1 visit per second.

I will closely monitor this.

<hr/>

### [Steem](https://steemyy.com) to the Moon!
1. You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)
2. Register a free STEEM account at [here](https://steemyy.com/reg.php)


https://justyy.com/png/whale.png
