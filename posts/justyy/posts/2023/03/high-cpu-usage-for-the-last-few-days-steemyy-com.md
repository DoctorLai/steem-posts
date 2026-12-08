---
type: post
author: justyy
permlink: high-cpu-usage-for-the-last-few-days-steemyy-com
title: High CPU Usage for the last few days (steemyy.com)
category: blog
tags: [blog, steem, server, devops]
created: '2023-03-24T14:48:54Z'
updated: '2023-03-24T14:48:54Z'
url: /blog/@justyy/high-cpu-usage-for-the-last-few-days-steemyy-com
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVVD47hZgwKpbV7tnXsDaMKa9ujYsiAJZayaTkcz6EgfY/image.png
children: 2
votes: 122
payout: 29.636
---

I have observed High CPU usage for site [steemyy.com](https://steemyy.com) in the last few days.

![image.png](https://cdn.steemitimages.com/DQmVVD47hZgwKpbV7tnXsDaMKa9ujYsiAJZayaTkcz6EgfY/image.png)

This is a 4 cores (2.4GHz Intel Xeon CPU E5-2680), 6G RAM [VPS](https://anothervps.com/vps-database).

The normal load should be less than 4. But it is staying abnormally higher than 4 for a longer period of time. 

I also received notification of emails:

![image.png](https://cdn.steemitimages.com/DQmc1C46ox8crYc6vT8XJv4NC2jPrzRzS1jpoirYvpEn1NG/image.png)

The process php-fpm is responsible for handling the PHP scripts, and thus most likely it is the website traffic. I checked the traffic, not seeing much unusual activities apart from [search bots crawling](https://helloacm.com/stop-angry-bots-such-as-360spider-to-crawel-my-site/).

The server is behind [CloudFlare](https://helloacm.com/a-simple-rate-limiter-for-cloudflare-workers-serverless-api-based-on-kv-stores/), and I do have a few rules to block the naughty IPs. 

I also have a [rate-limit](https://helloacm.com/design-a-rate-limiter-in-python/) rule for the Proxy Node at endpoint [/node](https://steemyy.com/node/)

I will closely monitor this.

<hr/>

### [Steem](https://steemyy.com) to the Moon!
1. You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)
2. Register a free STEEM account at [here](https://steemyy.com/reg.php)


https://justyy.com/png/whale.png
