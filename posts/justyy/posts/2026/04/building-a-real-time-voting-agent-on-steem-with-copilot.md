---
type: post
author: justyy
permlink: building-a-real-time-voting-agent-on-steem-with-copilot
title: Building a Real-Time Voting Agent on Steem with Copilot
category: steem
tags: [steem, blog, voting, delegators, dev, steemitdev, steemit, steemtools]
created: '2026-04-02T08:32:54Z'
updated: '2026-04-02T09:24:00Z'
url: /steem/@justyy/building-a-real-time-voting-agent-on-steem-with-copilot
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmYG78oenP4uecnYzWHjK4aHgpTVCEgwWj3572gSJTMG2f/9b1590668f3369828904d095ed12d32a.png
children: 2
votes: 160
payout: 15.516
---

I’ve recently vibe-coded a new voting agent using the VS Code Copilot agent, and so far it appears to be working well — no posts have been missed yet.

The core idea is to monitor the [Steem blockchain](https://helloacm.com/building-a-reliable-witness-vote-checker-for-the-steem-blockchain-with-retry-exponential-backoff/) for newly published posts and automatically vote for authors who are delegators. This approach is more reliable than looping through [the delegator](https://steemyy.com/delegators/?id=justyy) list and checking each account’s recent posts, which is slower and increases the risk of missing posts if they are not detected in time.

![9b1590668f3369828904d095ed12d32a.png](https://cdn.steemitimages.com/DQmYG78oenP4uecnYzWHjK4aHgpTVCEgwWj3572gSJTMG2f/9b1590668f3369828904d095ed12d32a.png)

![c4b59d8d7f3f03000069a2bd28cfcb96.png](https://cdn.steemitimages.com/DQmbN8DWgBqM1XH5nHf1wq6MHDxQ28Ub1vwrfMrLTHS8EQ8/c4b59d8d7f3f03000069a2bd28cfcb96.png)

![5da1b167a28be9b1fc4158767a88ed06.png](https://cdn.steemitimages.com/DQmVMNm4vSH5KQRJm4pdWxNJvSQWDcLbuSVKMSEXcGSoQM4/5da1b167a28be9b1fc4158767a88ed06.png)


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
