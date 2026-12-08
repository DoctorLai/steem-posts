---
type: post
author: justyy
permlink: performance-degraded-investigating-the-nodes
title: 'Performance Degraded: Investigating the Nodes'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, performance, rpc]
created: '2024-04-09T02:54:51Z'
updated: '2024-04-09T02:56:54Z'
url: /hive-102132/@justyy/performance-degraded-investigating-the-nodes
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 17
votes: 181
payout: 31.154
---

Since yesterday, many services were impacted. As I am currently travelling, so may not have enough time to fix this properly. But I have investigated a bit and identified the root cause.

## Broken RPC Node
Most of the services use a [list of RPC nodes](https://steemyy.com/node-status.php), and one of them malfunctioned and returned outdated data. I guess the RPC node got stucked. 

I have restarted the services yesterday, but today, it got problem again. And I see that when it switched to that problematic node, [the services](https://steemyy.com/list-of-tools.php) broke.

## Fail-over
There is a fail-over so that when a node is down or simply being [rate-limited](https://helloacm.com/protect-the-blockchain-or-the-dapp-from-ddos-by-rate-limiting/), it will be switched to next available node (Round-robin scheduling). However, there is currently no checks for the actual data returned. The "down" check is more like checking the [HTTP status](https://helloacm.com/php-function-to-get-http-response-code-status-of-a-url/) to see if it is 200.

I have removed the broken node from the list, and will closely monitor this.

## TLDR;
When a RPC node returns outdated data but with a 200 success response, it will mess up the services. We need to have a better way to identify this (at a minimal cost).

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
