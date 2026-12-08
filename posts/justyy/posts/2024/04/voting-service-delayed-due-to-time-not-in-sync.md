---
type: post
author: justyy
permlink: voting-service-delayed-due-to-time-not-in-sync
title: Voting Service Delayed due to Time Not in Sync
category: witness-category
tags: [witness-category, bugfix, linux, ubuntu, steemit, steemitdev, steem, systemd]
created: '2024-04-11T10:55:21Z'
updated: '2024-04-11T10:55:21Z'
url: /witness-category/@justyy/voting-service-delayed-due-to-time-not-in-sync
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 3
votes: 150
payout: 29.479
---

I have fixed a problem of voting service due to the time not in sync:

On the ubuntun server, the system-timesyncd service was dead for some reason, and the time was 50 minutes behind, which results in the voting service being delayed, because the post will be only voted after 5 minute, and also before the day 6.

You can check the status of the systemd time service by:

```bash
systemctl status  systemd-timesyncd.service
```

If not installed, you can install it:

```bash
apt install systemd-timesyncd
```

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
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
