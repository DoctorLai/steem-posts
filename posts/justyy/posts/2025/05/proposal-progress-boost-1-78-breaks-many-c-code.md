---
type: post
author: justyy
permlink: proposal-progress-boost-1-78-breaks-many-c-code
title: 'Proposal Progress: Boost 1.78 Breaks many C++ code'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-05-22T20:59:36Z'
updated: '2025-05-22T20:59:36Z'
url: /hive-102132/@justyy/proposal-progress-boost-1-78-breaks-many-c-code
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVYGQZQES98hBFMDmggwnHvjz5kQkAChNmZLdg5grTmjV/image.png
children: 1
votes: 129
payout: 20.886
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I've used the following command to upgrade to Boost 1.78 - which may be put in the Docker file later:

```bash
wget https://archives.boost.io/release/1.78.0/source/boost_1_78_0.tar.gz
tar -xvzf boost_1_78_0.tar.gz
cd boost_1_78_0
./bootstrap.sh
./b2
sudo ./b2 install
```
The following error is a compiler error e.g. static_assert which may be due to the size change from memory alignment. I can fix this error - but not sure if this may cause a bigger problem later.

![image.png](https://cdn.steemitimages.com/DQmVYGQZQES98hBFMDmggwnHvjz5kQkAChNmZLdg5grTmjV/image.png)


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
