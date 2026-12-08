---
type: post
author: justyy
permlink: added-a-bash-script-crontab-to-check-steem-container-running
title: Added a BASH Script (Crontab) to Check STEEM Container Running
category: hive-102132
tags: [hive-102132, steem, steemd, steemitdev, steemit, steemtools, bash, container]
created: '2025-06-22T10:35:24Z'
updated: '2025-06-22T10:35:24Z'
url: /hive-102132/@justyy/added-a-bash-script-crontab-to-check-steem-container-running
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdyCQYp1uNQkF6srT1KkCH4F7koR9h6qmjsDF3G3FXYQi/image.png
children: 1
votes: 169
payout: 19.467
---

I've running 5 steemd nodes  - including two RPC nodes: api.justyy.com and api2.justyy.com

Sometimes the node crashed but I didn't notice for a long time. I then added a simple script that will be executed every 10 minutes in [crontab](https://helloacm.com/alarming-on-high-disk-usage-using-bash-awk-crontab-job/).

```bash
#!/bin/bash

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
  echo "Docker is not installed. Please install Docker to run this script."
  exit 2
fi

# check if steem container is running
container_name="steem"
exist=$(docker ps | grep $container_name | wc -l)
if [ "$exist" -eq 0 ]; then
  echo "$container_name container is not running."
  ## send email using php /var/www/mail.php
  msg="Steem container is not running on $(hostname) at $(date)."
  ### TO ADD: send email here.....
  exit 1
else
  echo "$container_name container is running."
  exit 0
fi
```


![image.png](https://cdn.steemitimages.com/DQmdyCQYp1uNQkF6srT1KkCH4F7koR9h6qmjsDF3G3FXYQi/image.png)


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
