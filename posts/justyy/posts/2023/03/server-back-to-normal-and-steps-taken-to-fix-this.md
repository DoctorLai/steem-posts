---
type: post
author: justyy
permlink: server-back-to-normal-and-steps-taken-to-fix-this
title: Server Back to Normal - and Steps Taken to Fix This
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, devops, steemdev, blog]
created: '2023-03-27T21:08:27Z'
updated: '2023-03-27T21:08:27Z'
url: /hive-102132/@justyy/server-back-to-normal-and-steps-taken-to-fix-this
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmc9qmd4fYnpyQPniFoSNwTWDCZKPLEja1TJepBzGXdy4L/image.png
children: 3
votes: 178
payout: 28.8
---

Site [https://steemyy.com](https://steemyy.com) was down for nearly 10+ hours, and finally it is back and the CPU usage has been observed back to normal.

Here were the steps taken:
1. Upgrade from Ubuntu 18.04 to Ubuntu 20.04 and then Ubuntu 22.04 via `do_release_upgrade` command, do remember to run this upgrade command in a saved session `screen -S upgrade`
2. Apply a [rate-limiting rule](https://helloacm.com/a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores/) to the / so that for any 10 second period, a maximum number of 20 requests are allowed per IP.
3. Set the [PHP-FPM process](https://helloacm.com/low-php-fpm-max_children-value-causes-website-slow-to-response-cloudflare-524-error/) to `pm=ondemand`, `pm.max_children=50` and `pm.max_request=500`

VPS Server Spec:
1. 4 Core Intel(R) Xeon(R) CPU E5-2680 v4 @ 2.40GHz
2. 6 GB RAM
3. 80 GB SSD
4. 4TB Bandwidth

Before:
![image.png](https://cdn.steemitimages.com/DQmc9qmd4fYnpyQPniFoSNwTWDCZKPLEja1TJepBzGXdy4L/image.png)

After:

![image.png](https://cdn.steemitimages.com/DQmV2L1b2WTKhfATCtETTydTrjvDpd3b37y2A2UyHc19AJj/image.png)


I will closely monitor this.

<hr/>

### [Steem](https://steemyy.com) to the Moon!
1. You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)
2. Register a free STEEM account at [here](https://steemyy.com/reg.php)


https://justyy.com/png/whale.png
