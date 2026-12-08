---
type: post
author: justyy
permlink: should-we-worry-about-steemit-s-transfer
title: Should we worry about SteemIt's Transfer?
category: wherein
tags: [wherein, wherein-daka, witness-category, witness, whalepower, steem, steemit, upmefund]
created: '2020-08-09T19:29:36Z'
updated: '2020-08-09T19:29:36Z'
url: /wherein/@justyy/should-we-worry-about-steemit-s-transfer
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 6
votes: 162
payout: 23.219
---

As a top witness, I still firmly believe steem's future. In short, I don't think there is anything to worry about. I believe it is just used to cover the operation costs.

I have also synced the blocks with the blockchain - but haven't exposed the data in a tool or API yet. Here is some data:

Recent transfers:
> sqlite> select * from transfer where memo = '101088686';
hkdev404|deepcrypto8|19000.0|STEEM|2020-07-20 10:13:24|45266209|101088686
hkdev404|deepcrypto8|3090000.0|STEEM|2020-08-07 11:27:06|45781690|101088686
bitdev100|deepcrypto8|404100.0|STEEM|2020-08-07 14:42:24|45785562|101088686
steemit|deepcrypto8|2500000.0|STEEM|2020-08-07 17:38:54|45789035|101088686

Another one:
> sqlite> select * from transfer where (sender='steemit' or sender='steem' or sender='hkdev404' or sender='dev365') and time > datetime('now', '-5 months');
hkdev404|poloniex|200000.0|STEEM|2020-03-10 01:44:15|41516354|603310653f9520b4
hkdev404|deepcrypto8|2600000.0|STEEM|2020-03-18 16:38:03|41764197|100082753
hkdev404|deepcrypto8|1000000.0|STEEM|2020-03-18 16:47:57|41764395|100082753
hkdev404|deepcrypto8|19000.0|STEEM|2020-07-20 10:13:24|45266209|101088686
hkdev404|deepcrypto8|3090000.0|STEEM|2020-08-07 11:27:06|45781690|101088686
steemit|deepcrypto8|2500000.0|STEEM|2020-08-07 17:38:54|45789035|101088686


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
