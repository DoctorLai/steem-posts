---
type: post
author: justyy
permlink: curl-without-timeout-causing-servers-to-respond-slower
title: curl without timeout causing servers to respond slower
category: blog
tags: [blog, curl, timeout, devops, steemit, steemyy, steemitdev, programming]
created: '2024-07-08T18:10:12Z'
updated: '2024-07-08T18:10:12Z'
url: /blog/@justyy/curl-without-timeout-causing-servers-to-respond-slower
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmTrjXvNFH3m3aSGwPYLS4sxdYAa7GYouCzHoRPE6n2X4H/image.png
children: 0
votes: 108
payout: 32.004
---

In the last 2 days - I've been getting many alerts for some APIs in short amount of time every 30 mins or so.

![image.png](https://cdn.steemitimages.com/DQmTrjXvNFH3m3aSGwPYLS4sxdYAa7GYouCzHoRPE6n2X4H/image.png)

I have to restarted the webserver via `sudo service apache2 restart` however the issues keep coming back.

It turns out the server has [some health service checks](https://helloacm.com/chatgpt-designs-a-health-check-tool-in-node-js-to-run-on-free-vps-instance/) which calls [curl](https://helloacm.com/curl/) and it turns out one API server was slow to respond, and thus, the accumulated HTTP requests have impacted the server and slowed down the performance.

The solution is simple: add a [timeout](https://helloacm.com/the-c-windows-command-line-tool-to-wait-and-timeout-on-createprocess/) via e.g. `-m 3` to set a 3 second timeout.


![image.png](https://cdn.steemitimages.com/DQma5q51e6uWfeXGqoNyHmeYyLRq6ehrVCDEowmyxtUmNWM/image.png)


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
