---
type: post
author: justyy
permlink: load-average-alerts-alarms-notifications-in-the-last-24-48-hours
title: Load Average Alerts/Alarms Notifications in the Last 24-48 Hours
category: hive-102132
tags: [hive-102132, witness-category, witness, steemit, blog, steem, server, devops]
created: '2023-03-28T17:07:42Z'
updated: '2023-03-28T17:07:42Z'
url: /hive-102132/@justyy/load-average-alerts-alarms-notifications-in-the-last-24-48-hours
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbKRQVsqQY6PfMR8raoPzwz1rDGGuJHXhN8r1w1dvwdie/image.png
children: 2
votes: 120
payout: 29.108
---

As you can see, currently the load average is still high, however, the site seems still operational. 

I don't see much traffic real time by `tail -f /var/log/apache2`apart from health-checks from cloudflare and [my custom health check tool](https://helloacm.com/chatgpt-designs-a-health-check-tool-in-node-js-to-run-on-free-vps-instance/), therefore, I suspect it is mainly due to [PHP-FPM](https://helloacm.com/how-to-enable-and-monitor-the-slow-logs-for-php-fpm/) process

![image.png](https://cdn.steemitimages.com/DQmbKRQVsqQY6PfMR8raoPzwz1rDGGuJHXhN8r1w1dvwdie/image.png)

![image.png](https://cdn.steemitimages.com/DQmP2ggG5LAubZigSXAAxiy57DdWUSsvTp363PkSfXcz2Dr/image.png)

![image.png](https://cdn.steemitimages.com/DQmTeYZZ4eQ88x6VUeTouyaHQ1PZRVE4Ytp8iz9xY9ahbEv/image.png)

![image.png](https://cdn.steemitimages.com/DQmPJtyKFUSPjrx6azvDVZptqz82Y7WnevgeggymVLmWrxK/image.png)


![image.png](https://cdn.steemitimages.com/DQmfQvp1hJty4LYVvtoBuV1jZvksaUioS6VjvKG85hKWWGt/image.png)


I will closely monitor this.

<hr/>

### [Steem](https://steemyy.com) to the Moon!
1. You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)
2. Register a free STEEM account at [here](https://steemyy.com/reg.php)


https://justyy.com/png/whale.png
