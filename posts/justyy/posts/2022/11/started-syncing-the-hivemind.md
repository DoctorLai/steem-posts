---
type: post
author: justyy
permlink: started-syncing-the-hivemind
title: Started Syncing the Hivemind
category: hive-102132
tags: [hive-102132, witness-category, witness, steemd, hivemind, steemit, steem, steemdev]
created: '2022-11-07T18:31:39Z'
updated: '2022-11-07T18:31:39Z'
url: /hive-102132/@justyy/started-syncing-the-hivemind
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQapMASNgtEcDoczdLpj41XnLweTDmmmmjKLLDZxwYZ8Q/image.png
children: 1
votes: 195
payout: 62.567
---

### What is hivemind?
Repo: https://github.com/steemit/hivemind

In short, the hivemind is a data abstraction layer that builds on top of [steemd](https://github.com/steemit/steem). It is a python tool that sends requests to steemd and processes the data and stores it in Postgres database. 

It is robust and resilient - a sudden crash/reboot won't force a re-start from block 1. On the contrast, steemd (witness node, seed node, RPC node, Account History node etc) crashes or reboots (or even a suprising apt update/upgrade) and then you are screwed with a forced replay most likely e.g. [database](https://helloacm.com/teaching-kids-programming-what-is-a-computer-database-a-quick-introduction/) corruption.

### A new hivemind in progress
Previously, when the official node api.steemit.com was down because hivemind bugs, many other community nodes are also down. That is because in jussi - the plugins related to hivemind are redirected to official node - so one down, all down.

This is not good - and it is a [single point of failure](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/).

So, I've decided to take one more responsibility. I have purchased a new VPS instance/server (one year upfront fee paid), and started the syncing of the hivemind. 

I might put it on existing seed server or two other [steem RPC nodes](https://steemyy.com/witness-nodes.php), but hivemind a separate server seems the way to go - better resilience, more robust and higher availability.

![image.png](https://cdn.steemitimages.com/DQmQapMASNgtEcDoczdLpj41XnLweTDmmmmjKLLDZxwYZ8Q/image.png)

The Hivemind specs:
1. 800GB SSD
2. Quad Cores (2794MHz)
3. 8GB RAM
4. 32 TB (Outbound Traffic)
5. 400Mb/s port speed

The syncing is expected to take a while - which I shall monitor from time to time. When this is done - I'll configure my nodes (jussi) to point those hivemind related plugins to it - to provide a better and robust RPC node.

Replaying video:
https://youtu.be/ZmqBf1RNMU8

Checking if it works:
> curl --data '{"jsonrpc":"2.0","id":0,"method":"hive.db_head_state","params":{}}' http://localhost:8080
{"jsonrpc": "2.0", "result": {"db_head_block": 6295000, "db_head_time": "2016-10-30 20:45:00", "db_head_age": 189980086}, "id": 0}

<hr/>

@steemcurator01
@steemcurator02
@steemcurator03
@steemcurator04
@steemcurator05
@steemcurator06
@steemcurator07
@steemcurator08
@steemcurator09
@steemcurator10
@booming01
@booming02
@booming03
@booming04
@hungry-griffin

https://justyy.com/png/whale.png

Follow me at [https://steemyy.com](https://steemyy.com)
And, don't forget, you can swap your STEEM to USDT (TRC-20) via [Super Easy/Handy Service to Convert your STEEM or SBD to USDT (TRC-20)](https://steemyy.com/steem2usdt.php)

### [Steem](https://steemyy.com) to the Moon!
"1 STEEM = 0.235502889365 USD"
