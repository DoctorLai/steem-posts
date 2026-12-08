---
type: post
author: justyy
permlink: choose-a-stable-rpc-node-in-your-steem-app-by-using-the-load-balancer-node
title: Choose a "stable" RPC node in your Steem App by using the Load Balancer Node
category: steem
tags: [steem, tech, steemit, steemitdev, blog, programming, loadbalancer, dev]
created: '2025-09-08T08:13:21Z'
updated: '2025-09-08T08:13:21Z'
url: /steem/@justyy/choose-a-stable-rpc-node-in-your-steem-app-by-using-the-load-balancer-node
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRvC3R34oKWaj9sZCbb8nMa73fTDAq6UnDSpKGJKG51r2/image.png
children: 2
votes: 137
payout: 24.496
---

As you may know, I’ve set up two [Steem Load Balancer RPC nodes](https://helloacm.com/using-cloudflare-worker-serverless-technology-to-deploy-a-load-balancer-rpc-node-for-steem-blockchain/):

1. https://api.steemyy.com (London)
2. https://steem.justyy.com (New York)

The project is open source, so you can easily deploy your own instance if needed:
https://github.com/doctorlai/steem-load-balancer

## Using the Load Balancer in Your Steem App
Instead of hardcoding a single RPC node, you can select the most stable one dynamically through the Load Balancer.

For example, you can query the Load Balancer with a simple GET request, then parse the `__server__` field:

>  curl -s "https://steem.justyy.com/" | jq .__server__
"https://api.justyy.com"

![image.png](https://cdn.steemitimages.com/DQmRvC3R34oKWaj9sZCbb8nMa73fTDAq6UnDSpKGJKG51r2/image.png)

This response gives you the fastest responding RPC node at that moment.

### Example: Dynamic RPC Node Selection with Fallback
```
node = fetch_from_load_balancer("https://api.steemyy.com")
while your_app_is_running:
    try:
        # use the node in your API calls
        pass
    except:
        # if the node fails, refresh it from the load balancer
        node = fetch_from_load_balancer("https://api.steemyy.com")
```

With this setup, your app will:
- Always start with a healthy RPC node
- Automatically switch to a new one if the current node fails

This approach provides better stability and resilience compared to relying on a single hardcoded RPC endpoint.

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
