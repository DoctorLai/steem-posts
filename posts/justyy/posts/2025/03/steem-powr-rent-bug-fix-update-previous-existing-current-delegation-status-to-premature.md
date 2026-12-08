---
type: post
author: justyy
permlink: steem-powr-rent-bug-fix-update-previous-existing-current-delegation-status-to-premature
title: 'Steem Powr Rent Bug Fix: Update Previous Existing Current Delegation Status to "Premature"'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, programming, rentsp, delegation]
created: '2025-03-09T10:37:27Z'
updated: '2025-03-09T10:37:27Z'
url: /hive-102132/@justyy/steem-powr-rent-bug-fix-update-previous-existing-current-delegation-status-to-premature
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNqHfWEEo7eq6dct6uKTyMwoyfdGotveNe76n5BwFR1KP/image.png
children: 0
votes: 170
payout: 24.222
---

The [SP Lease](https://steemyy.com/rent-sp.php) when status is "premature" means that the current delegation has not expired and yet a payment is received.


![image.png](https://cdn.steemitimages.com/DQmNqHfWEEo7eq6dct6uKTyMwoyfdGotveNe76n5BwFR1KP/image.png)


Previously, dealing this is tricky - and the code was buggy - I manually updated the status to "premature". Let's say if I forgot to do this what would happen?

1. a payment is received for the delegation to person A for 7 days.
2. delegation of amount X is given to A.
3. another payment is sent for the new delegation to person A for 100 days.
4. delegation of amount Y is given to A. (Y overrides the amount X)
3. however, after day 7 - the delegation of first record (X amount) will be revoked meaning person A will be delegated none.
4. day 100, the undelegation will fail because there is no delegation at that moment.

This can be fixed by updating the delegation records at the point of current delegate action is being performed e.g. [steem.broadcast.delegateVestingShares](https://steemyy.com/sp-delegate-form/). So basically, this:

```js
function updatePrematureLeases(currentRecord) {
  return new Promise((resolve, reject) => {
      const sql = "update `rentsp` set `result`='premature' where `id` < ? and `sender_block` < ? and `ts` < ? and `delegatee` = ? and `result`='leasing' limit 1";
      const values = [
        currentRecord.id, currentRecord.sender_block, currentRecord.ts, currentRecord.delegatee
      ];
      db.connection.query(sql, values).on('result', function (row) {
          resolve(true);
      }).on('error', function (err) {
          resolve(false);
      });
  });
}
```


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
