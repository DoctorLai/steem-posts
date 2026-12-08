---
type: post
author: justyy
permlink: devops-send-alerts-when-your-server-hdd-usage-is-above-threshold
title: 'Devops: Send Alerts when Your Server HDD Usage is above Threshold'
category: blog
tags: [blog, crontab, alert, programming, devops]
created: '2024-05-16T10:22:06Z'
updated: '2024-05-16T10:22:06Z'
url: /blog/@justyy/devops-send-alerts-when-your-server-hdd-usage-is-above-threshold
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRrfX5wTnH7GoXkbFXTiiv9cehC9q22KiGu6iBt2DA9sh/image.png
children: 3
votes: 108
payout: 32.29
---

![image.png](https://cdn.steemitimages.com/DQmRrfX5wTnH7GoXkbFXTiiv9cehC9q22KiGu6iBt2DA9sh/image.png)

```bash
#!/bin/bash

usage=`df -h / | tail -1 | awk '{print $5}'`
usage=${usage%?}

threshold=80

if [[ $usage -gt $threshold ]]; then
    echo "Diskspace: $usage% Exceeding $threshold%"
    ## send email "Your Server $(echo $HOSTNAME) Diskspace: $usage% Exceeding $threshold% $(date)"
    exit 1
else
    echo "Diskspace: $usage%"
    exit 0
fi
```

Put it in Crontab and schedule it run daily.

See [this post](https://helloacm.com/alarming-on-high-disk-usage-using-bash-awk-crontab-job/)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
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
