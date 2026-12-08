---
type: post
author: justyy
permlink: fix-crypto-query-api-by-retrying-the-inverse-pair
title: Fix Crypto Query API by Retrying the Inverse Pair
category: witness-category
tags: [witness-category, witness, crypto, api, query, steem, steemitdev, steemdev]
created: '2023-05-09T11:40:57Z'
updated: '2023-05-09T11:40:57Z'
url: /witness-category/@justyy/fix-crypto-query-api-by-retrying-the-inverse-pair
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQUi2MrJHJqPK6RamfWWaWMpzxWDp7FgbouvzjZ7sQLDe/image.png
children: 2
votes: 855
payout: 26.792
---

The [Query API](https://helloacm.com/bash-script-to-query-and-monitor-the-crypto-prices-exchange-rate-to-fiat/) ie.  (https://price.justyy.workers.dev/) returns INF when API returns failure. 

For example,
![image.png](https://cdn.steemitimages.com/DQmQUi2MrJHJqPK6RamfWWaWMpzxWDp7FgbouvzjZ7sQLDe/image.png)

And to my surprise, the inverse pair is usually fine:


![image.png](https://cdn.steemitimages.com/DQmTcSrZvjFF6mQwNetLF9g4ciZgw5MxH15de9fNJy2atd2/image.png)

Therefore, I've added a workaround by retrying with the inverse pair and do the math by 1.0/rate.


![image.png](https://cdn.steemitimages.com/DQmU4SWWpUVg7N78jUGeDizSYD44WDB1kT5DDH1vmmdsNbw/image.png)

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
