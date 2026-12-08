---
type: post
author: ericandryan
permlink: 419-sieve-of-eratosthenes
title: 带娃刷题第419天 数素数 Sieve of Eratosthenes/埃拉托色尼筛法
category: cn
tags: [cn, blog, math, tutorial, primes, numbers, leetcode, algorithms]
created: '2026-04-04T19:51:57Z'
updated: '2026-04-04T19:51:57Z'
url: /cn/@ericandryan/419-sieve-of-eratosthenes
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQyNCNJiP95bKgF4xVzYJvt66Hkf5FHsxPhinMjvZ3W4K/f7de8bb091d76cbb2e9a76f2e0b2c62f.jpg
children: 0
votes: 80
payout: 13.46
---

[ Sieve of Eratosthenes](https://helloacm.com/teaching-kids-programmaing-generate-prime-numbers-using-sieve-of-eratosthenes-algorithms/)

![f7de8bb091d76cbb2e9a76f2e0b2c62f.jpg](https://cdn.steemitimages.com/DQmQyNCNJiP95bKgF4xVzYJvt66Hkf5FHsxPhinMjvZ3W4K/f7de8bb091d76cbb2e9a76f2e0b2c62f.jpg)

![b25cf08b90ec597f9808693a3edbf41d.jpg](https://cdn.steemitimages.com/DQmf1jv1QekftQdUkoiutatoLS7Z38mnQ411Pfwb2yygd3y/b25cf08b90ec597f9808693a3edbf41d.jpg)

![64dd5736936027da41a1ff087335e42b.jpg](https://cdn.steemitimages.com/DQmRfEy8t5LGhsE54ANZFcVBdfHuJBamL2mTUA9uSSY6TzH/64dd5736936027da41a1ff087335e42b.jpg)

![30cf8a326c77c50c59bc0ba075dee684.jpg](https://cdn.steemitimages.com/DQmZqfPydLhexLViEK7Y8ASFvRSReGjAW9ssVUopkiVH34Y/30cf8a326c77c50c59bc0ba075dee684.jpg)

![0f8ca1df474aa593845f7ae80450313a.jpg](https://cdn.steemitimages.com/DQmdnEecPiTngFYE69HmDQ74czmNuryyNe6dG9CjzWCf6BB/0f8ca1df474aa593845f7ae80450313a.jpg)

![275da7384c3efa66c0b026aaeafcf481.jpg](https://cdn.steemitimages.com/DQmZN6BxHeBxZ9AHCCPUqkqbPTgzYjvyFh1cvvNnDJPe5xt/275da7384c3efa66c0b026aaeafcf481.jpg)

![6438c5cec85071e1a994b0ddd91f8d32.jpg](https://cdn.steemitimages.com/DQmWYxA8V1UgNNo7NghvMQYuUVJQE9qAbAYTwWyEPtoGsDe/6438c5cec85071e1a994b0ddd91f8d32.jpg)

![cdc158c00845ffb3a40636e5820227c2.jpg](https://cdn.steemitimages.com/DQmXPb6pQ5xyjZr2xJFsCoktUEVJ63mfTogXjw5mesAy1sR/cdc158c00845ffb3a40636e5820227c2.jpg)


![de907c2d4c252f3dd6ef9528c09b1c24.jpg](https://cdn.steemitimages.com/DQmXcstJLYGWvy9LfbxCP5BLzfr2P2R8rpeh8QJAPbifiuL/de907c2d4c252f3dd6ef9528c09b1c24.jpg)


![image.png](https://cdn.steemitimages.com/DQmNb1uRs2ibibgNUYTUHQfg8TcbLghjtBrq2WerrQBj883/image.png)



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
