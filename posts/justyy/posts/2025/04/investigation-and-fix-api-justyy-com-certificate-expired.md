---
type: post
author: justyy
permlink: investigation-and-fix-api-justyy-com-certificate-expired
title: 'Investigation and Fix: api.justyy.com certificate expired'
category: witness-category
tags: [witness-category, witness, steem, steemit, api, steemyy, devops, ssl]
created: '2025-04-27T10:10:00Z'
updated: '2025-04-27T10:10:00Z'
url: /witness-category/@justyy/investigation-and-fix-api-justyy-com-certificate-expired
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNMi6FqKLgbCGpDMKJNxCj8hGhcDmuBcY1rp6YXacU7pf/image.png
children: 0
votes: 151
payout: 21.451
---

The RPC node: api.justyy.com  has failed due to expiring SSL this morning, and I've got notifications:


![image.png](https://cdn.steemitimages.com/DQmNMi6FqKLgbCGpDMKJNxCj8hGhcDmuBcY1rp6YXacU7pf/image.png)

![image.png](https://cdn.steemitimages.com/DQmWXK2VAQx4o3kQkJPk6KVgLdkx3touQSpjUSvcKrgAYX8/image.png)

I log on to the server and it seems the steemd is fine:

![image.png](https://cdn.steemitimages.com/DQmXmXayRMTyNdEL7yrswH6hxWuDqHTc9gYf9x5WLtBNAoR/image.png)

## Fix
I've just done `sudo service nginx restart` to restart the nginx server and it seems fine now.


![image.png](https://cdn.steemitimages.com/DQmS6VJnV4wm5wPervN36rCCMxgLqMJcLB4Dkcyjy1cGXE9/image.png)

Thanks for @hightouch to report this issue!

![image.png](https://cdn.steemitimages.com/DQmNtcYRf8a6yJEyahKV7PTxCeba76JALhFWihSqD6hGkZF/image.png)

## Auto Renewal
The SSL should auto renew itself. But not sure why this time I have to restarted the nginx manually. It worked before without manual intervention.


![image.png](https://cdn.steemitimages.com/DQmXddE17wWHJtYzECRcNPyFrYK6i5Lqfjykrv1F2AkvM22/image.png)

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
