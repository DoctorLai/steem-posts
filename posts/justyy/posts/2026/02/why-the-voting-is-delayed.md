---
type: post
author: justyy
permlink: why-the-voting-is-delayed
title: Why the voting is delayed?
category: steem
tags: [steem, steemit, posts, voting, algorithm, design, dev, steemitdev]
created: '2026-02-25T08:38:33Z'
updated: '2026-02-25T08:38:33Z'
url: /steem/@justyy/why-the-voting-is-delayed
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfH2PhGs9prpuiJxhzKKLounDC7rtrA51cmCmiKFkMFrT/ead82f6cb8bf518ad45ba175998e4e8b.png
children: 0
votes: 129
payout: 19.634
---

![ead82f6cb8bf518ad45ba175998e4e8b.png](https://cdn.steemitimages.com/DQmfH2PhGs9prpuiJxhzKKLounDC7rtrA51cmCmiKFkMFrT/ead82f6cb8bf518ad45ba175998e4e8b.png)


> Yes, the algorithm to vote isn't designed well - it loops every delegator to see if they have posts instead of monitoring the blockchain for posts and record the posts if they are delegators... It is too much to change...

Yes, the voting algorithm on the Steem blockchain isn’t designed very efficiently. Instead of passively listening for new posts and checking whether the author is a delegator, it actively loops through every delegator to see if they’ve published something. 

That polling-style approach is wasteful and doesn’t scale well as the number of delegators grows. A more sensible design would monitor the blockchain stream for new posts and record only those authored by delegators, reducing unnecessary iteration and improving performance.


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
