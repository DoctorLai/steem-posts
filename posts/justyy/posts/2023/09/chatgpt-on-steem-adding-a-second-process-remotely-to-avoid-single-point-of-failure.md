---
type: post
author: justyy
permlink: chatgpt-on-steem-adding-a-second-process-remotely-to-avoid-single-point-of-failure
title: (ChatGPT on Steem) Adding a Second Process Remotely to Avoid Single Point of Failure
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, programming, design]
created: '2023-09-23T14:18:06Z'
updated: '2023-09-23T14:19:45Z'
url: /hive-102132/@justyy/chatgpt-on-steem-adding-a-second-process-remotely-to-avoid-single-point-of-failure
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/09/steem-multiple-nodes-reader.jpg
children: 4
votes: 2704
payout: 28.918
---

For more technical information, you can refer to [this post](https://helloacm.com/avoid-single-point-of-failures-by-introducing-multiple-master-backup-reader-node-on-steem-bot-applications/)

TLDR; I am adding a second process that is running on a separate server that listens to the blockchain for the commands such as !ask so the "Single Point of Failure" risk is mitigated.

![](https://helloacm.com/wp-content/uploads/2023/09/steem-multiple-nodes-reader.jpg)

Because, both readers write to same database, and only one will win, the other will fail with the "Duplicate key exists" error. 

![image.png](https://cdn.steemitimages.com/DQmfFxt3Gv9n2vMxsFhvsz6EQvFtR58wYTLmYDXoLwAh18Z/image.png)

See also:
1. [Integrating ChatGPT Prompt AI to Steem Blockchain](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
2. [System Design of ChatGPT Bot on Steem Blockchain](https://helloacm.com/the-system-design-of-steem-blockchain-bots/)
3. [Avoid Singe Point of Failure: ChatGPT Bot on Steem Blockchain](https://helloacm.com/avoid-single-point-of-failures-by-introducing-multiple-master-backup-reader-node-on-steem-bot-applications/)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
