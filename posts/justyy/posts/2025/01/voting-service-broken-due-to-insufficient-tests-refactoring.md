---
type: post
author: justyy
permlink: voting-service-broken-due-to-insufficient-tests-refactoring
title: Voting Service Broken due to Insufficient Tests (Refactoring)
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemitdev, steemtools, voting, steemit]
created: '2025-01-28T09:49:21Z'
updated: '2025-01-28T09:49:21Z'
url: /hive-102132/@justyy/voting-service-broken-due-to-insufficient-tests-refactoring
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVo4UHevEeUy7ezT71DP1LbJbM5JM8NYozbY3rkTo2kMi/image.png
children: 0
votes: 201
payout: 31.7
---

I've [refactored](https://helloacm.com/chatgpt-refactors-rewrites-the-code-using-promise-all-sending-requests-in-parallel/) a PHP function to query the ticker price of [STEEM](https://helloacm.com/why-i-like-to-blog-on-steemit/). And it is working on one VM, however, it doesn't work on the server which performs the voting. Thus, the script crashed last night after I deployed the changes to all the servers that I've got (about 30).

I identified the problem and fixed it properly. If your posts were missed, please comment below.

![image.png](https://cdn.steemitimages.com/DQmVo4UHevEeUy7ezT71DP1LbJbM5JM8NYozbY3rkTo2kMi/image.png)

Luckily the Voting Power has not overflew yet (about 97% when I discovered this).
![image.png](https://cdn.steemitimages.com/DQmQSLyfrTgPcBRcCGLkGebbPWJ1frqjsd1Gr4vbcJ4NJ49/image.png)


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
