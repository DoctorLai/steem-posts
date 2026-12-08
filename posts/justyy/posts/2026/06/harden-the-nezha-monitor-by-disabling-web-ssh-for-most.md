---
type: post
author: justyy
permlink: harden-the-nezha-monitor-by-disabling-web-ssh-for-most
title: Harden the Nezha Monitor by Disabling Web SSH (for most)
category: blog
tags: [blog, dev, devops, security, jumpbox, webssh, nezha, monitor]
created: '2026-06-22T10:09:24Z'
updated: '2026-06-22T10:09:24Z'
url: /blog/@justyy/harden-the-nezha-monitor-by-disabling-web-ssh-for-most
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmW9udYm7Q6gW2JaTXgzDgVffumV4EBSah6H1ZfRFk6kD8/image.png
children: 1
votes: 146
payout: 13.775
---

Last weekend: https://steemit.com/blog/@justyy/nezha-monitor-security-cve-please-update-to-2-0-13-or-above-asap

I have reinstalled and upgraded both the [Nezha Agent and Nezha Dashboard](https://justyy.com/archives/69130) to the latest version, 2.2.3.

For security reasons, I have disabled Web SSH on 23 of the 24 servers. The only exception is the Raspberry Pi Model B Rev 2, which has only 400 MB of RAM and is kept as a clean, minimal server with no additional services running.

I intend to use this Raspberry Pi as an SSH jump box. No SSH keys are installed on it, and authentication is handled using a secure password.

Authentication is restricted to a strong password, with additional hardening such as limited users, non-root login, firewall restrictions, and fail2ban/rate limiting.

![image.png](https://cdn.steemitimages.com/DQmW9udYm7Q6gW2JaTXgzDgVffumV4EBSah6H1ZfRFk6kD8/image.png)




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
