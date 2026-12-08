---
type: post
author: justyy
permlink: high-server-usage-due-to-dos-attack-from-a-bad-ip-66-29-147-234
title: High Server Usage Due to DOS Attack from a Bad IP (66.29.147.234)
category: blog
tags: [blog, dos, devops, vps, server, ip]
created: '2023-05-20T21:12:12Z'
updated: '2023-05-20T21:12:12Z'
url: /blog/@justyy/high-server-usage-due-to-dos-attack-from-a-bad-ip-66-29-147-234
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdBBqxo6JsaiAPU5c6Fd3zzHoc1EmgXNhTfYWXyMf3MKF/image.png
children: 2
votes: 849
payout: 29.552
---

I have been getting alerts - the server is on [High CPU spikes](https://helloacm.com/best-way-to-cool-down-cpu-temperature-by-increasing-the-cpu-fan-speed-in-bios-of-hpz800-server/) for a few hours. I was outside.

![image.png](https://cdn.steemitimages.com/DQmdBBqxo6JsaiAPU5c6Fd3zzHoc1EmgXNhTfYWXyMf3MKF/image.png)

When I got home, I quickly investigated the [logs](https://helloacm.com/how-to-enable-and-monitor-the-slow-logs-for-php-fpm/), and identified a bad actor ((ip.src in {66.29.147.234}))
![image.png](https://cdn.steemitimages.com/DQmXgHctDNkUNBW4xkkyP5jKzCvq1D4reLcGxYR1o4CzhEU/image.png)

Then, I added the IP to the [CloudFlare](https://helloacm.com/4-reasons-to-upgrade-the-cloudflare-free-plan-to-pro/) WAF (Web Access Firewall), and the server returns to normal.
![image.png](https://cdn.steemitimages.com/DQmQWJhp4ajNKKiHeeWRmuUQbMCf3oWjyJLo2g7PtkMjec7/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
