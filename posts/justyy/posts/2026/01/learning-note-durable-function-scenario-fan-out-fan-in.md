---
type: post
author: justyy
permlink: learning-note-durable-function-scenario-fan-out-fan-in
title: 'Learning Note: Durable Function scenario - Fan-out/fan-in'
category: blog
tags: [blog, learning, note, design, azure, azurefunctions, fanout, fanin]
created: '2026-01-21T08:47:48Z'
updated: '2026-01-21T08:47:48Z'
url: /blog/@justyy/learning-note-durable-function-scenario-fan-out-fan-in
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQobxvQnwpmeH4qGxW3Rctn3iGbTKVZGuYUrCdu4eYg94/80aa123811df0f0793a6762531322270.png
children: 0
votes: 196
payout: 22.161
---

## Fan-out/Fan-in Architecture
Fan-out/fan-in refers to the pattern of executing multiple units of work in <a href="https://helloacm.com/why-parallelism-isnt-infinite-amdahl-vs-gustafson-explained-simply/" title="Why Parallelism Isn’t Infinite: Amdahl vs Gustafson Explained Simply">parallel</a> and then synchronizing on their completion. While it’s often discussed in the context of serverless functions, the concept is not limited to them. 

More generally, fan-out/fan-in describes a <a href="https://helloacm.com/implement-a-lock-acquire-and-release-in-c/" title="Implement a Lock Acquire and Release in C++">concurrency</a> pattern that can be applied wherever tasks can be decomposed into independent pieces—such as threads, processes, actors, microservices, or even distributed jobs—executed concurrently and later aggregated into a single result. The key idea is the separation of work into parallel branches (fan-out) and the coordinated collection of their outputs (fan-in), regardless of the underlying execution model or infrastructure.

Blog: [Learning Note: Durable Function scenario - Fan-out/fan-in](https://helloacm.com/system-design-fan-out-fan-in-pattern/)


![80aa123811df0f0793a6762531322270.png](https://cdn.steemitimages.com/DQmQobxvQnwpmeH4qGxW3Rctn3iGbTKVZGuYUrCdu4eYg94/80aa123811df0f0793a6762531322270.png)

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
