---
type: post
author: justyy
permlink: prototying-steem2btc-however
title: Prototying steem2btc, however..
category: blog
tags: [blog, programming, btc, swap, prototying]
created: '2024-06-15T08:10:48Z'
updated: '2024-06-15T08:10:48Z'
url: /blog/@justyy/prototying-steem2btc-however
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZ11ECD92bwpqiH2diBgdvn4gURPDr3hP5E79v9Np9xF9/c454c38240c587096807d957d9f0799.png
children: 3
votes: 109
payout: 32.203
---

I spent sometime protying the steem2btc swap, however, I found out it may not be feasible because:

### Higher fees
at the time of testing, the estimated fee is about $20.

```json
{ feerate: 0.00031208, blocks: 10 }
```

![c454c38240c587096807d957d9f0799.png](https://cdn.steemitimages.com/DQmZ11ECD92bwpqiH2diBgdvn4gURPDr3hP5E79v9Np9xF9/c454c38240c587096807d957d9f0799.png)

And the fee also depends on the transaction sizes. That means, if a wallet has a higher number of transactions/UTXOs, then the fees will be higher.

### Complexity in Get Balance
The fundamental model in BTC is [UTXO (Unspent Transactions)](https://helloacm.com/remember-to-specify-the-change-address-parameter-when-sending-funds-from-one-bitcoin-wallet-to-another-address/), so it is not trivial to [get the balance of a BTC wallet](https://helloacm.com/how-to-check-balances-of-a-bitcoin-btc-wallet-address-via-nodejs-or-python/). We have to get the all UXTOs and add them up.

### Complexity in Send Raw Transactions
Because of UTXOs, sending transactions on bitcoin becomes a bit complex.

### Longer confirmation time
6 blocks, usually 1 hour or more.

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
