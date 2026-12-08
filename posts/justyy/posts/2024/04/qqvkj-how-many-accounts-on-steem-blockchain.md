---
type: post
author: justyy
permlink: qqvkj-how-many-accounts-on-steem-blockchain
title: How many accounts on STEEM blockchain?
category: steem
tags: [steem, steemit, steemapi, steemitdev, programming, accounts, steemd]
created: '2024-04-07T16:37:39Z'
updated: '2024-04-07T16:37:39Z'
url: /steem/@justyy/qqvkj-how-many-accounts-on-steem-blockchain
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXujwfb5QAEmJJ9HWEw6WxWyWBdXZvcDn4oL87nSYYMUN/image.png
children: 6
votes: 110
payout: 30.648
---

The following bot shows the number of account on steem is 3619540 which seems incorrect.
![image.png](https://cdn.steemitimages.com/DQmXujwfb5QAEmJJ9HWEw6WxWyWBdXZvcDn4oL87nSYYMUN/image.png)

The answer is from the following Python code:

```python
from steem import Steem

steem = Steem(nodes = ["https://api.steemit.com"])
print(steem.steemd.get_account_count())
```
So, likely, there is a bug with the steem Python lib, which is not under active development/maintainence.

On the [Account Ranking Page](https://steemyy.com/ranking.php)
![image.png](https://cdn.steemitimages.com/DQmeJiGnKeHjJEoWoEmg83n9BeQBtSNCSPDX8JRQpowDbPF/image.png)

This is a much realistic number, as the accounts are obtained by the steem.api.lookupAccounts from "a" to "z" alphabetically.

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
