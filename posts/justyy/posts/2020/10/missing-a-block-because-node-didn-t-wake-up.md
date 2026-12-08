---
type: post
author: justyy
permlink: missing-a-block-because-node-didn-t-wake-up
title: Missing a Block because Node didn't wake up
category: witness-category
tags: [witness-category, wherein, wherein-daka, whalepower, programming, steem, steemit, witness]
created: '2020-10-20T19:01:12Z'
updated: '2020-10-20T19:01:12Z'
url: /witness-category/@justyy/missing-a-block-because-node-didn-t-wake-up
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeEBQWkNrQfHdC9c95XnX29F29ucyD4eTSyFBkcB8qqar/image.png
children: 3
votes: 134
payout: 16.427
---

I have seen this miss:

![image.png](https://cdn.steemitimages.com/DQmeEBQWkNrQfHdC9c95XnX29F29ucyD4eTSyFBkcB8qqar/image.png)

> Not producing block because node didn't wake up within 750ms of the slot time.

What is happening here is that the network is lagging and cannot produce a block within the given 70ms of slot time.

Looking into the source code:
https://github.com/steemit/steem/blob/32908897ee14a4d62033cec8ca50fba22ac96985/libraries/plugins/witness/witness_plugin.cpp#L360


![image.png](https://cdn.steemitimages.com/DQmRkss48UU7TNRHpGREynBA51xUJMcMGAYbedK17J6ryrR/image.png)

Therefore,  there is nothing we can do here except paying more money to a much more stable hosting environment.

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

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!** and you can also vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
