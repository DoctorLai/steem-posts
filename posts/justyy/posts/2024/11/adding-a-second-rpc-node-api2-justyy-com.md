---
type: post
author: justyy
permlink: adding-a-second-rpc-node-api2-justyy-com
title: 'Adding a second RPC Node: api2.justyy.com'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, app]
created: '2024-11-24T10:49:12Z'
updated: '2024-11-24T10:52:54Z'
url: /hive-102132/@justyy/adding-a-second-rpc-node-api2-justyy-com
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcWK89dFd34CH2TibeeFZhriU7MKR8gB3uFQ4LaUQfa7n/image.png
children: 0
votes: 153
payout: 91.322
---

### Dedicated Server Setup and Purpose

Two weeks ago, I purchased a dedicated server from [ColoCrossing](https://justyy.com/out/colocrossing) as part of their Black Friday deal for $17 per month. After some deliberation, I decided on the purpose of this server:  

1. **Second RPC Node**: It is now running as [https://api2.justyy.com](https://api2.justyy.com).  
2. **Second Seed Node**: It also serves as **seed2.justyy.com:2001**.  

For a complete list of my nodes, see: [My Witness Nodes](https://steemyy.com/witness-nodes.php)  
![Witness Nodes](https://cdn.steemitimages.com/DQmcWK89dFd34CH2TibeeFZhriU7MKR8gB3uFQ4LaUQfa7n/image.png)


### Seed Node Status
Using the tool from @steemchiller : https://steemworld.org/seed-nodes-check


![image.png](https://cdn.steemitimages.com/DQmf3un3k1bCUanDHGpBxbUbTEp7ZXyGhCwV4ASs565eLFG/image.png)


---

### Performance and Usage Notes

The server is operating smoothly. As a best practice, I’ve also configured it as a **backup witness production node**. However, it is not suitable as a primary production node due to potential [block misses](https://helloacm.com/how-to-set-up-your-on-call-duty-when-your-steem-witness-is-missing-a-block/) when the server experiences high API request loads, leading to network latency.  

![Backup Node Configuration](https://cdn.steemitimages.com/DQmS3aWCQMjxRuRKcd6E49JUbjVSAKwmtRuEhg5ZatPZFxV/image.png)

---

### Load Balancer Candidate Nodes

This new server has been added as a candidate node for the following Load Balancers or Proxy Nodes:  

- [https://api.steemyy.com](https://api.steemyy.com) (London)  
- [https://steem.justyy.com](https://steem.justyy.com) (Dallas, TX, USA)  
- [https://steem.senior.workers.dev/](https://steem.senior.workers.dev/) (Cloudflare Worker)  
- [https://steemyy.com/node/](https://steemyy.com/node/) (Montreal, Quebec, Canada)  

When you send a `GET` request to the Load Balancer, you’ll receive a list of the current candidate RPC nodes:  

![Load Balancer Nodes](https://cdn.steemitimages.com/DQmZRbBJGMQqL8S6njg4LCQwX42HDKkzGSK81sMsu1ZQkpM/image.png)

---

### Benefits of a Second RPC Node

Adding a second RPC node significantly improves the **resiliency** of Steem Apps. For example, the [Load Balancer](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) is used in applications hosted on [SteemYY.com](https://steemyy.com), ensuring higher availability and fault tolerance for users.

@hungry-griffin @steemcurator01  @steemcurator02 @steemcurator03 @steemcurator04 @steemcurator05 @steemcurator06 @steemcurator07 @steemcurator08 @steemcurator09 @steemcurator10 @booming01 @booming02 @booming03 @booming04 @rme @cryptopie @trafalgar @thevpnboss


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
