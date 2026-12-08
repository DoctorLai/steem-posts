---
type: post
author: justyy
permlink: how-many-blocks-steems-are-rewarded-to-witnesses-per-day
title: How Many Blocks/STEEMs are rewarded to Witnesses Per Day?
category: witness-category
tags: [witness-category, witness, wherein, wherein-daka, steem, upmefund, palnet, zzan]
created: '2020-08-10T18:50:18Z'
updated: '2020-08-10T18:53:15Z'
url: /witness-category/@justyy/how-many-blocks-steems-are-rewarded-to-witnesses-per-day
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 5
votes: 129
payout: 20.001
---

A question that many people may ask - which is easy to count from the database:


> select count(1),sum(vests)/1938 from witnessblocks where time >= datetime('now', '-24 hour');

Roughly, 28510 Blocks and 8186.49 STEEMs (around 1637 USD assuming 1 STEEM = 0.2 USD) are rewarded to witnesses per day (last 24 hours).

The TOP 20 gets 27399 blocks and 6806.57 STEEMS, this is roughtly 96%. Backup witnesses gets 1106 blocks and 1376 STEEMs.

> sqlite> select count(1),sum(vests)/1938 from witnessblocks where time >= datetime('now', '-24 hour') and vests<1900;
27399|6806.57955884777
sqlite> select count(1),sum(vests)/1938 from witnessblocks where time >= datetime('now', '-24 hour') and vests>1900;
1106|1376.68173526884

You can visit [Witness Ranking Table](https://steemyy.com/witness-ranking/) to view the rewards for each witnesses in the last 24 hours.

<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
*[Computing & Technology](https://helloacm.com//)*

If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
