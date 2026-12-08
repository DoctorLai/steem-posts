---
type: post
author: justyy
permlink: stopping-a-spam-by-adding-a-cloudflare-s-security-rule
title: Stopping a Spam by Adding a CloudFlare's Security Rule
category: blog
tags: [blog, cloudflare, traffic, website]
created: '2025-07-30T14:16:39Z'
updated: '2025-07-30T14:16:39Z'
url: /blog/@justyy/stopping-a-spam-by-adding-a-cloudflare-s-security-rule
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNpaQDExspxXgYa3F1yS8D5s3E9MUgb45gVJ9MC3fByDb/image.png
children: 1
votes: 101
payout: 19.685
---

One of my blog (phpforum) is causing spikes to the server, CPU high usages since last 2 days:


![image.png](https://cdn.steemitimages.com/DQmNpaQDExspxXgYa3F1yS8D5s3E9MUgb45gVJ9MC3fByDb/image.png)

I've checked the apache logs, and found many requests to /forum

![image.png](https://cdn.steemitimages.com/DQmVJp92jGeGaCsJsjHCdWQ5gC8Az4qhkwdvoU2SbQF49vX/image.png)

Since there are many IPs I've asked chatgpt if it is Google. but it says no:

![image.png](https://cdn.steemitimages.com/DQmU1tbZ581k1jmGtJq2uQhg8425XwjXDEwoWMqogFmzgJe/image.png)

I then added a security rule to "Manage Challenage" these:  Humans can easily get around these (legit traffic)


![image.png](https://cdn.steemitimages.com/DQmbGqgYi1BPxpBEKJ8kqQvcYxbLEhhiqvyefpNuctA9TVc/image.png)

And it seems to stop the traffic


![image.png](https://cdn.steemitimages.com/DQmYgPuhqvz9nmDzj2ezAiuiXN6RLkyqFTFx5g8GhAn25wH/image.png)


![image.png](https://cdn.steemitimages.com/DQmNyaQ9fc2z7aWXdLd2FL9HXad56NCmeuc2naPr5DKHVAv/image.png)

See also: [Stop Angry Bots such as 360Spider to Crawel My Site](https://helloacm.com/stop-angry-bots-such-as-360spider-to-crawel-my-site/)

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
