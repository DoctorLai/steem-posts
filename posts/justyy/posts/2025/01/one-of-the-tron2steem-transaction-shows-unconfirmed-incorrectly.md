---
type: post
author: justyy
permlink: one-of-the-tron2steem-transaction-shows-unconfirmed-incorrectly
title: One of the Tron2STEEM transaction shows unconfirmed incorrectly
category: crypto
tags: [crypto, steem, steemyy, steemitdev, steemtools, tron, trx, steemit]
created: '2025-01-05T11:14:57Z'
updated: '2025-01-05T11:14:57Z'
url: /crypto/@justyy/one-of-the-tron2steem-transaction-shows-unconfirmed-incorrectly
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZBCALC1MdPTrX7HqFBzQKZ7ukKKZ2UCjjwNUkoHd2WB8/7ae2b62a5602834364fd40edf4b7109.png
children: 0
votes: 177
payout: 29.516
---

@ady-was-here (possibly) sent a swap - but the record shows "Awaiting Confirmation" for a few hours.

![7ae2b62a5602834364fd40edf4b7109.png](https://cdn.steemitimages.com/DQmZBCALC1MdPTrX7HqFBzQKZ7ukKKZ2UCjjwNUkoHd2WB8/7ae2b62a5602834364fd40edf4b7109.png)

This is the result from the trongrid API:

> BlockNumber 68463950, {"id":"57304383724b0787186d47b441e17261296d8128c39fdd08e8476bbca104deb4","fee":1282000,"blockNumber":68463950,"blockTimeStamp":1736042958000,"contractResult":[""],"receipt":{"net_fee":282000}} Transaction ID: 57304383724b0787186d47b441e17261296d8128c39fdd08e8476bbca104deb4

> const isSuccess = (transactionInfo.receipt && transactionInfo.receipt.result === 'SUCCESS') || ((transactionInfo.blockNumber !== undefined) && (transactionInfo.receipt.net_usage > 0);

The boolean is evaluated to false because it has a `net_fee` instead of `net_usage`. Thus, changing to the following which triggered the swap.

> const isSuccess = (transactionInfo.receipt && transactionInfo.receipt.result === 'SUCCESS') || ((transactionInfo.blockNumber !== undefined) && (transactionInfo.receipt.net_usage > 0 || (transactionInfo.receipt.net_fee > 0)));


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
