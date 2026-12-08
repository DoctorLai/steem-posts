---
type: post
author: justyy
permlink: extending-ping-timeout-to-30-seconds-for-node-status-page
title: Extending Ping Timeout to 30 seconds for Node Status Page
category: witness-category
tags: [witness-category, wherein, wherein-daka, whalepower, steem, steemdev, blog, tech]
created: '2020-10-17T11:26:24Z'
updated: '2020-10-17T11:26:24Z'
url: /witness-category/@justyy/extending-ping-timeout-to-30-seconds-for-node-status-page
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNPwi2sojXvuvaMF9yjHqFyi3owg5WRze395Koqz7wSgC/image.png
children: 1
votes: 147
payout: 13.163
---

Previously, the ping library (source code: https://steemyy.com/js/ping.js) is set to 5 second time out. 

Thus, with such small timeouts, the tool will abandon the connection and show Timeout even the node was responsive but with a large latency. 

I have now changed it to 30 seconds, so that it will work even the nodes are returning responses after 5 seconds.

![image.png](https://cdn.steemitimages.com/DQmNPwi2sojXvuvaMF9yjHqFyi3owg5WRze395Koqz7wSgC/image.png)

One thing to notice that the Load balancer node https://steem.justyy.workers.dev in general have a larger latency as there involves a middle hop to re-route the traffice - but it greatly improves the availability.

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
