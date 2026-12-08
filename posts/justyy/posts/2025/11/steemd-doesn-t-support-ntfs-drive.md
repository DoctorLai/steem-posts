---
type: post
author: justyy
permlink: steemd-doesn-t-support-ntfs-drive
title: steemd doesn't support NTFS drive
category: steem
tags: [steem, steemd, ntfs, blog, dev]
created: '2025-11-09T10:24:09Z'
updated: '2025-11-09T10:24:09Z'
url: /steem/@justyy/steemd-doesn-t-support-ntfs-drive
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNbpGa7nrG3NDRE8kLScRkbqPTG7Amhof8KzNnHNidtX5/image.png
children: 0
votes: 176
payout: 25.163
---

I recently repurposed an unused Intel NUC by installing Ubuntu 24 on it, but it doesn’t have enough internal storage. To compensate, I connected an external USB drive formatted as NTFS. I tried running a backup instance of steemd on that drive, but it failed — likely because NTFS doesn’t support proper Linux file ownership or file locking, which steemd depends on. 

RocksDB requires POSIX file locking (fcntl/flock) to ensure only one process writes to the database at a time.

The NTFS-3G driver does not support POSIX file locks properly on Linux.

So any app using RocksDB (like Steem, Hive, or similar blockchain nodes) will fail to open the database if it’s stored on NTFS.

Even if permissions (uid, gid, etc.) look fine, RocksDB still cannot lock its LOCK file because the filesystem driver rejects or ignores the locking call.

Workarounds that don’t work

Changing mount options (permissions, uid=1000, etc.)
→ won’t fix it; the problem is lack of lock support, not permissions.
Running as root or --privileged
→ still fails, same reason.
Using Samba or NFS mounted from NTFS host
→ same underlying issue: no file locks.



![image.png](https://cdn.steemitimages.com/DQmNbpGa7nrG3NDRE8kLScRkbqPTG7Amhof8KzNnHNidtX5/image.png)


![0523e08eb529a787198ecd18cca28c52.jpg](https://cdn.steemitimages.com/DQmZ43my6uN8Bfw9srdvBtNTp5psFgi1wcB5WifByP8CF3H/0523e08eb529a787198ecd18cca28c52.jpg)

![91d7d6ad595ab2939f56076b462ac674.jpg](https://cdn.steemitimages.com/DQmNtvhjpDLCXAnEYTfVPkQv4a8zksmb5xMrYF7yCpZPT5C/91d7d6ad595ab2939f56076b462ac674.jpg)

![eaaf7eed257472f32c072198d8dbb760.jpg](https://cdn.steemitimages.com/DQmdZuSYRsPuA7TGTxGjPpSHLVKCJyjgoVWAeP69ZVWa8Vh/eaaf7eed257472f32c072198d8dbb760.jpg)

> 准备在我那NUC8跑一个备份节点，有一个大问题， 我把数据挂在 NTFS的移动硬盘上，因为没有文件权限的支持，steemd跑不起来。应该是文件系统格式的问题，Linux对 NTFS 的支持有限。

![b56ef1101c53d41451f151d539d28ac7.png](https://cdn.steemitimages.com/DQmTDQBgjzNxVFdBt5DugDcQRihGYXsanBqZ6B74yBNF5DH/b56ef1101c53d41451f151d539d28ac7.png)

## File Permissions Denied
![e0d2aa05d7b764c54d49e458950f99df.png](https://cdn.steemitimages.com/DQmcKakCRbn46ymnreD5E5NEn53tsHKQ1Dmotzz8xcRJrYY/e0d2aa05d7b764c54d49e458950f99df.png)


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
