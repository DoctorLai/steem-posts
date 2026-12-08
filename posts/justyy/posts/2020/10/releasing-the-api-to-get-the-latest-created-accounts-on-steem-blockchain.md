---
type: post
author: justyy
permlink: releasing-the-api-to-get-the-latest-created-accounts-on-steem-blockchain
title: Releasing the API to Get the Latest Created Accounts on Steem Blockchain
category: witness-category
tags: [witness-category, witness, wherein, wherein-daka, whalepower, steemdev, steem, blog]
created: '2020-10-02T10:15:24Z'
updated: '2023-08-30T16:53:45Z'
url: /witness-category/@justyy/releasing-the-api-to-get-the-latest-created-accounts-on-steem-blockchain
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmU6CVDZAFjTccHJdf7S1aeJMFjoCRC12VKVbK1m4vWa4a/image.png
children: 8
votes: 148
payout: 39.397
---

As promised, now you can use the following API to get a list of the latest created accounts on steem blockchain in the last 30 days.

```
https://steemdata.justyy.workers.dev/?cached&data=newaccounts
```


![image.png](https://cdn.steemitimages.com/DQmU6CVDZAFjTccHJdf7S1aeJMFjoCRC12VKVbK1m4vWa4a/image.png)

**The data is updated every 5 minute or so, so there is no need to send frequent requests.**

How it works is that I have a background daemon to scan the activities of the steem blockchain and save the account registration activies into a SQLite server - which is then queried every 5 minutes.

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
