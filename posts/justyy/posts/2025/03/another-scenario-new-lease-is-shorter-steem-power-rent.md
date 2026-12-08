---
type: post
author: justyy
permlink: another-scenario-new-lease-is-shorter-steem-power-rent
title: 'Another Scenario: New Lease is Shorter (Steem Power Rent)'
category: steem
tags: [steem, steemit, steemyy, steempower, lease, justyy, steemitdev, steemtools]
created: '2025-03-19T08:40:57Z'
updated: '2025-03-19T08:40:57Z'
url: /steem/@justyy/another-scenario-new-lease-is-shorter-steem-power-rent
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVbLEHbRpMZzLLAYrkkuD8LWtPEWU3WQELgscvfV4EY5p/17c8e6bdf299281aac74bba3d52ff21.png
children: 0
votes: 163
payout: 23.745
---

Here is a scenario where a new payment is sent with [a shorter lease](https://steemyy.com/rent-sp.php) period which replaces the un-finished delegation.

The undelegation cann't be done - because there is no delegation at that moment aka delegation has finished by that time already.
![17c8e6bdf299281aac74bba3d52ff21.png](https://cdn.steemitimages.com/DQmVbLEHbRpMZzLLAYrkkuD8LWtPEWU3WQELgscvfV4EY5p/17c8e6bdf299281aac74bba3d52ff21.png)

Here is the log.
![10caefea69d1e16c2061c991551789a.png](https://cdn.steemitimages.com/DQmVqz7e41FWnKjVdN19veEjFwUYkpd5fS5eVypS6kezzjq/10caefea69d1e16c2061c991551789a.png)

I 've to manually update the database.
> update rentsp set result="premature" where id=2214 and delegatee="kiwiscanfly",
![b6974ff2fba7bf44286e460c26786ca.png](https://cdn.steemitimages.com/DQmNipdVbTADoBqJEKHHFVaVDuaXWn1sKEyrxmenrSq8d3c/b6974ff2fba7bf44286e460c26786ca.png)

Don't worry, I've fixed the code already to automatically set the unfinished delegation status from "leasing" to "premature" to prevent such errors.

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
