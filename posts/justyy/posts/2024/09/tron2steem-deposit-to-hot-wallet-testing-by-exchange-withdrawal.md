---
type: post
author: justyy
permlink: tron2steem-deposit-to-hot-wallet-testing-by-exchange-withdrawal
title: 'Tron2Steem: Deposit to Hot Wallet Testing by Exchange Withdrawal'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemyy, tron2steem, web3]
created: '2024-09-11T09:06:42Z'
updated: '2024-09-14T08:45:54Z'
url: /hive-102132/@justyy/tron2steem-deposit-to-hot-wallet-testing-by-exchange-withdrawal
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbSaNwwB4CMpkHAsqSsdYhu3ifJMfJuDUumSR9Tx4UPVK/image.png
children: 2
votes: 114
payout: 62.474
---

A few days ago, I was talking about how I did manual testing on [tron2steem](https://steemyy.com/tron2steem.php). See [Testing TRON-to-STEEM requires 1 TRX](https://steemit.com/hive-102132/@justyy/testing-tron-to-steem-requires-1-trx)

Sending TRC-20 smart contract tokens ([USDT](https://helloacm.com/earning-passive-income-by-staking-coins-usdt-etc-on-wirex-x-accounts/), USDD) requires both buring bandwidth and energy, and compared to sending TRX, it burns more. Also, it requires 1 TRX to set the memo.

Yesterday, I was withdrawing some [USDT](https://helloacm.com/tron-blockchain-how-to-send-the-usdt-trc-20-transacton-using-python-tronpy/) from the [HTX](https://justyy.com/out/htx) to the hot wallet of [steem2usdt](https://justyy.com/out/steem2usdt.php) and I don't see any opton to set a note/memo when transfering the funds out.

![image.png](https://cdn.steemitimages.com/DQmbSaNwwB4CMpkHAsqSsdYhu3ifJMfJuDUumSR9Tx4UPVK/image.png)

And the [tron2steem](https://steemyy.com/tron2steem.js) picks up the transaction and makes it "forfeited". Lucky that my code's logic is correct, otherwise, sending the funds back (refund) would be the least thing that I want to see in this case.

I've added a protection, if it is from the exchanges, then it will not refund in any case.


![image.png](https://cdn.steemitimages.com/DQmTqGDpgw1kNLKFPEAbHFBarWjwk92SwZEEb9ESNjyQdPJ/image.png)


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
