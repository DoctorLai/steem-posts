---
type: post
author: justyy
permlink: fix-account-values-and-api
title: Fix Account Values and API
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, profile, api]
created: '2024-08-07T12:12:39Z'
updated: '2024-08-07T12:12:39Z'
url: /hive-102132/@justyy/fix-account-values-and-api
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQoQnGbJ7wvNSb6rSzDk9wJnC44VL5Ks3Hfqw689C1wVJ/image.png
children: 7
votes: 181
payout: 67.601
---

The [steemit Bot](https://steemyy.com/bots.php) shows incorrect Account Value:
![image.png](https://cdn.steemitimages.com/DQmQoQnGbJ7wvNSb6rSzDk9wJnC44VL5Ks3Hfqw689C1wVJ/image.png)

Also, the official steemit wallet:


![image.png](https://cdn.steemitimages.com/DQmXKMJg66JcRDgHXobqn2eXAUnjD1DSSjkrP3UNsyc49YK/image.png)


The reason is that the `steem.get_ticker()` in Python SDK seems not returning correct values.

Therefore I've used the ticker API to fetch the latest market price, and have fixed the bot.

![image.png](https://cdn.steemitimages.com/DQmSNai4wkE8NsZtk2Z5dsbmdESJS7J9z56bxyAzbxm9NSQ/image.png)

I've also taken this chances to update two fields of the API:


![image.png](https://cdn.steemitimages.com/DQmZ3x8kTFS2rnmJBJunMfLmoBrE6iEFegEgumZsd5h5toY/image.png)


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!
- You can swap the STEEM/SBD to SOL Solana via [steem2sol](https://steemyy.com/steem2sol.php)!
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
