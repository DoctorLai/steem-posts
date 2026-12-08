---
type: post
author: justyy
permlink: bot-applications-migrated-to-the-new-server-racknerd
title: Bot Applications Migrated to the New Server (Racknerd)
category: steem
tags: [steem, steemit, blog, dev, devops, server, vps, tech]
created: '2025-11-18T08:54:30Z'
updated: '2025-11-18T08:54:30Z'
url: /steem/@justyy/bot-applications-migrated-to-the-new-server-racknerd
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmTPeqs74byFj9gQnf1V6qgpGpiYCMM98i5tMx4rZjaDoW/image.png
children: 0
votes: 114
payout: 23.196
---

## New Server for Bot Applications
I’ve migrated the Steem bot applications — such as the !ask and !thumbup commands — to a new server hosted by [RackNerd](https://steemyy.com/out/racknerd). I also updated the other five servers so they now point to this new primary server.

These five servers each run a backup Node.js process that monitors the Steem blockchain for comments containing bot commands, then pushes the parsed commands into the MySQL database. Because MySQL enforces primary-key atomicity, transactions won’t be lost even if one or two servers go down, which helps avoid a [single point of failure](https://helloacm.com/avoid-single-point-of-failures-by-introducing-multiple-master-backup-reader-node-on-steem-bot-applications/).


![image.png](https://cdn.steemitimages.com/DQmTPeqs74byFj9gQnf1V6qgpGpiYCMM98i5tMx4rZjaDoW/image.png)


## New Server
The new server has the following [specs](https://steemyy.com/witness-nodes.php)
![image.png](https://cdn.steemitimages.com/DQme2xxRiAABfNkwzDFAcshisELwMtQ7FgdrTqySHSTp5m4/image.png)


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
