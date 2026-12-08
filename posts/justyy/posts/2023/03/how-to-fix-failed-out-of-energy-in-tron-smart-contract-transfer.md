---
type: post
author: justyy
permlink: how-to-fix-failed-out-of-energy-in-tron-smart-contract-transfer
title: How to Fix FAILED-OUT OF ENERGY in TRON Smart Contract Transfer
category: hive-102132
tags: [hive-102132, witness-cateogry, steem, steemit, steemitdev, steem2usdt, blog, crypto]
created: '2023-03-02T00:01:15Z'
updated: '2023-03-02T00:04:03Z'
url: /hive-102132/@justyy/how-to-fix-failed-out-of-energy-in-tron-smart-contract-transfer
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVvVeH1ChXcCiBzxJ5TrpUyjPTWV1MJ2vJtzjf9xtvV4t/image.png
children: 2
votes: 178
payout: 31.246
---

@rme used the [Steem2USDT Swap](https://steemyy.com/steem2usdt.php)  and he reported a bug:

![image.png](https://cdn.steemitimages.com/DQmVvVeH1ChXcCiBzxJ5TrpUyjPTWV1MJ2vJtzjf9xtvV4t/image.png)

The system handles the transaction but [fails to broadcast](https://helloacm.com/how-to-send-transfer-usdt-on-tron-blockchain-using-tronweb/) to TRON blockchain because of a "OUT OF ENERY" error. The account has [staked more than enough TRX](https://helloacm.com/automate-freeze-balance-on-tron-blockchain-using-nodejs-with-tronweb-trongrid/) to gain energy and bandwidth, and it turns out it was because of a Recent Tron Network Upgrade (Proposal 83):
https://coredevs.medium.com/committee-proposal-83-679c6c139e19

The cost of energy to trigger a smart contract (TRC-20) transfer has increased by 1.2 times. And the FEE LIMIT parameter should be set to 30 TRX which is `feelimit = 30000000` (Unit: SUN)

With the change, the service is back to normal.

<hr/>

### [Steem](https://steemyy.com) to the Moon!
You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)
