---
type: post
author: justyy
permlink: simple-command-to-wipe-out-disks-before-you-return-dedicated-server
title: Simple Command to Wipe Out Disks before You Return Dedicated Server
category: blog
tags: [blog, dev, devops, servers, data, recovery, steemit, steemitdev]
created: '2025-09-24T15:12:15Z'
updated: '2025-09-24T15:12:15Z'
url: /blog/@justyy/simple-command-to-wipe-out-disks-before-you-return-dedicated-server
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmR9ZThgu8hk8LQxb375wyS54c7vWMApcD8J8zybWnQbUj/image.png
children: 2
votes: 113
payout: 21.027
---

One of the dedicated servers expires tomorrow. Since it is dedicated server, it is better to wipe out the disks before you return them. To prevent [data recovery](https://helloacm.com/recovery-models-in-sql-server/) intentionally, you can do this:

```bash
shred -vzn 3 /dev/sda
```

Replace `/dev/sda` with all the hard drivers on the server.

- -v → verbose progress
- -z → add a final pass with zeros
- -n 3 → overwrite 3 times (you can increase for extra paranoia)

Alternatively you can use dd (simpler, one-pass overwrite with zeros)

```bash
dd if=/dev/zero of=/dev/sda bs=1M status=progress
```

![image.png](https://cdn.steemitimages.com/DQmR9ZThgu8hk8LQxb375wyS54c7vWMApcD8J8zybWnQbUj/image.png)

This is the backup node:

![image.png](https://cdn.steemitimages.com/DQmaTGwLWsXsnoawXLGPYSQoYBTUZ4USVzWpDYCjuakHJGL/image.png)

And I am destroying /dev/sda at the same time:


![image.png](https://cdn.steemitimages.com/DQmSfXUyvqDRzHX1ki4P3aVr85S4k5weRJozGss9KP3jhSz/image.png)


Still running:

![image.png](https://cdn.steemitimages.com/DQmP5uaUiiLsL7oPNd2rjA6SBQsiepX9V5yiDhSGvcbHifM/image.png)


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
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

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
