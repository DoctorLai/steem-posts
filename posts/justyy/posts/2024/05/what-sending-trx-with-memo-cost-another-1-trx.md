---
type: post
author: justyy
permlink: what-sending-trx-with-memo-cost-another-1-trx
title: What? Sending TRX with MEMO cost another 1 TRX
category: blog
tags: [blog, tron, trx, design, programming, swap, steem, steemyy]
created: '2024-05-26T10:43:42Z'
updated: '2024-05-26T10:43:42Z'
url: /blog/@justyy/what-sending-trx-with-memo-cost-another-1-trx
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQme2Yp2HKLD9K9xpeUxKA47PjJEb4BtiSjBkQU9T4wZfTV/image.png
children: 0
votes: 135
payout: 32.842
---

![image.png](https://cdn.steemitimages.com/DQme2Yp2HKLD9K9xpeUxKA47PjJEb4BtiSjBkQU9T4wZfTV/image.png)

I was looking into prototyping the TRX to STEEM swap tool, and surprised to find out that it costs an additional 1 TRX to send a memo.

### TRX Swap Tool Design 1.
To allow TRX swap to other tokens such as STEEM, here is a simple design like other existing steem swap tools:

1. Monitor TRX wallet
2. Users send TRX to this TRX wallet with a Memo (note, with 1 TRX cost)
3. Then the server parses this transaction, queries the price, converts, and send tokens to the address specified in the note.

Pros: simple
Cons: 1 TRX cost, users need to specify note in the transaction

### TRX Swap Tool Design 2.
Here is an alternative tool.

1. User indicates that he/she wants a swap - in the UI, the target token address.
2. The server generates a new TRX address and asks the user to send TRX to it.
3. The user sends TRX to this address.
4. The server monitors the wallet and once funds received, converts and sends the tokens to the given token address in step 1.

Pros: the users do not need to specify the notes.
Cons: 
- in order for the server to move the funds out of the [new address](https://helloacm.com/nodejs-function-to-check-if-a-tron-wallet-address-is-valid-and-activated/), a cost needs to be paid, thus not suitable for small amount of swaps.
- more complex, harder to implement.

#### Do you have other designs?
Thanks for sharing!

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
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
