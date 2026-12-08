---
type: post
author: justyy
permlink: bytespider-tiktok-byte-dance-bot-causing-high-cpu-usage-to-steemyy-com
title: Bytespider (Tiktok, Byte Dance) Bot Causing High CPU Usage to SteemYY.com
category: blog
tags: [blog, steem, steemit, bytespider, devops]
created: '2023-09-17T09:38:54Z'
updated: '2023-09-17T09:38:54Z'
url: /blog/@justyy/bytespider-tiktok-byte-dance-bot-causing-high-cpu-usage-to-steemyy-com
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVpbjm5FGgCE9Dmj8mkHRr4ptzcR1D2jkH7DNuqbAWYAE/image.png
children: 4
votes: 1360
payout: 30.106
---

Yesterday, the Bytespider was bombing https://steemyy.com from different IPs and that causes [high CPU usage](https://helloacm.com/stop-angry-bots-such-as-360spider-to-crawel-my-site/) which was nearly DDOS.

The requests are with the following [User-agent strings](https://helloacm.com/parse-user-agent/):

![image.png](https://cdn.steemitimages.com/DQmVpbjm5FGgCE9Dmj8mkHRr4ptzcR1D2jkH7DNuqbAWYAE/image.png)


![image.png](https://cdn.steemitimages.com/DQme1CqVjMTmPBzTWmBGdcVJ6aZU5WMLQKWenkMFbVVoGoc/image.png)

I have immediately deployed a [CloudFlare firewall rule](https://helloacm.com/4-reasons-to-upgrade-the-cloudflare-free-plan-to-pro/) to block those traffic.

![15088ab86c1076ce4faf1a9340d5cdad.jpg](https://cdn.steemitimages.com/DQmWdzvtX6mwdnfjSAQaPXGcSMgZWusj2r3WgWw6ofk3VXc/15088ab86c1076ce4faf1a9340d5cdad.jpg)

And the CPU usage is now normal:


![image.png](https://cdn.steemitimages.com/DQmdBHhn5W2srogsoF2rbCCd4AkbWS3XNnBTy77kQJ1nXaW/image.png)
![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
