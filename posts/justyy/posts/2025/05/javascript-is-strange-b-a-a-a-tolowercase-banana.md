---
type: post
author: justyy
permlink: javascript-is-strange-b-a-a-a-tolowercase-banana
title: 'Javascript is strange: (''b''+''a''+ +''a''+''a'').toLowerCase() == ''banana'''
category: blog
tags: [blog, programming, javascript, banana, nodejs]
created: '2025-05-03T08:56:57Z'
updated: '2025-05-03T08:56:57Z'
url: /blog/@justyy/javascript-is-strange-b-a-a-a-tolowercase-banana
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmW5j3QeSBo4QWCSrZLi7RhwBsHSHsX6782zELWjtz5SAj/image.png
children: 1
votes: 223
payout: 21.535
---

##  ('b'+'a'+ +'a'+'a').toLowerCase() == 'banana'
> ('b'+'a'+ +'a'+'a').toLowerCase()
> 'banana'

## Why?
`+ + 'a'` is `+ (+ 'a') ` which becomes NaN

So 
> ('b'+'a'+ +'a'+'a')
is
> 'baNaNa'

And then converted to Lowercase:

> 'banana'


![image.png](https://cdn.steemitimages.com/DQmW5j3QeSBo4QWCSrZLi7RhwBsHSHsX6782zELWjtz5SAj/image.png)

[The Weird Thing about Javascript – Part I](https://helloacm.com/the-weird-thing-about-javascript-part-i/)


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
