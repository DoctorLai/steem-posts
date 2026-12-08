---
type: post
author: justyy
permlink: zerossl-fails-to-renew-due-to-nginx-port-80-not-open
title: ZeroSSL fails to renew due to Nginx port 80 not open
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, witness, loadbalancer, ssl]
created: '2025-04-15T10:36:27Z'
updated: '2025-04-15T10:36:27Z'
url: /hive-102132/@justyy/zerossl-fails-to-renew-due-to-nginx-port-80-not-open
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmP7gCKe2tSZeohLzBXbjqAXQjDhrbqVFfpiP5MZTpYKie/image.png
children: 0
votes: 196
payout: 23.725
---

My steem load balancer node (https://api.steemyy.com) fails with SSL error this morning:


![image.png](https://cdn.steemitimages.com/DQmP7gCKe2tSZeohLzBXbjqAXQjDhrbqVFfpiP5MZTpYKie/image.png)

It turns out the SSL error, and I was trying to renew it manually with .acme.sh


![a6d857ee3b50907b83f3cd05a625458.png](https://cdn.steemitimages.com/DQmd6GMbhDZg23qLvvw7XvtHiGxJKvXoAmwe85QkuVJDX6R/a6d857ee3b50907b83f3cd05a625458.png)

It failed. And the reason was that the nginx port 80 was not opened (i closed it previously to enhance security without awaring of this).
![a108bcc94acf7279cf7fb55a16eaffd.png](https://cdn.steemitimages.com/DQmeQq6jF6akihDbEomtYoXXBzuRrWLmYytYV1TiZnnbNDy/a108bcc94acf7279cf7fb55a16eaffd.png)

After renewing the SSL, the node is back online!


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
