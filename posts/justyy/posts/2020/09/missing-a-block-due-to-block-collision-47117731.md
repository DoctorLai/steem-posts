---
type: post
author: justyy
permlink: missing-a-block-due-to-block-collision-47117731
title: 'Missing a Block due to Block Collision #47117731'
category: witness-category
tags: [witness-category, witness, wherein, wherein-daka, whalepower, steem, tech, blog]
created: '2020-09-23T11:50:57Z'
updated: '2020-09-23T11:50:57Z'
url: /witness-category/@justyy/missing-a-block-due-to-block-collision-47117731
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSy3BwG3cvFXEnsbf7q1DtNJkqtRJQGnSyi3yJgeewNtX/image.png
children: 3
votes: 157
payout: 13.782
---

I've [got email notification as soon as I missed a block](https://helloacm.com/how-to-set-up-your-on-call-duty-when-your-steem-witness-is-missing-a-block/):


![image.png](https://cdn.steemitimages.com/DQmSy3BwG3cvFXEnsbf7q1DtNJkqtRJQGnSyi3yJgeewNtX/image.png)

Then, I quickly check the logs, and notice there is a warning message:

> 2428173ms database.cpp:788              _maybe_warn_multiple ] Encountered block num collision at block 47117731 due to a fork, witnesses are: ['justyy', 'maiyude']
2428199ms database.cpp:814              _push_block          ] Switching to fork: 02cef5a4afc902b4e0618f0587f2edd91328c3b1
2428262ms database.cpp:824              _push_block          ] pushing blocks from fork 47117731 02cef5a381732476e20c839856481ae2f3a10029
2428273ms database.cpp:824              _push_block          ] pushing blocks from fork 47117732 02cef5a4afc902b4e0618f0587f2edd91328c3b1

Since I missed the block, I guess the winner is @maiyude 

![image.png](https://cdn.steemitimages.com/DQmZGhQiHuCHTzCWjTMiHuai4a7mTYB2UmdQrvhkh8kK3Xf/image.png)

This is usually caused by network latency or the inaccurate time - your turn (maximum 3 seconds window) to produce a block has passed and then your next witness gets the turn - even you have finally produced a block but it is too late.

It is recommended to install the ntp daemon to keep your clock sync-ed.

---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
