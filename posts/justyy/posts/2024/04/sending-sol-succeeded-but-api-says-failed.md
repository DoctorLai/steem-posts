---
type: post
author: justyy
permlink: sending-sol-succeeded-but-api-says-failed
title: Sending SOL succeeded but API says failed
category: crypto
tags: [crypto, steem2sol, solana, blockchain, api, defi]
created: '2024-04-19T07:36:09Z'
updated: '2024-04-19T07:36:09Z'
url: /crypto/@justyy/sending-sol-succeeded-but-api-says-failed
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPvW6hfYYBELSL4yWnkfoBKhPJBKBrieLjEXJyLQGqWE9/image.png
children: 1
votes: 118
payout: 35.074
---

Last month before I went on holiday, I found out there was kinda a [problem](https://steemit.com/sol/@justyy/steem2sol-a-failed-transaction-investigation-transactionexpiredblockheightexceedederror) with the SOL API: basically, the transaction succeeded but the API told me failure. This is bad, as it triggered the logics of sending the STEEM back at at time.

Today, I can verify this - as I observed in the logs that the transaction showing failure but indeed the SOL is sent from [steem2sol swap](https://steemyy.com/steem2sol.php).


![image.png](https://cdn.steemitimages.com/DQmPvW6hfYYBELSL4yWnkfoBKhPJBKBrieLjEXJyLQGqWE9/image.png)

[This Transaction](https://solscan.io/tx/4uTdA1TX74kR7Rqaf3QPq6caGvca3nSr4UKMHVZpc2gwKbg6ANwXoLrLhdSPqqy8CCVpCstvSxne44hFmbu5asCL) 

But the API says:

![image.png](https://cdn.steemitimages.com/DQmbQVyj9xsHHeatdm1xzdNitpwrQRg9pbP3VbhTGtadETr/image.png)

So, there is nothing to do - if it says it failed, I need to manually verify this on [solana](https://helloacm.com/introduce-to-solana-blockchain/).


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
