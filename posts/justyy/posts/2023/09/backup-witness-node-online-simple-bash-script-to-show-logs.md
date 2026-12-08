---
type: post
author: justyy
permlink: backup-witness-node-online-simple-bash-script-to-show-logs
title: Backup Witness Node Online - Simple Bash Script to Show Logs
category: witness-category
tags: [witness-category, witness, steem, bash, script, steemit, steemdev, programming]
created: '2023-09-13T22:58:24Z'
updated: '2023-09-13T22:58:24Z'
url: /witness-category/@justyy/backup-witness-node-online-simple-bash-script-to-show-logs
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWX6c6hNpKdDjMZMdyoJnXVFGiBCJmQF9jQTioJuvF4g3/image.png
children: 0
votes: 117
payout: 29.172
---

I managed to restore the backup node quickly thanks to the Backup Data provided by @ety001 https://files.steem.fans

And here is a simple script to parse the logs and print it to the console:

```bash
#!/bin/bash

docker_name=$(docker ps | tail -1 | awk '$2=="steem" {print $1}')
if [[ -z "$docker_name" ]]; then
        echo "steem container not found!"
        exit 1
fi

while :; do
       last_line=$(docker logs $docker_name | tail -1)
       handle_block=$(echo $last_line | awk '{print $3}')
       block=$(echo $last_line | awk '{print $10}')
       if [[ $handle_block=="handle_block" ]]; then
              echo $handle_block=$block
       fi
       sleep 3
done
```

The idea is to find out the running [container](https://helloacm.com/bash-function-to-install-docker/) id of the steemd, and then print the logs by filtering out the "handle_block".

So, you will see simple logs like this:


![image.png](https://cdn.steemitimages.com/DQmWX6c6hNpKdDjMZMdyoJnXVFGiBCJmQF9jQTioJuvF4g3/image.png)


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
