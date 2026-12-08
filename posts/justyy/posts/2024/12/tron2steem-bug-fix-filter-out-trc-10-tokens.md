---
type: post
author: justyy
permlink: tron2steem-bug-fix-filter-out-trc-10-tokens
title: 'Tron2steem Bug Fix: Filter out TRC-10 Tokens'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemyy, steemitdev, tron2steem, steemit]
created: '2024-12-23T13:31:00Z'
updated: '2024-12-23T13:31:00Z'
url: /hive-102132/@justyy/tron2steem-bug-fix-filter-out-trc-10-tokens
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVVTiiHEJEZ82gNeqwWhzXPTBLyhTzT43XQCaRL2jwutn/image.png
children: 4
votes: 175
payout: 31.372
---

## Critical Bug Identified:
The transaction processing logic for [Tron2STEEM Swap](https://steemyy.com/tron2steem.php) did not filter out TRC-10 token transfers, which was a severe oversight. In theory, this vulnerability could be exploited to trigger unintended swaps, leading to significant financial losses.

### Impact:
- Exploitation Risk: Malicious users could craft transactions with TRC-10 tokens (other than TRX) to mimic legitimate swap requests, draining the system's resources.
- Incorrect Transaction Handling: Non-TRX token transfers were being processed incorrectly, potentially polluting the database with invalid records.
- Financial Losses: Triggering swaps on TRC-10 tokens might result in losses due to unintended conversions or incorrect exchange rate calculations.

### Fix Summary:
To mitigate this issue, a strict filter has been added to process only [TRX](https://helloacm.com/passive-income-staking-trx-on-tron-blockchain-and-earn-voting-rewards-4-8-apr/) or USDT, USDD transactions by verifying the transaction's contract type.

```js
for (let tx of currentPageTransactions) {             
    // Check if the transaction is a TRX transfer (TransferContract)
    const contractType = tx.raw_data.contract[0].type;
    if (contractType !== "TransferContract") {
        console.log(`Skipping non-TRX transaction: ${contractType}`);
        continue;
    }
    // the rest of the code
```

### Key Changes in Code:
- Added Contract Type Validation: Ensures only transactions with TransferContract (TRX transfers) are processed. Transactions involving TransferAssetContract (TRC-10 tokens) are now skipped.
- Improved Logging: Logs are updated to highlight when non-TRX transactions are filtered out for traceability.

![image.png](https://cdn.steemitimages.com/DQmVVTiiHEJEZ82gNeqwWhzXPTBLyhTzT43XQCaRL2jwutn/image.png)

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
