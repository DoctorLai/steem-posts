---
type: post
author: justyy
permlink: tron-sending-funds-to-account-itself
title: TRON sending funds to account itself
category: tron
tags: [tron, blog, steem, steemit, steemitdev, steemdev]
created: '2023-05-24T20:27:09Z'
updated: '2023-05-24T20:27:09Z'
url: /tron/@justyy/tron-sending-funds-to-account-itself
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmYGe3ApXN717ehnsVwQEi5NE3rWNRPagAsRWeBb9DNqAH/image.png
children: 4
votes: 781
payout: 30.774
---

On [Steem Blockchain](https://helloacm.com/london-cryptocurrency-show-steem-is-the-no-1-blockchain-in-the-world/), technically, you can send STEEM or SBD to itself - the API allows it and the transaction can be broadcasted to the chain.

For example: @justyy sends 1 STEEM to @justyy.

On [TRON blockchain](https://helloacm.com/how-to-get-balance-of-trx-or-usdt-usdd-trc-20-smart-contract-tokens-on-tron-blockchain/), however, you are not allowed to do this. And message will be shown:

"Cannot transfer TRX to the same account"

![image.png](https://cdn.steemitimages.com/DQmYGe3ApXN717ehnsVwQEi5NE3rWNRPagAsRWeBb9DNqAH/image.png)

And of course, the operation is not signed on the chain.  Therefore, I have added an extra check to the Test coin bots (Discord/Telegram) for TRON.

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
