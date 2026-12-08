---
type: post
author: justyy
permlink: chrome-hangs-after-exit
title: Chrome Hangs After Exit
category: blog
tags: [blog, chrome, taskmanager, taskkill]
created: '2023-12-08T19:53:57Z'
updated: '2023-12-08T19:53:57Z'
url: /blog/@justyy/chrome-hangs-after-exit
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRS5bdT9KdyaUzFiMMLNKYgPkL8p6WmjepN3ApkYVVnW4/image.png
children: 0
votes: 167
payout: 29.154
---

My chrome has become slow lately, even I closed all windows and then re-start the Chrome, it is still very very laggy.

I found out that when Chrome Browsers are terminated, they are not really. I can see still many [processes](https://helloacm.com/how-to-kill-a-process-that-opens-a-tcp-udp-port/) are hanging in the task manager.

Then, I have terminated all the instances via the following command: `taskkill /im:chrome.exe /f" bear that in mind, you need the Administrator escalation.

![image.png](https://cdn.steemitimages.com/DQmRS5bdT9KdyaUzFiMMLNKYgPkL8p6WmjepN3ApkYVVnW4/image.png)

However, this may not last long. The [Chrome browser](https://helloacm.com/the-secure-shell-ssh-chrome-extension-developed-by-google/) in generate eats more memory than the Edge.

![image.png](https://cdn.steemitimages.com/DQmW6MUPmVCgJgA8dKSfZPjW4Qc5cP1ANaN87yBa7CqCxLU/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
