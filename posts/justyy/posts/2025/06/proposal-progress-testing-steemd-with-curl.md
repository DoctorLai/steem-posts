---
type: post
author: justyy
permlink: proposal-progress-testing-steemd-with-curl
title: 'Proposal Progress: Testing steemd with curl'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-06-21T10:47:21Z'
updated: '2025-06-21T10:47:21Z'
url: /hive-102132/@justyy/proposal-progress-testing-steemd-with-curl
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbxHn3nLB4gcDhc1pBbvyxF6DWkNsE8iVv7kL3ArAgfa6/image.png
children: 7
votes: 137
payout: 20.691
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

![image.png](https://cdn.steemitimages.com/DQmbxHn3nLB4gcDhc1pBbvyxF6DWkNsE8iVv7kL3ArAgfa6/image.png)

## Progress Update
I've fixed the submodules - so the repo should be a lot cleaner.  I also update CyoEncode lib to the latest (2021), the previous was dated 2012 or so.  I've also done a few testing (e.g. curl the rpc,  ctrl+c and then restart) all seem fine.

> curl -s --data '{"jsonrpc":"2.0", "method":"condenser_api.get_accounts", "params":[["bdhivesteem"]], "id":1}'  http://127.0.0.1:8091/rpc | jq

![6afb82601e6d855cee9959e7ea53561.png](https://cdn.steemitimages.com/DQmWmNimqd987U32GatFur9ct1qpuhgHDMcHsqmAmHKm4Cu/6afb82601e6d855cee9959e7ea53561.png)


![ba4c83b368fbee914a2e537e9777ede.png](https://cdn.steemitimages.com/DQmVGkNQKfZzWUKE1kQMe5HVpvpLHr3qgs59NpRbdzdgTHo/ba4c83b368fbee914a2e537e9777ede.png)



![37f6c212faf3a961e3c2be1e9f47135.png](https://cdn.steemitimages.com/DQmYfv8zRRATgDMMo1g7pfYnCmpaQkiBFbuEmwgR7DfCBBS/37f6c212faf3a961e3c2be1e9f47135.png)



![d7516c47a2152fd7f1a039ff0c3b774.png](https://cdn.steemitimages.com/DQmb8LrgFPbjm9YXciL2meY9ApaJrP17DmzZhDhueEwkJtz/d7516c47a2152fd7f1a039ff0c3b774.png)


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
