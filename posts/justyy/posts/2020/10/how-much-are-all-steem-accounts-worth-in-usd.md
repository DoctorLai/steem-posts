---
type: post
author: justyy
permlink: how-much-are-all-steem-accounts-worth-in-usd
title: How Much Are All Steem Accounts Worth in USD?
category: wherein
tags: [wherein, wherein-daka, witness-category, whalepower, sql, steem, steemit, steemdata]
created: '2020-10-13T15:21:51Z'
updated: '2020-10-13T15:21:51Z'
url: /wherein/@justyy/how-much-are-all-steem-accounts-worth-in-usd
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNuMnKhSX6LvYLoeYiCYXD4QMVBKbXwMpTVakt5dvCnNG/image.png
children: 0
votes: 107
payout: 11.216
---

Since we have all accounts stored in MySQL database at this tool: [https://steemyy.com/ranking.php](https://steemyy.com/ranking.php) we can analyse the data:

Taking the current Price: 1 STEEM = $0.1674, 1 SBD = $0.991257

Then, run a SQL Query:
> select 0.1674\*(sum(steem)+sum(sp))+sum(sbd)\*0.991257 from accounts

which gives the following result:
![image.png](https://cdn.steemitimages.com/DQmNuMnKhSX6LvYLoeYiCYXD4QMVBKbXwMpTVakt5dvCnNG/image.png)

That is, roughly **66,842,539 USD** worth of money for all accounts on steem blockchain. So, next what do you want to know?

RoadMap:
1. are 20% of accounts holding 80% or more wealth?
2. the median value?

@steemcurator01
@steemcurator02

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
