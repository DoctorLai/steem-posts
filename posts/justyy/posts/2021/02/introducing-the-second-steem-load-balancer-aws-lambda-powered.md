---
type: post
author: justyy
permlink: introducing-the-second-steem-load-balancer-aws-lambda-powered
title: Introducing the Second STEEM Load Balancer! (AWS Lambda-powered)
category: witness-category
tags: [witness-category, witness, wherein, wherein-daka, whalepower, steem, steemit, steemdev]
created: '2021-02-18T15:15:54Z'
updated: '2023-11-26T13:30:54Z'
url: /witness-category/@justyy/introducing-the-second-steem-load-balancer-aws-lambda-powered
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeD4kKrjvcRV4g24ofBTVhpvkDma2eqpXxApppwJWJoTq/image.png
children: 2
votes: 160
payout: 27.221
---

Due to unforseen reasons - this API node is stopped. For latest available nodes - please visit: https://steemyy.com/witness-nodes.php

![image.png](https://cdn.steemitimages.com/DQmeD4kKrjvcRV4g24ofBTVhpvkDma2eqpXxApppwJWJoTq/image.png)

Previously, you know I have implemented the very FIRST [load balancer](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/) for STEEM RPC Node: 

https://steem.justyy.workers.dev/

This is hosted on CloudFlare Worker Edge Network Nodes.

Today, I have re-implemented (with some improvements) a second Load balancer - but using the [AWS Lambda](https://helloacm.com/what-does-aws-do-with-unhealthy-instance-under-load-balancer/) Technology.

https://x68bp3mesd.execute-api.ap-northeast-1.amazonaws.com/release

As you can see, the Lambda Load Balancer is living in region `ap-northeast-1` region (Tokyo) which I believe it will help the Steem Users/Application in the Asia-Pacific region.

![image.png](https://cdn.steemitimages.com/DQmSV6Kxv5crtjXRUHmKcadvshwFZbbWXKmtxzbcxgRu3wc/image.png)

A test shows the node is working ! [https://steemyy.com/node-status.php](https://steemyy.com/node-status.php)


![image.png](https://cdn.steemitimages.com/DQmaeGDZP6pdagjDkQbVkU8uHSgU4qVk3PQAHR8pRcEuiar/image.png)

Yes, I know, the URL is "ugly" - but you know, it is Lambda!


Also, adding two additional information in the API returns:


![image.png](https://cdn.steemitimages.com/DQmcZf4etRmEzU1JyxkDTHw3hrvyKBkhiW93NaL1Gt5wgfU/image.png)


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

---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)
- [Online File/Video Merger](https://slowapi.com/merge-videos/)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!** and you can also vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
-------------

Due to unforseen reasons - this API node is stopped. For latest available nodes - please visit: https://steemyy.com/witness-nodes.php
