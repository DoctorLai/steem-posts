---
type: post
author: justyy
permlink: hivemind-node-added-and-configured
title: Hivemind Node Added and Configured
category: hive-102132
tags: [hive-102132, witness-category, witness, hivemind, justyy, steem, steemit, steemitdev]
created: '2022-11-30T22:43:06Z'
updated: '2022-11-30T22:58:03Z'
url: /hive-102132/@justyy/hivemind-node-added-and-configured
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQ1ZNUsC3bf5SM1WPKwiApH25h2xtj2fTbmG4vRp1sVgF/image.png
children: 3
votes: 150
payout: 61.479
---

Thanks to @rexthetech 's help at [here](https://steemit.com/hive-102132/@rexthetech/rm27b8)

My hivemind node has quickly been sync-ed and you can see below - the left is hivemind node, and the right is the RPC node (two different servers)

![image.png](https://cdn.steemitimages.com/DQmQ1ZNUsC3bf5SM1WPKwiApH25h2xtj2fTbmG4vRp1sVgF/image.png)

I have changed the [config.json](https://gist.github.com/ety001/c518743253042a4a216d43a5d8b699db) in docker-compose, so that it points to the hivemind node.

And here are some logs from Jussi:

![image.png](https://cdn.steemitimages.com/DQmVFfPwZm5hjDx4mCu7rNuYG7fNowgtPfNiPtvJEgZH7X4/image.png)

`docker-compose down && docker-compose up -d` to restart the container
![image.png](https://cdn.steemitimages.com/DQmX8kqxxN4GgrrpNUs35uVr9agkXyizADeeEpAK5SaUMq3/image.png)

Prove it works!
> $ curl --data '{"jsonrpc":"2.0","id":0,"method":"hive.db_head_state","params":{}}' https://api.justyy.com
{"jsonrpc":"2.0","result":{"db_head_block":69899830,"db_head_time":"2022-11-30 22:38:06","db_head_age":9},"id":0}

The [Node](https://steemyy.com/witness-nodes.php) Specs:


![image.png](https://cdn.steemitimages.com/DQmd4DQDJqZiRf8pEafsiEB89renKdxf12kPquA3vTMoncq/image.png)


<hr/>

## [Steem](https://steemyy.com) to the Moon!


https://justyy.com/png/whale.png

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

Follow me at [https://steemyy.com](https://steemyy.com)
And, don't forget, you can swap your STEEM to USDT (TRC-20) via [Super Easy/Handy Service to Convert your STEEM or SBD to USDT (TRC-20)](https://steemyy.com/steem2usdt.php)


Here is a [more detail screenshot](https://steemyy.com/images/steemit-hivemind.jpg) - the hivemind has a few blocks behind - but I guess this is normal.

![](https://steemyy.com/images/steemit-hivemind.jpg)
