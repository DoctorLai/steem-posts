---
type: post
author: justyy
permlink: witness-update-major-internet-outage-in-usa-and-load-balancing-node-works-fine
title: 'Witness Update: Major Internet Outage in USA and Load Balancing Node works Fine'
category: witness-category
tags: [witness-category, wherein, wherein-daka, whalepower, blog, witness, technology, palnet]
created: '2020-08-30T16:03:42Z'
updated: '2020-08-30T16:03:42Z'
url: /witness-category/@justyy/witness-update-major-internet-outage-in-usa-and-load-balancing-node-works-fine
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmS52y5Y8PWYtKjjkPh64pzmRg79CJPvEjH6vCvrQ6GH5F/image.png
children: 0
votes: 48
payout: 10.897
---

According to [Yahoo](https://finance.yahoo.com/news/centurylink-subscribers-report-widespread-internet-124023836.html) and My VPS Provider - there is a major internet outage - I wasn't able to SSH and the RPC node (https://api.steemyy.com) is broken (can't connect)

> Please accept our sincere apologies. Due to networking issues at one of our carriers your server was temporarily not reachable.

> After noticing the problem, our technical department reacted promptly, and we are currently re-routing our traffic. Moreover, we are in close contact with the carrier in order to sort out the issue finally.

[Steem RPC Node Status Checker](https://steemyy.com/node-status.php)
![image.png](https://cdn.steemitimages.com/DQmS52y5Y8PWYtKjjkPh64pzmRg79CJPvEjH6vCvrQ6GH5F/image.png)


Fortunately, the issue has been mitigated soon and the RPC node is still working fine - it turns out it was the internet backbone not being able to connect.


![image.png](https://cdn.steemitimages.com/DQmQHLyhFXFJer5tuVdxZP6txY4oDqP7Aj7jbMyXj5tcbPu/image.png)

Onething to notice that is my [Load Balancer](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/) Node (https://steem.justyy.workers.dev) is working fine as usual - but returned the Version 0.23.0 and immediately switches to 0.23.1 (because of me being close to my RPC node geographically) - which proves that the Load Balancer Node is pretty reliable and the durability and availability is the highest among all nodes.

[Steem RPC Node Status Checker](https://steemyy.com/node-status.php)
![image.png](https://cdn.steemitimages.com/DQmaRDWuo6ozHjAKPFuXnwdiQSzu1VFH3x9fYmWJTNQgYhd/image.png)


--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Every little helps! I hope this helps!

**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
