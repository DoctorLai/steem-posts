---
type: post
author: justyy
permlink: spamhaus-update-security-audit-completed
title: 'Spamhaus Update: Security Audit Completed'
category: blog
tags: [blog, dev, devops, spamhaus, security, server, racknerd, protect]
created: '2026-06-05T08:04:00Z'
updated: '2026-06-05T08:04:00Z'
url: /blog/@justyy/spamhaus-update-security-audit-completed
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 1
votes: 118
payout: 13.96
---

Previously that I shared that one of my VPS was listed on spamhaus, 

https://steemit.com/blog/@justyy/one-vps-suspended-because-ip-address-is-currently-listed-on-spamhaus

And [Racknerd](https://steemyy.com/out/racknerd) was kind to re-instate my server to let me backup data and perform security audit. I've done that and sent them the email.

<blockquote>
Hello,

Thank you for reinstating the server.

I have now performed an initial security review of the VPS environment.

As part of the remediation and hardening work, I have enabled UFW and restricted the firewall rules to only allow the required services, including SSH on the custom port, HTTP, and HTTPS. I have also blocked direct outbound SMTP traffic on port 25, and Postfix/SMTP is no longer exposed publicly on port 25.

I reviewed the currently running processes, listening services, cron jobs, and recent activity, and I did not find anything obviously suspicious at this stage.

For application email sending, I will avoid direct SMTP delivery from the VPS and use authenticated SMTP on ports such as 587 or 465 where required.

If the current IP address remains a concern due to the broader Spamhaus subnet listing, I am also willing to switch the VPS IPv4 address via the Client Portal as advised.

Please let me know if there are any additional logs, timestamps, or indicators you would like me to review.

Best regards,
XXXX
</blockquote>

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
