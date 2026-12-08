---
type: post
author: justyy
permlink: hivemind-updated-here-is-the-steps
title: Hivemind Updated - Here is the steps
category: witness-category
tags: [witness-category, witness, steem, steemit, steemdev, steemitdev, hivemind, blog]
created: '2023-09-19T16:42:45Z'
updated: '2023-09-19T16:42:45Z'
url: /witness-category/@justyy/hivemind-updated-here-is-the-steps
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbVZWsbAynsymWMmfK2WJBZ5pxQDujsrA2YDweLQXSB5C/image.png
children: 4
votes: 1369
payout: 28.4
---

There was a new image update 4 weeks ago, which was fixed by @ety001 's post:  https://steemit.com/steem/@ety001/the-report-about-0830-website-and-api-unstable-or-0830-api


![image.png](https://cdn.steemitimages.com/DQmbVZWsbAynsymWMmfK2WJBZ5pxQDujsrA2YDweLQXSB5C/image.png)


The hivemind has added a cache layer - so I have updated the hivemind, and here are the steps:

```bash
docker pull steemit/hivemind:latest
docker-compose down
docker-compose up -d
docker rename hivemind_hive_1 hivemind
```

![image.png](https://cdn.steemitimages.com/DQmUXpf9CMSoAxp8C8ZfgdVAT8jqe2aBsGU2nfv62kxgUT4/image.png)


> $ curl -m 3 -s --data '{"jsonrpc":"2.0","id":0,"method":"hive.db_head_state","params":{}}' https://api.justyy.com

> {"jsonrpc": "2.0", "result": {"db_head_block": 78284269, "db_head_time": "2023-09-19 16:40:30", "db_head_age": 10}, "id": 0}


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
