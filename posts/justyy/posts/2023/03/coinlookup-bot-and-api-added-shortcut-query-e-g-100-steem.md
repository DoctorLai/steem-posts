---
type: post
author: justyy
permlink: coinlookup-bot-and-api-added-shortcut-query-e-g-100-steem
title: Coinlookup Bot and API Added Shortcut Query e.g. 100 STEEM
category: hive-102132
tags: [hive-102132, witness-category, witness, coin, crypto, lookup, tool, blog]
created: '2023-03-06T20:15:18Z'
updated: '2023-03-06T20:15:18Z'
url: /hive-102132/@justyy/coinlookup-bot-and-api-added-shortcut-query-e-g-100-steem
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmYjkBjjf1J3vcEPcVQBWhqNQeRaS2q4E3ie5Jvb3TRg7B/image.png
children: 2
votes: 174
payout: 30.292
---

Previously, I have noticed that many users just typed "1000 STEEM" and they would like to know the value of their assets, possibly in the unit of USD.

They could have queried "100 STEEM USD" or "100 STEEM USDT" but they just don't want to bother typing that much.

Thus, I have added the support for such shortcut query in the [cryptocurrency lookup tools](https://helloacm.com/the-chromebookmark-cryptocurrency-lookup-tool-in-javascript/).

When the query is in the format of `AMOUNT COIN-OR-FIAT` it will be as like querying `AMOUNT COIN-OR-FIAT USD`, which is to append " USD" at the end of the query.

See the examples of invoking the shortcut query in the [Cryptocurrency Bot](https://steemyy.com/bots.php):

```bash
$ curl -s --data "100 STEEM" https://price.justyy.workers.dev/query
{"query":["100 STEEM"],"time":"2023-03-06T20:10:16.225Z","result":["100 steem = 20.88650875 USD"]}
```


![image.png](https://cdn.steemitimages.com/DQmYjkBjjf1J3vcEPcVQBWhqNQeRaS2q4E3ie5Jvb3TRg7B/image.png)


![image.png](https://cdn.steemitimages.com/DQmX6Zt966uKoVHAxwfs3DRtn4n6SkgwwD38zPrjgJfZbpr/image.png)




<hr/>

### [Steem](https://steemyy.com) to the Moon!
You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)
