---
type: post
author: justyy
permlink: the-tokenfromstream-throws-unexpected-eof-error
title: The token_from_stream throws Unexpected EOF error
category: blog
tags: [blog, steem, steemitdev, programming, devops, steemd, steemtools, chain]
created: '2025-05-28T15:36:18Z'
updated: '2025-05-28T15:36:18Z'
url: /blog/@justyy/the-tokenfromstream-throws-unexpected-eof-error
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcPhrqHh5cUs3iu2bYfHTwLHDgzLy9gURK59EoDaBjQtr/image.png
children: 2
votes: 190
payout: 22.875
---

On quite a few ocassions, my node crashed with "Unexpected EOF" exception, which is from [here](https://github.com/steemit/steem/blob/main/libraries/fc/src/io/json.cpp#L377)

![image.png](https://cdn.steemitimages.com/DQmcPhrqHh5cUs3iu2bYfHTwLHDgzLy9gURK59EoDaBjQtr/image.png)

It seems that the exception is saying: it fails to read from hard disk - then giving up. I've once asked [colocrossing](https://justyy.com/out/colocrossing) to check the hard disk of the dedicated server - however it seemed fine.

### Possibly we can do a retry here?
I'll dig into this..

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
