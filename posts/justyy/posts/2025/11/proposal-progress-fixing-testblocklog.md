---
type: post
author: justyy
permlink: proposal-progress-fixing-testblocklog
title: 'Proposal Progress: Fixing test_block_log'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemd, dev, steemitdev]
created: '2025-11-02T11:42:27Z'
updated: '2025-11-02T11:42:27Z'
url: /hive-102132/@justyy/proposal-progress-fixing-testblocklog
app: steemit/0.2
format: markdown
image: https://github.com/user-attachments/assets/2b601ebf-dbca-4380-a651-5b722433127e
children: 0
votes: 104
payout: 21.683
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
PR: https://github.com/steemit/steem/pull/3704

Currently, the test_block_log will crash because of an intended failure:

```cpp
auto r3 = log.read_block( r2.second );
idump( (r3) );
```

Previously:
```cpp
auto r1 = log.read_block(0);       // ✅ OK, returns b1, next offset = 248
auto r2 = log.read_block(r1.second); // ✅ OK, returns b2, next offset = EOF
```

At this point, r2.second points to the end of the file, i.e., there’s no next block.

<img width="921" height="792" alt="image" src="https://github.com/user-attachments/assets/2b601ebf-dbca-4380-a651-5b722433127e" />

This is intended behaviour, but the error (exit) code is non-zero which is misleading. This PR addresses this issue and return 0 when tests pass.

## Tested
<img width="1302" height="1135" alt="image" src="https://github.com/user-attachments/assets/8b1373ee-b369-4661-8645-575262d21d5b" />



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

<a href="https://justyy.com/out/bmc"><img src="https://cdn.steemitimages.com/DQmbux3pRFf41cbK2yxTXS2pJMrkLSSwcFuhVTELz4XQ8sw/image.png" /></a>

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
