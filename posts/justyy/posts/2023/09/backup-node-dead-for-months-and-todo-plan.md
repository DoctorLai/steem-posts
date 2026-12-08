---
type: post
author: justyy
permlink: backup-node-dead-for-months-and-todo-plan
title: Backup Node Dead for Months and TODO Plan
category: witness-category
tags: [witness-category, witness, steem, blog, steemit, steemitblog, steemdev, programming]
created: '2023-09-12T12:04:24Z'
updated: '2023-09-12T12:04:24Z'
url: /witness-category/@justyy/backup-node-dead-for-months-and-todo-plan
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfPyAdit82gqmUFVcdfAR7K5rzX2vPEgCFRK4wjrNcMZW/a0cb525a6b74afb6b9067e3f0a91290.png
children: 6
votes: 112
payout: 24.703
---

As a Top Witness, I have multiple backup nodes and one of them has been dead for months. I didn't notice until today.

![a0cb525a6b74afb6b9067e3f0a91290.png](https://cdn.steemitimages.com/DQmfPyAdit82gqmUFVcdfAR7K5rzX2vPEgCFRK4wjrNcMZW/a0cb525a6b74afb6b9067e3f0a91290.png)

Restarting the docker container doesn't work - and it seems the data is corrupted. Therefore I have started download the backup data:


![79df4b7029f7f1caa913114063a66db.png](https://cdn.steemitimages.com/DQmeD95VAo4QDoSUvNqjrubtbAjjs9j9iHq7VfT9ViLdGo8/79df4b7029f7f1caa913114063a66db.png)


![image.png](https://cdn.steemitimages.com/DQmcg3BaZAYWHMUieX3UuXjvcHsfQkPtyG39w7KqT3XydAy/image.png)

## TODO & Plan
I need to write a script that [monitors the status](https://helloacm.com/how-to-enable-and-monitor-the-slow-logs-for-php-fpm/) of the node. Even it is not the main witness node. My plan is to enable the http plugin and then periodically check the get_block to see if the node is running.

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
