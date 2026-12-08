---
type: post
author: justyy
permlink: steem-power-lease-tool-rentsp-tested-and-various-issues-fixed
title: Steem Power Lease Tool Rentsp - Tested and Various Issues Fixed
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, lease, rent, steempower, steemit]
created: '2024-08-09T19:38:09Z'
updated: '2024-08-09T19:38:09Z'
url: /hive-102132/@justyy/steem-power-lease-tool-rentsp-tested-and-various-issues-fixed
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/rent-steem-power.jpg
children: 2
votes: 107
payout: 29.386
---

https://steemyy.com/images/rent-steem-power.jpg

# To Rent Steem Power: https://steemyy.com/rent-sp.php

## Fix a bug in undelegation
I wasn't testing enough when I published the tool in the first place. I relied on the API to undelegate but couldn't bother to test that (and since we don't have testnet).

There was a bug in undelegation and the fix is to put 6 digit decimal i.e. "0.000000 VESTS" in the steem API.

## Add 7 Days to the Formula
because I had not thought this through. When undelegation occurs, the SP will not be available immediately for 7 days. I had to amend this otherwise, it was a great loss if the rent is within a short amount of time.

## Add the Effective Rate.
With this, you can see easily on the page.

![image.png](https://cdn.steemitimages.com/DQmbAKteRcG2zKM8qDU58Z9rqNKagzRgsyftA7xDKnaqUkf/image.png)

## You can delegate up to 2 years.
Yes, that is a long term commitment.

![image.png](https://cdn.steemitimages.com/DQmP7ZPy3kmsPgZksj5qLdVNXokWwm5CVtmoFuXpichzENQ/image.png)

## SBD disabled
To make SBD work as I had not tested it fully and it may cause problems at the moment.

## Rates
If the Lease priod is 30 days or less, one time Fee = 1.99 STEEM - Rate: 14.79%
If the Lease priod is above 30 days, one time Fee = 0.99 STEEM - Rate: 13.97%

# To Rent Steem Power: https://steemyy.com/rent-sp.php
https://steemyy.com/images/rent-steem-power.jpg

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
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
