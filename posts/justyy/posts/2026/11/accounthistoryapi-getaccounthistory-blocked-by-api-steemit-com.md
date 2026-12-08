---
type: post
author: justyy
permlink: accounthistoryapi-getaccounthistory-blocked-by-api-steemit-com
title: account_history_api.get_account_history blocked by api.steemit.com
category: steemit
tags: [steemit, steem, blog, dev, devops, steemitdev, rpc, tech]
created: '2026-11-22T11:35:42Z'
updated: '2026-11-22T11:35:42Z'
url: /steemit/@justyy/accounthistoryapi-getaccounthistory-blocked-by-api-steemit-com
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbrNuopLJfajPoSFveGkqUy8wnSGLovgKPSPhA3N6NaYz/810cd6ed19706540a65c2aa2b4e14d8d.png
children: 3
votes: 127
payout: 13.374
---

I've fixed the issues affecting **api2.justyy.com** and **api3.justyy.com**, both of which use Jussi to forward `account_history_api.get_account_history` requests to `api.steemit.com`. The failures were caused by outdated CA certificates in the Docker containers, which prevented successful SSL certificate verification. Updating the CA certificates resolved the issues, and both endpoints are now working correctly.

However, **api.justyy.com** is still experiencing problems. Its upstream requests to `api.steemit.com` are being blocked by Cloudflare with an **HTTP 403 Forbidden** response. Instead of receiving a valid JSON-RPC response, Jussi receives an HTML error page, resulting in a `JSONDecodeError` and ultimately an `Internal Error (-32603)` being returned to clients.

This appears to be an upstream access restriction rather than a Jussi configuration or SSL certificate issue. The affected server's public IP address is `XXXXXX`. Resolving this will likely require having the IP unblocked by the upstream provider or switching to another reliable Steem API endpoint that supports account history requests.

```
curl -s https://api.justyy.com \
  -H 'Content-Type: application/json' \
  -d '{
    "jsonrpc": "2.0",
    "method": "account_history_api.get_account_history",
    "params": {
      "account": "justyy",
      "start": -1,
      "limit": 100
    },
    "id": 0
  }'
```


![810cd6ed19706540a65c2aa2b4e14d8d.png](https://cdn.steemitimages.com/DQmbrNuopLJfajPoSFveGkqUy8wnSGLovgKPSPhA3N6NaYz/810cd6ed19706540a65c2aa2b4e14d8d.png)

![c86b9600184a971651b6ecb75e748434.png](https://cdn.steemitimages.com/DQmaUseF9FN3Nx8Uz7nqSacKY8WJthYmyyd1cpUUSLXeQ3m/c86b9600184a971651b6ecb75e748434.png)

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
