---
type: post
author: justyy
permlink: jussi-number-how-many-blocks-behind-are-really-behind
title: 'Jussi Number: How many blocks behind are really behind?'
category: steem
tags: [steem, blog, crypto, jussi, number, block, height, steemit]
created: '2025-02-04T15:25:57Z'
updated: '2025-02-04T15:25:57Z'
url: /steem/@justyy/jussi-number-how-many-blocks-behind-are-really-behind
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcoSah5GWc5GSG8U5Jq6Ss2vfBEx79aWf3czjx2bVp1FK/image.png
children: 0
votes: 188
payout: 36.109
---

My understanding of the `jussi_num` which you see when sending a node to Steem RPC is the latest block number that node has reached e.g. the block height for that node.

![image.png](https://cdn.steemitimages.com/DQmcoSah5GWc5GSG8U5Jq6Ss2vfBEx79aWf3czjx2bVp1FK/image.png)

In my steem load balancer nodes, I have set it to allow max 100 blocks difference:

See [this](https://github.com/DoctorLai/steem-load-balancer/blob/main/config.json#L25)


![image.png](https://cdn.steemitimages.com/DQmb8av5Ejb5aBEFJGifijfyt3o95jfWtfX14Z5mdxrrucf/image.png)

The following nodes were "behind" the latest block height (more than 100) at the time of requests:


![image.png](https://cdn.steemitimages.com/DQme4rH8LLLUAvMz7z98RNC6R8E5mPznBB96UBA1Ekd2ftJ/image.png)

But, if you were simply sending a GET block  request which is e.g. 100, then it will work despite that node is classified as "behind".. So not sure what is the best way to deal with this?

I've continued features and bug fixes for the Steem Load Balancer Nodes which is open sourced here: https://github.com/DoctorLai/steem-load-balancer

I have deployed/maintained two:
- London, UK: https://api.steemyy.com
- Dallas, TX, USA: https://steem.justyy.com

See [witness nodes](https://steemyy.com/witness-nodes.php).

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
