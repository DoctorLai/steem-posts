---
type: post
author: justyy
permlink: nginx-rules-api-justyy-com-back-to-normal-2026-01-10
title: 'Nginx Rules: api.justyy.com Back to Normal (2026-01-10)'
category: steem
tags: [steem, devops, dev, ddos, attacks, blog, security, traffic]
created: '2026-01-10T15:43:51Z'
updated: '2026-01-10T15:43:51Z'
url: /steem/@justyy/nginx-rules-api-justyy-com-back-to-normal-2026-01-10
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPRUVfydbTkmStgXymzif6P58tgoRp7NPU5pqKbSaKGGd/image.png
children: 0
votes: 96
payout: 20.954
---

I've added some rules in Nginx to stop these crazy requests coming from steemscan.

![image.png](https://cdn.steemitimages.com/DQmPRUVfydbTkmStgXymzif6P58tgoRp7NPU5pqKbSaKGGd/image.png)


## Nginx rules
```
http {
        map $http_origin $block_steemscan_origin {
                default 0;
                        "~^https?://(www\.)?steemscan\.com" 1;
        }

        map $http_referer $block_steemscan_ref {
                    default 0;
                        "~^https?://(www\.)?steemscan\.com" 1;
        }
}

server {

        if ($block_steemscan_origin) {
                return     500;
        }

        if ($block_steemscan_ref) {
                return 404;
        }
}
```


![image.png](https://cdn.steemitimages.com/DQmTNjhqDu6AFdw6qQsXfxYxuQ8XtBChv8kvjB3VvrP4hkR/image.png)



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
