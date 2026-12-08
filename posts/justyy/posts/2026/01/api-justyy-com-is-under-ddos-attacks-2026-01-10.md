---
type: post
author: justyy
permlink: api-justyy-com-is-under-ddos-attacks-2026-01-10
title: api.justyy.com is under DDOS attacks (2026-01-10)
category: steem
tags: [steem, devops, dev, ddos, attacks, blog, security, traffic]
created: '2026-01-10T13:35:30Z'
updated: '2026-01-10T13:35:30Z'
url: /steem/@justyy/api-justyy-com-is-under-ddos-attacks-2026-01-10
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXjD3LQ2tPt8cArsESnE8cxjDo5TgquYnNV6smRArksjA/image.png
children: 0
votes: 148
payout: 21.052
---

It has been going on for a few days.

![image.png](https://cdn.steemitimages.com/DQmXjD3LQ2tPt8cArsESnE8cxjDo5TgquYnNV6smRArksjA/image.png)


grep -i "steemscan" /var/log/nginx/access.log | awk '{print $1}' | sort | uniq -c | sort -nr | wc -l
463408
root@steem-seed30:/var/log/nginx# grep -i "steemscan" /var/log/nginx/access.log \
> | awk '{print $1}' \
> | sort -u \
> | wc -l

465642
root@steem-seed30:/var/log/nginx#
root@steem-seed30:/var/log/nginx# grep -i "steemscan" /var/log/nginx/access.log \
> | awk '{print $1}' \
> | sort \
> | uniq -c \
> | sort -nr \
> | head -20

   1878 43.173.174.240
   1872 43.173.178.34
   1867 43.173.175.215
   1864 43.173.174.196
   1862 43.173.181.11
   1851 43.173.177.82
   1845 43.173.177.76
   1843 43.173.182.240
   1842 43.173.182.144
   1841 43.173.179.245
   1840 43.173.175.94
   1839 43.173.174.105
   1837 43.173.173.38
   1835 43.173.177.129
   1833 43.173.175.114
   1833 43.173.173.176
   1832 43.173.179.135
   1831 43.173.178.89
   1830 43.173.182.246
   1830 43.173.177.244

ipip.net shows: TENCENT-NET-AP-CN - Shenzhen Tencent Computer Systems Company Limited, CN


### Updates:
root@steem-seed30:/var/log/nginx# grep -i "steemscan" /var/log/nginx/access.log | awk '{print $1}' | sort -u | wc -l
1100923
root@steem-seed30:/var/log/nginx# ls -lh
total 6.7G
-rw-r----- 1 www-data adm  5.5G Jan 10 13:31 access.log
-rw-r--r-- 1 root     root 1.2G Jan 10 00:00 access.log.1
-rw-r----- 1 www-data adm  142K Jan 10 13:24 error.log
-rw-r--r-- 1 root     root  41M Jan  9 23:59 error.log.1
root@steem-seed30:/var/log/nginx# grep -i "steemscan" /var/log/nginx/access.log \
> | awk '{print $1}' \
> | sort \
> | uniq -c \
> | sort -nr \
> | head -20
  16636 43.173.174.28
  16633 43.173.177.64
  16579 43.173.173.18
  16567 43.173.180.42
  16559 43.173.176.130
  16553 43.173.180.60
  16541 43.173.181.42
  16539 43.173.182.249
  16538 43.173.180.40
  16536 43.173.179.172
  16531 43.173.180.14
  16515 43.173.180.147
  16512 43.173.182.45
  16509 43.173.169.171
  16506 43.173.178.211
  16501 43.173.182.216
  16500 43.173.176.58
  16495 43.173.174.47
  16490 43.173.179.239
  16481 43.173.181.63



![image.png](https://cdn.steemitimages.com/DQmY7MYhfMZsrFo5peYN9zgMo6iN86SLecmKy3pFPUMbEfi/image.png)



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
