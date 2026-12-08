---
type: post
author: justyy
permlink: steem-load-balancer-got-malformed-json-payload-scan-or-attack
title: Steem Load Balancer Got Malformed JSON payload (scan or attack?)
category: steem
tags: [steem, steemit, steemitdev, steemtools, security, attack, blog, programming]
created: '2025-06-03T10:24:27Z'
updated: '2025-06-03T10:24:27Z'
url: /steem/@justyy/steem-load-balancer-got-malformed-json-payload-scan-or-attack
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZeXNCdXmtBSDqW5evRecdstVbRxNeWFDkfCAV25iRxNK/0b84566654f9dd8367b65eb736a05aa.png
children: 1
votes: 169
payout: 23.242
---

The https://steem.justyy.com got a SIGTERM and I checked the logs and see quite a few requests with Malformed JSON payload.

![0b84566654f9dd8367b65eb736a05aa.png](https://cdn.steemitimages.com/DQmZeXNCdXmtBSDqW5evRecdstVbRxNeWFDkfCAV25iRxNK/0b84566654f9dd8367b65eb736a05aa.png)

I can see:
```
<?php echo ...
shell_exec
```

These are attack payloads — but the server is rejecting them:
- They’re probably from bots or automated vulnerability scanners
- They're testing if the server blindly executes incoming data (like a poorly secured PHP server might)

Example payloads you saw:

- ?php echo ... ? → looking for PHP code injection
- shell_exec("...") → looking for command injection vulnerabilities



![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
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
