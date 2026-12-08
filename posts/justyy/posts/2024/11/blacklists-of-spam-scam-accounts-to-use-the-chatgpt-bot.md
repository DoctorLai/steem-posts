---
type: post
author: justyy
permlink: blacklists-of-spam-scam-accounts-to-use-the-chatgpt-bot
title: Blacklists of Spam/Scam Accounts to Use the ChatGPT Bot
category: hive-102132
tags: [hive-102132, witness-category, steem, chatgpt, steemit, steemitdev, witness, fightspam]
created: '2024-11-18T13:18:39Z'
updated: '2024-11-18T13:18:39Z'
url: /hive-102132/@justyy/blacklists-of-spam-scam-accounts-to-use-the-chatgpt-bot
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQqmb6zLdnfHcwCVoFP5Vx5pQK958voBfcJnFVgE2qd9Y/image.png
children: 14
votes: 184
payout: 36.857
---

In [yesterday's posts](https://steemit.com/hive-102132/@justyy/forbidden-low-reputation-accounts-to-use-chatgpt-on-steem), I 've mentioned that when an account has a low reputation, he/she will not be able to use the [ChatGPT](https://steemyy.com/bots.php) bot.

![image.png](https://cdn.steemitimages.com/DQmQqmb6zLdnfHcwCVoFP5Vx5pQK958voBfcJnFVgE2qd9Y/image.png)

If an account is newly created, it will have a neutral reputation, which is 25. Thus, I am also adding a black list to prevent such accounts accessing the bot.

```js
    if (blacklist.includes(steemid)) {
      prepare_comment(row, row.steemid, row.permlink, "Sorry, your account is forbidden to use this service! (reply if you have questions about this)", "ask");
      return;
    }
```

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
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
