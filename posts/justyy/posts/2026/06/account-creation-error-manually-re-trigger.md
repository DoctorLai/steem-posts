---
type: post
author: justyy
permlink: account-creation-error-manually-re-trigger
title: Account Creation Error - Manually Re-trigger
category: blog
tags: [blog, steemyy, steem, steemit, account, creation, steemitdev, devops]
created: '2026-06-11T08:30:42Z'
updated: '2026-06-11T08:30:42Z'
url: /blog/@justyy/account-creation-error-manually-re-trigger
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNi689GvuG6TixgafN4MQ3GxodpK7Gjj51fFtCxcjzZwx/image.png
children: 2
votes: 159
payout: 14.044
---

Got an email from @reyfc

![image.png](https://cdn.steemitimages.com/DQmNi689GvuG6TixgafN4MQ3GxodpK7Gjj51fFtCxcjzZwx/image.png)


Checked the logs and in fact, it throw some errors when creating the account. Thus, I've re-triggered the [account creation](https://steemyy.com/reg.php).

![image.png](https://cdn.steemitimages.com/DQmSAB6khsmyVC7SRJjYhLcHZFyZSqvLKpGur3HnRA34P6W/image.png)

It did happen rarely despite that I have some retry logics. Will look into this further.


```
TypeError: Cannot read properties of undefined (reading 'replace')
    at sendEmail (/var/www/steem/bots/functions.js:79:21)
    at Object.error (/var/www/steem/bots/account-reg/reg.js:210:5)
    at /var/www/steem/bots/db.js:31:36                                                       at Handshake.onConnect (/var/www/steem/node_modules/mysql/lib/Pool.js:58:9)
    at Handshake.<anonymous> (/var/www/steem/node_modules/mysql/lib/Connection.js:526:10)    at Handshake._callback (/var/www/steem/node_modules/mysql/lib/Connection.js:488:16)      at Sequence.end (/var/www/steem/node_modules/mysql/lib/protocol/sequences/Sequence.js:83:24)
    at Protocol.handleNetworkError (/var/www/steem/node_modules/mysql/lib/protocol/Protocol.js:369:14)
    at Connection._handleNetworkError (/var/www/steem/node_modules/mysql/lib/Connection.js:418:18)
    at Socket.emit (node:events:518:28)
    at emitErrorNT (node:internal/streams/destroy:170:8)
    at emitErrorCloseNT (node:internal/streams/destroy:129:3)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21)
TypeError: Cannot read properties of undefined (reading 'replace')
    at sendEmail (/var/www/steem/bots/functions.js:79:21)
    at Object.error (/var/www/steem/bots/account-reg/reg.js:210:5)
    at /var/www/steem/bots/db.js:31:36
    at Handshake.onConnect (/var/www/steem/node_modules/mysql/lib/Pool.js:58:9)
    at Handshake.<anonymous> (/var/www/steem/node_modules/mysql/lib/Connection.js:526:10)
    at Handshake._callback (/var/www/steem/node_modules/mysql/lib/Connection.js:488:16)
    at Sequence.end (/var/www/steem/node_modules/mysql/lib/protocol/sequences/Sequence.js:83:24)
    at Protocol.handleNetworkError (/var/www/steem/node_modules/mysql/lib/protocol/Protocol.js:369:14)
    at Connection._handleNetworkError (/var/www/steem/node_modules/mysql/lib/Connection.js:418:18)
    at Socket.emit (node:events:518:28)
    at emitErrorNT (node:internal/streams/destroy:170:8)
    at emitErrorCloseNT (node:internal/streams/destroy:129:3)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21)
```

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
