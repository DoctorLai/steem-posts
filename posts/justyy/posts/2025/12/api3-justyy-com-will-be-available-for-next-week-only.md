---
type: post
author: justyy
permlink: api3-justyy-com-will-be-available-for-next-week-only
title: api3.justyy.com will be available for next week only
category: hive-102132
tags: [hive-102132, steemd, steemit, steemitdev, migration, blog, dev, jussi]
created: '2025-12-13T11:10:33Z'
updated: '2025-12-13T11:10:33Z'
url: /hive-102132/@justyy/api3-justyy-com-will-be-available-for-next-week-only
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXYpwGkdDjthrqyVqWyRG7a3AqP6JarqHkz9UNaziQa5B/image.png
children: 1
votes: 154
payout: 21.445
---

I am in the process of migrating api.justyy.com but not an easy task. After a few day of work, I've finally made the test endpoint api3.justyy.com available. It will be temperarly used until next week when the migration will be completed.

![image.png](https://cdn.steemitimages.com/DQmXYpwGkdDjthrqyVqWyRG7a3AqP6JarqHkz9UNaziQa5B/image.png)


![image.png](https://cdn.steemitimages.com/DQmRWym9XvwRon22Ewmghh74b9rg1VVx3x1p3Asv3gtFoaC/image.png)


I've scheduled the following trigger to update the `jussi_num` every minute.

```
#!/bin/bash

nodes=(
    "api.justyy.com"
    "api2.justyy.com"
    "api3.justyy.com"
)

for node in "${nodes[@]}"; do
    echo "Checking node: $node"
    curl -s -d '{"id":0,"jsonrpc":"2.0","method":"call","params":["database_api","get_dynamic_global_properties",[]]}' "https://$node" | jq .
    echo -e "\n"
done
```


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
