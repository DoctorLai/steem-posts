---
type: post
author: justyy
permlink: adding-a-third-reader-node-for-the-chatgpt-bot
title: Adding a Third Reader Node for the ChatGPT Bot
category: witness-category
tags: [witness-category, witness, steem, chatgpt, programming, system-design, steemit, steemitdev]
created: '2023-09-26T14:54:06Z'
updated: '2023-09-26T14:54:06Z'
url: /witness-category/@justyy/adding-a-third-reader-node-for-the-chatgpt-bot
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcVNwAfmoE1vgFLNK57hsvCueQzCyBp7kjb7RDjjKA2NZ/image.png
children: 8
votes: 1494
payout: 27.736
---

Previously, I have added a [second reader node](https://helloacm.com/avoid-single-point-of-failures-by-introducing-multiple-master-backup-reader-node-on-steem-bot-applications/) that is responsible for monitoring the transactions on the steem chain - now I have added a third one - which greatly improves the overall reliability and reduces the likelihood of single point of failure.

So, here is the snapshot of logs when I have invoked a "!bing" bot.

On Server A:

![image.png](https://cdn.steemitimages.com/DQmcVNwAfmoE1vgFLNK57hsvCueQzCyBp7kjb7RDjjKA2NZ/image.png)

On Server B:

![image.png](https://cdn.steemitimages.com/DQmVmTTkTzwunnjv6oVGkqhukEkXqDpddD3ukKZaQYh5KDs/image.png)

On Server C:

![image.png](https://cdn.steemitimages.com/DQmaLvB3R3fcZDnx5ranrKjhn49eXjhNUXDMpdN3PJn5vhV/image.png)

So, only 1 transaction is inserted into Database, even if two machines are down, the transactions can still be captured.

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
