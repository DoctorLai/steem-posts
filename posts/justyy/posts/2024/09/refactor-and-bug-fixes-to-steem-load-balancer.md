---
type: post
author: justyy
permlink: refactor-and-bug-fixes-to-steem-load-balancer
title: Refactor and Bug Fixes to Steem Load Balancer
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemyy, steemitdev, rpc, server]
created: '2024-09-16T07:27:03Z'
updated: '2024-09-16T07:27:03Z'
url: /hive-102132/@justyy/refactor-and-bug-fixes-to-steem-load-balancer
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQ2zsmzSnpUiAQ78e6XprLHy2h5cTrXp3uyRPdmP3Pihj/88548f6e893c73324b6e23afeabaf1c.png
children: 0
votes: 130
payout: 34.463
---

I decided to switch to https://steem.justyy.com which is the Load Balancer Node: https://github.com/DoctorLai/steem-load-balancer

And the node crashes a few hours later, and it turns out there is some problems, thus I've addressed them and also taken this chance to refactor:

## Fix undefined server version
this causes node to crash.

![88548f6e893c73324b6e23afeabaf1c.png](https://cdn.steemitimages.com/DQmQ2zsmzSnpUiAQ78e6XprLHy2h5cTrXp3uyRPdmP3Pihj/88548f6e893c73324b6e23afeabaf1c.png)

## Add max_payload_size

![fbdc59f72fc3fce15936e1cd2fdf7ea.png](https://cdn.steemitimages.com/DQmfAENp7Q1N3QN7eUJNos4wX3X37NW5ZMC9oZDDRbsatpp/fbdc59f72fc3fce15936e1cd2fdf7ea.png)

See this commit: https://github.com/DoctorLai/steem-load-balancer/commit/f7bde06486485ce91e3dbfc00a3e34e7565f15c6

## Restart Always and etc
- Add restart policy
- 300 default max requests per minut
- graceful stop when SIGTERM

![image.png](https://cdn.steemitimages.com/DQmexwx6VZZxbgyeS88kUBqvsG4vTushx6qALhzBMwGPcXB/image.png)


- [commit 1](https://github.com/DoctorLai/steem-load-balancer/commit/ac3f05b415656aea4db7b89dc80b4a965c283904)
- [commit 2](https://github.com/DoctorLai/steem-load-balancer/commit/fb1c5b702cd394f03ac8690106c9837c0926a684)

![image.png](https://cdn.steemitimages.com/DQmU6UQeAETZKTmva879k2vxZw6WYWVD4P6yo1TmW5rQMyv/image.png)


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
