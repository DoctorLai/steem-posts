---
type: post
author: justyy
permlink: a-sent-transaction-was-shown-as-pending-sent-in-steem2eth
title: A sent transaction was shown as "pending sent" in steem2eth
category: blog
tags: [blog, dev, tech, steem2eth, justyy, steemyy, defi, pending]
created: '2026-03-02T08:57:09Z'
updated: '2026-03-02T08:57:09Z'
url: /blog/@justyy/a-sent-transaction-was-shown-as-pending-sent-in-steem2eth
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPivNUKo94kuLFbkymxCifxt23NXpQE7yDBXJhwyhkZxZ/96a894befe85b420d93bce218cb5a83b.png
children: 2
votes: 152
payout: 18.99
---

I noticed that a swap was displayed as “pending sent” in [steem2eth swap](https://steemyy.com/steem2eth.php) even though it had already been broadcasted successfully. I haven’t fully investigated yet, but it appears there is a bug in the status update logic that runs after the swap is sent. 

If we simply reverse the order—updating the status first and then attempting to send—we introduce a different inconsistency: the transaction could fail while the UI incorrectly shows it as sent, creating even more confusion. The root issue is that sending the transaction and updating its status are currently handled as two separate operations without proper coordination. 

Ideally, these actions should be treated as atomic—either both succeed or neither does. This likely requires wrapping them in a transactional workflow, implementing idempotent state transitions, or introducing a more robust state machine (e.g., pending → broadcasting → confirmed/failed) to ensure consistency even in the presence of network errors or retries.

![96a894befe85b420d93bce218cb5a83b.png](https://cdn.steemitimages.com/DQmPivNUKo94kuLFbkymxCifxt23NXpQE7yDBXJhwyhkZxZ/96a894befe85b420d93bce218cb5a83b.png)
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
