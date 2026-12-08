---
type: post
author: justyy
permlink: high-cpu-load-due-to-php-fpm-process
title: High CPU Load Due to PHP-FPM Process
category: blog
tags: [blog, php-fpm, cpu, website, load, devops]
created: '2023-10-20T18:09:54Z'
updated: '2023-10-20T18:11:45Z'
url: /blog/@justyy/high-cpu-load-due-to-php-fpm-process
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZ95jSa9dfW2VonviXJXrLwbbMduexY6efWUyoHDW9ecS/image.png
children: 4
votes: 147
payout: 29.891
---

I have seen the CPU [spiked](https://helloacm.com/vps-tool-api-server-upgraded-to-four-cores/) today for a few hours (I was at work so could not do anything about it).

## Traffic

![image.png](https://cdn.steemitimages.com/DQmZ95jSa9dfW2VonviXJXrLwbbMduexY6efWUyoHDW9ecS/image.png)

![image.png](https://cdn.steemitimages.com/DQmc1bJ9kunEbqUfmoR1j3EZAxUdPo54519XFKebzziuGQw/image.png)

## Cache

![image.png](https://cdn.steemitimages.com/DQmamNwZnfiUR2gFMVATgFcnnHxgA6G7QRM4RWWAUcyqJSy/image.png)


![image.png](https://cdn.steemitimages.com/DQmY4sTL1ewvSXHcmLp4SaBqAfBbw8ZHCL7GPkkpTqo3XfP/image.png)

![image.png](https://cdn.steemitimages.com/DQmNpGP7k7ZQ6xiYRTRa1bgfViTRE6B7dsGc52MQdED4v6i/image.png)


![image.png](https://cdn.steemitimages.com/DQme2rS4bbDovUZyGVkzygTxidAqeecZfVyQi8czYabvCQy/image.png)


## CPU
Getting alarms of High CPU load since lunch time today.
![image.png](https://cdn.steemitimages.com/DQmQWKfR9QEy6x8NgRFEcspWruV3Jv79N82KgkCkqPptB1R/image.png)

![36c5aba7196b235138a0fff6bf78457.png](https://cdn.steemitimages.com/DQmeFb4ETSPtwQssLzLxMHucA9icJK66mfoob4zL2xP8GYN/36c5aba7196b235138a0fff6bf78457.png)


## Solutions
- Change [rate limiting](https://helloacm.com/protect-the-blockchain-or-the-dapp-from-ddos-by-rate-limiting/) rules
- Manage Challenge some [IPs](https://helloacm.com/what-is-my-ip/)
- Tune the values in PHP e.g. max_children

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
