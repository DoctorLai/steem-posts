---
type: post
author: justyy
permlink: migration-in-process-slow-hdd-on-nocix
title: 'Migration in Process: Slow HDD on Nocix'
category: hive-102132
tags: [hive-102132, steem, steemit, dev, migration, tech, mysql, devops]
created: '2025-12-07T22:28:06Z'
updated: '2025-12-07T22:28:06Z'
url: /hive-102132/@justyy/migration-in-process-slow-hdd-on-nocix
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRjKVZiYpvzYx21XxcxVPkwPcLFpGyosR6HjuWWEaetiV/996b0f4ba44f739b4e7cbeb72599b9f8.png
children: 1
votes: 105
payout: 19.11
---

Well, it is cheap, what can you expect? I've been migrating api.justyy.com to a dedicated server on [Nocix](https://justyy.com/out/nocix) - but it has been a few days , little progress.

## Slow HDD
The 1.8TB HDD is slow.. 

I've replayed from the snapshot which was dated 2024-11-18 - and it advances about 1 month's data per day.

![996b0f4ba44f739b4e7cbeb72599b9f8.png](https://cdn.steemitimages.com/DQmRjKVZiYpvzYx21XxcxVPkwPcLFpGyosR6HjuWWEaetiV/996b0f4ba44f739b4e7cbeb72599b9f8.png)

![image.png](https://cdn.steemitimages.com/DQmeGzr8BS2Dppn4Fm9p16sdMW2Nywb7q6rNMubAVwEjg4S/image.png)

Roughly size increases about 11G per year (zipped)
![ca310b26f4be74365b5e7ddfa706692d.png](https://cdn.steemitimages.com/DQmPK4kUN1zVpVkLhk6PQdL78Dr9b3cX7Cg6QuEs4eaJ9AW/ca310b26f4be74365b5e7ddfa706692d.png)

## Slow MySQL Import
I started a database import (~21GB of transactional data.sql) using the MySQL source command. The import has been running for more than three days, and I’ve since lost the client connection. The process is still active on the MySQL server.

## Stay tuned!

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

<a href="https://justyy.com/out/bmc"><img src="https://cdn.steemitimages.com/DQmbux3pRFf41cbK2yxTXS2pJMrkLSSwcFuhVTELz4XQ8sw/image.png" /></a>

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
