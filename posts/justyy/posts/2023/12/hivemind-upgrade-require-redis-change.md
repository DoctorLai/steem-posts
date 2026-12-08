---
type: post
author: justyy
permlink: hivemind-upgrade-require-redis-change
title: Hivemind Upgrade - Require Redis Change
category: hive-102132
tags: [hive-102132, witness-category, witness, hivemind, steem, steemit, steemitdev, upgrade]
created: '2023-12-04T16:44:33Z'
updated: '2023-12-04T16:44:33Z'
url: /hive-102132/@justyy/hivemind-upgrade-require-redis-change
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmT9CGcyxbramWbkVa7xKhnpWGh7Ham9ZzmtjfxBocBiEk/image.png
children: 4
votes: 1366
payout: 30.757
---

In the morning, @ety001 told me that I can upgrade the hivemind, which I did immediately:

I ran the following command to pull the latest hivemind image:

```bash
docker pull steemit/hivemind:latest
docker-compose down
docker-compose up -d
docker rename hivemind_hive_1 hivemind
```

![image.png](https://cdn.steemitimages.com/DQmT9CGcyxbramWbkVa7xKhnpWGh7Ham9ZzmtjfxBocBiEk/image.png)

However, it broke as the new image requires the redis caching and it is not included in the image.

![928a5ac4090456b7b18780af7c6516a.png](https://cdn.steemitimages.com/DQmfHJzRT9bNm1NTaEThdsCwc11jkFeLbjuvJWjHdcr6Zdh/928a5ac4090456b7b18780af7c6516a.png)

Luckily, @ety001 pushed the commit to [here](https://github.com/steemit/hivemind/blob/redis-conf-update/docker-compose.yml) which you can include the redis easily:

![image.png](https://cdn.steemitimages.com/DQmdaifkQdMq6u5uiLTSbaTbcKX5MSUfpoEUcSBZWtr5jt1/image.png)

Then, very quickly, the hivemind catches up to the [latest blocks](https://helloacm.com/retrieve-the-latest-block-information-from-steem-blockchain/).


![image.png](https://cdn.steemitimages.com/DQmeyvaRXzmWUD8DgXf6fnvZUPmtnb8bD42C7qpLEjsugq6/image.png)


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
