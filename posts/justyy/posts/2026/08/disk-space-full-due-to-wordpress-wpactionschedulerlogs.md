---
type: post
author: justyy
permlink: disk-space-full-due-to-wordpress-wpactionschedulerlogs
title: Disk space full due to wordpress wp_actionscheduler_logs
category: blog
tags: [blog, disk, space, ssh, wordpress, devops]
created: '2026-08-29T09:22:18Z'
updated: '2026-08-29T09:22:18Z'
url: /blog/@justyy/disk-space-full-due-to-wordpress-wpactionschedulerlogs
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZgm4SeBmyKFDFDGb66jJEMoLhyTbRx31CNqSNddf22S9/image.png
children: 0
votes: 92
payout: 13.535
---

The server’s disk usage increased because the [WordPress](https://helloacm.com/hardening-wordpress-disable-php-execution-in-wp-content-uploads/) Action Scheduler log table, `wp_actionscheduler_logs`, had grown to approximately 8.6 GiB. It contained a large number of repeated entries such as “action ignored via Async Request,” many with `action_id = 0`. Clearing the log table reclaimed the space, but this only removed the historical logs—it did not identify or fix the plugin or scheduled task that generated them.

The separate AIOSEO message, “Failed to write en.zip to disk,” was not caused by insufficient disk space. AIOSEO was trying to download a spell-check dictionary into `wp-content/uploads/aioseo/dictionaries`. The directory permissions appeared writable, but the plugin also requires WordPress’s filesystem abstraction to be valid; therefore, it can report a write failure even when PHP can physically create the file.

Setting `define('FS_METHOD', 'direct');` can resolve this filesystem-detection mismatch by instructing WordPress to use direct PHP file operations instead of FTP or [SSH](https://helloacm.com/the-secure-shell-ssh-chrome-extension-developed-by-google/). This is reasonable on a controlled VPS where PHP is intentionally allowed to write to specific directories, but it should not be enabled universally. Permissions should remain restrictive, and the underlying cause of the excessive Action Scheduler logging should still be investigated separately.


![image.png](https://cdn.steemitimages.com/DQmZgm4SeBmyKFDFDGb66jJEMoLhyTbRx31CNqSNddf22S9/image.png)

![image.png](https://cdn.steemitimages.com/DQmV535HQFojDh1TSRnLw8z5biaG3YEugw8s5oQFMidzLwU/image.png)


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
