---
type: post
author: justyy
permlink: steem-load-balancer-may-return-inconsistent-result
title: Steem Load Balancer May Return Inconsistent Result
category: steem
tags: [steem, crypto, programming, loadbalancer, steemit, steemitdev, steemtools, condenser]
created: '2025-04-14T11:02:42Z'
updated: '2025-04-14T11:02:42Z'
url: /steem/@justyy/steem-load-balancer-may-return-inconsistent-result
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSifYZUx5QnHr6D9TPACYKnLFhuwdE7fSgta8gAFHHWf1/image.png
children: 0
votes: 134
payout: 23.896
---

I have fixed a bug yesterday to [steem load balancer](https://github.com/DoctorLai/steem-load-balancer). The error was caused by treating the JSON body as raw text if the header "Content-type: application/json" is not set e.g. in the curl command. The forwarded POST request will cause steemd to complain with "Invalid Request" Error.

I've done a test:

> for i in {1..10}; do curl -k -s -m 5 --data '{"jsonrpc":"2.0", "method":"condenser_api.get_account_count", "params":[], "id":1}' https://steem.justyy.com; echo -e "\m"sleep 1; done;

As shown below, it returns 3.6M accounts 3 out of 10.


![image.png](https://cdn.steemitimages.com/DQmSifYZUx5QnHr6D9TPACYKnLFhuwdE7fSgta8gAFHHWf1/image.png)

This is due to that the official nodes were chosen 3 times. The Steem Load Balancer does not check the results after forwarding the request to the fastest node (smallest latency). However, we might be able to validate the result at that point.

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
