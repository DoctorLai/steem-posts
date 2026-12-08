---
type: post
author: justyy
permlink: steem-transfer-python-0-18-95-api-incompatible-with-some-api-nodes
title: steem.transfer Python (0.18.95) API incompatible with some API nodes
category: steem
tags: [steem, python, transfer, blog, api, rpc, dev, devops]
created: '2026-07-12T10:18:42Z'
updated: '2026-07-12T10:18:42Z'
url: /steem/@justyy/steem-transfer-python-0-18-95-api-incompatible-with-some-api-nodes
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQXGHUXeYAVTfLSCeFH9sJyRDYE3NPkwfEHHyzaXTeEnN/image.png
children: 1
votes: 142
payout: 14.308
---

Probably because the Python SDK is very old - and currently not maintained any more. The pip3 list shows the steem version is  0.18.95.

![image.png](https://cdn.steemitimages.com/DQmQXGHUXeYAVTfLSCeFH9sJyRDYE3NPkwfEHHyzaXTeEnN/image.png)

> Traceback (most recent call last):
  File "/var/www/steem/auto_transfer.py", line 16, in module
    account = Account(id, steemd_instance=steem)
  File "/usr/local/lib/python3.10/dist-packages/steem/account.py", line 32, in __init__
    self.refresh()
  File "/usr/local/lib/python3.10/dist-packages/steem/account.py", line 35, in refresh
    account = self.steemd.get_account(self.name)
  File "/usr/local/lib/python3.10/dist-packages/steem/steemd.py", line 158, in get_account
    return first(self.exec('get_accounts', [account]))
  File "/usr/local/lib/python3.10/dist-packages/steembase/http_client.py", line 189, in exec
    return self._return(
  File "/usr/local/lib/python3.10/dist-packages/steembase/http_client.py", line 213, in _return
    raise RPCError(error_message)
steembase.exceptions.RPCError: Assert Exception:v.size() == 2: method specification invalid. Should be api.method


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
