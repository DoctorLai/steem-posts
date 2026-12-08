---
type: post
author: justyy
permlink: major-incident-due-to-ddos-attacks-steemyy-com-offline-for-around-20-30-minutes
title: 'Major Incident due to DDoS attacks:  steemyy.com offline for around 20-30 minutes'
category: witness-category
tags: [witness-category, vps, whalepower, steem, wherein, wherein-daka, upmefund, palnet]
created: '2020-07-28T15:23:15Z'
updated: '2020-07-28T15:23:15Z'
url: /witness-category/@justyy/major-incident-due-to-ddos-attacks-steemyy-com-offline-for-around-20-30-minutes
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRUEXnTt4V7mfUqtuiAjAFZY68yNuJAFP3YmqriQKM2zc/image.png
children: 3
votes: 110
payout: 22.154
---

What is Denial-of-service attack?
> In computing, a denial-of-service attack is a cyber-attack in which the perpetrator seeks to make a machine or network resource unavailable to its intended users by temporarily or indefinitely disrupting services of a host connected to the Internet.


![image.png](https://cdn.steemitimages.com/DQmRUEXnTt4V7mfUqtuiAjAFZY68yNuJAFP3YmqriQKM2zc/image.png)


Today, around July 28, 2020 · 10:56 AM UTC, [https://steemyy.com](https://steemyy.com) can't be reached for around 20 to 30 minutes. As the server sits behind cloudflare, it shows 522 errors.

According to the mail update from [CloudCone](https://helloacm.com/out/cloudcone), it appears to be DDOS attacks:

![image.png](https://cdn.steemitimages.com/DQmXcaZq17GTPrNLfDVu3KvNWWdhnVwnWybAbxgWom3yaA2/image.png)

Luckily, the issue was mitigated quickly and according to [Status Page](https://status.cloudcone.com/incidents/29749), the case is resolved around July 28, 2020 · 12:10 PM UTC.

To avoid the downtime of a service, we can add load balancer in front of it, then route the traffic to the least load server. If a server goes down, we still have the service up and running.

This is a bit trickier for Databases, as at some point, we will have a centralised place to keep the origin data of truth. We can, however, use master-master or master-slave replication to improve the durability.

[CloudCone](https://helloacm.com/out/cloudcone) is a Cloud VPS provider in LA, USA, they offer many budget VPS.

<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
*[Reposted to Computing & Technology](https://helloacm.com/using-the-openssl-command-to-test-the-ssl-certificate/)*

If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
