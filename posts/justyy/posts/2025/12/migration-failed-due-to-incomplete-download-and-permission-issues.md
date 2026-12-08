---
type: post
author: justyy
permlink: migration-failed-due-to-incomplete-download-and-permission-issues
title: Migration Failed Due to Incomplete Download and Permission Issues
category: steem
tags: [steem, steemd, migration, wget, tar, lz4, permissions, debugging]
created: '2025-12-11T21:04:45Z'
updated: '2025-12-11T21:04:54Z'
url: /steem/@justyy/migration-failed-due-to-incomplete-download-and-permission-issues
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmb6wZrEK43uvoE3NsqiNti63wXAmxs2MoKj6TVrog3rTC/image.png
children: 0
votes: 120
payout: 22.691
---

I've attempted to migrate api.justyy.com several times, but each attempt failed because certain files were missing.

![image.png](https://cdn.steemitimages.com/DQmb6wZrEK43uvoE3NsqiNti63wXAmxs2MoKj6TVrog3rTC/image.png)

After investigating, I found the problem was caused by this command:

> (wget -c -O- https://files.steem.fans/hetzner/steem_api_20251208.tar.lz4 | lz4 -d -v | tar x -v)

This pipeline can fail if:
- The network is slow or unstable — causing wget to download only part of the file.
- Directory permissions are incorrect — preventing tar from writing extracted files.

When either of these occurs, the extraction completes with missing files, which then breaks the migration.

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
