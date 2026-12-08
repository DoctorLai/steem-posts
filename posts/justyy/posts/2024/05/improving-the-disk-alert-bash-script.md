---
type: post
author: justyy
permlink: improving-the-disk-alert-bash-script
title: Improving the Disk Alert BASH Script
category: blog
tags: [blog, crontab, alert, programming, devops]
created: '2024-05-29T09:59:51Z'
updated: '2024-05-29T09:59:51Z'
url: /blog/@justyy/improving-the-disk-alert-bash-script
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSjAQCitUFccNZESq9qtd1ivdyo5AZZUS8j8cPF1dFCkA/image.png
children: 3
votes: 123
payout: 31.311
---

A few days ago, I shared the [BASH script to alert the high usage](https://steemit.com/blog/@justyy/devops-send-alerts-when-your-server-hdd-usage-is-above-threshold) of Disk at server. I am slightly adding a usage in GB so that you know the exact amount of HDD apart from the disk percentage.

```bash
#!/bin/bash

usage=`df -h / | tail -1 | awk '{print $5}'`
usage=${usage%?}
remaining=`df -h / | tail -1 | awk '{print $4}'`

threshold=95

if [[ $usage -gt $threshold ]]; then
    echo "Diskspace: $usage% (Remaining $remaining) Exceeding $threshold%"
    php /var/www/mail.php "Your Server $(echo $HOSTNAME) Diskspace: $usage% (Remaining $remaining) Exceeding $threshold% $(date)"
    exit 1
else
    echo "Diskspace: $usage% - Remaining $remaining"
    exit 0
fi
```

![image.png](https://cdn.steemitimages.com/DQmSjAQCitUFccNZESq9qtd1ivdyo5AZZUS8j8cPF1dFCkA/image.png)

![image.png](https://cdn.steemitimages.com/DQmWh4j91EjzyWLtr2yV48iZCkkYFnMQudxueAR7pVhoP2h/image.png)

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
