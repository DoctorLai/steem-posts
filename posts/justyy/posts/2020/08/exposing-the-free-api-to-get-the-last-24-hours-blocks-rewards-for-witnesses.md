---
type: post
author: justyy
permlink: exposing-the-free-api-to-get-the-last-24-hours-blocks-rewards-for-witnesses
title: Exposing the Free API to Get the Last 24 Hours' Blocks/Rewards for Witnesses
category: codeonsteem
tags: [codeonsteem, witness-category, witness, whalepower, wherein, wherein-daka, witness-blocks, steem]
created: '2020-08-03T16:02:00Z'
updated: '2020-08-03T16:02:00Z'
url: /codeonsteem/@justyy/exposing-the-free-api-to-get-the-last-24-hours-blocks-rewards-for-witnesses
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQQSSVfCFG1uYUiH2Bu4xeDjASGrQVwnP3wR81YjrHChC/image.png
children: 10
votes: 116
payout: 23.026
---

[Yesterday](https://steemit.com/witness-category/@justyy/showing-blocks-rewards-produced-in-last-24-hours-for-witnesses-in-witness-ranking-page), two columns have been added to the [Witness Ranking Page](https://steemyy.com/witness-ranking/).

I thought it would be nice to provide the API for these data, here you go:

API:  [https://steemdata.justyy.workers.dev/?data=wblocks](https://steemdata.justyy.workers.dev/?data=wblocks)

![image.png](https://cdn.steemitimages.com/DQmQQSSVfCFG1uYUiH2Bu4xeDjASGrQVwnP3wR81YjrHChC/image.png)

The API data will be updated/cached every 60 minutes. The result will be returned in JSON format of array of witnesses objects - each containing the ID, blocks produced in last 24 hours, and the total VESTS rewarded. It should be fairly simple to convert that to STEEM POWER.

<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
*[Computing & Technology](https://helloacm.com/)*

If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
