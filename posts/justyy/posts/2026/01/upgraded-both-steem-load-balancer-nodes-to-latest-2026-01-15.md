---
type: post
author: justyy
permlink: upgraded-both-steem-load-balancer-nodes-to-latest-2026-01-15
title: Upgraded both Steem Load Balancer Nodes to Latest (2026-01-15)
category: steem
tags: [steem, loadbalancer, steemit, steemitdev, devops, dev, blog, headers]
created: '2026-01-15T21:47:27Z'
updated: '2026-01-15T21:47:27Z'
url: /steem/@justyy/upgraded-both-steem-load-balancer-nodes-to-latest-2026-01-15
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmave5u8LiDx5jUUSu2RqayxmJLzspRMrB321sY8fLTfM3/image.png
children: 1
votes: 124
payout: 20.152
---

## Passing headers to downstream
Latest PR merged: [Passing headers to downstream](https://github.com/DoctorLai/steem-load-balancer/pull/54)
Docker hub image updated: https://hub.docker.com/r/justyy/steem-load-balancer/tags

![image.png](https://cdn.steemitimages.com/DQmave5u8LiDx5jUUSu2RqayxmJLzspRMrB321sY8fLTfM3/image.png)

## Quick start to setup a Steem Load Balancer Node
### Setup SSL
Assuming you have SSL certificates. You can get one via https://github.com/acmesh-official/acme.sh

### Pull the Image
```
docker pull justyy/steem-load-balancer
```

### Create config.yaml
```yaml
nodes:
  - "https://api2.justyy.com"
  - "https://api.justyy.com"
  - "https://api.steemit.com"
  - "https://api.steemitdev.com"
  - "https://api.pennsif.net"
  - "https://api.moecki.online"
  - "https://steemapi.boylikegirl.club"
rateLimit:
  windowMs: 10000
  maxRequests: 600
headers:
  "https://api.justyy.com":
    "X-Edge-Key": "${X_EDGE_KEY}"
  "https://api2.justyy.com":
    "X-Edge-Key": "${X_EDGE_KEY}"
version: "${STEEM_LB_VERSION}"
max_age: 3
logging: true
max_payload_size: "5mb"
max_jussi_number_diff: 500
min_blockchain_version: "0.23.0"
logging_max_body_len: 100
retry_count: 3
user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
sslCertPath: "${SSL_CERT_PATH}"
sslKeyPath: "${SSL_KEY_PATH}"
rejectUnauthorized: false
timeout: 2000
port: 9091
plimit: 5
cache:
  enabled: true
  ttl: 3
debug: false
firstK: 2
strategy: "max_jussi_number"  # options: first, random, max_jussi_number, latest_version
```

### Create start.sh
```bash
#!/bin/bash
#
STEEM_LB_PORT=443
RETRY_COUNT=3

### change the following as needed
SSL_CERT_PATH=/root/.acme.sh/steem.justyy.com_ecc/fullchain.cer
SSL_KEY_PATH=/root/.acme.sh/steem.justyy.com_ecc/steem.justyy.com.key
X_EDGE_KEY=SECRET_KEY
STEEM_LB_VERSION=`date +%F`

docker stop steem-load-balancer || true
docker rm steem-load-balancer || true

docker run \
    -e NODE_ENV=production \
    -e SSL_CERT_PATH=$SSL_CERT_PATH \
    -e SSL_KEY_PATH=$SSL_KEY_PATH \
    -e STEEM_LB_VERSION=$STEEM_LB_VERSION \
    -e X_EDGE_KEY=$X_EDGE_KEY \
    --name steem-load-balancer \
    --restart on-failure:$RETRY_COUNT \
    -p $STEEM_LB_PORT:9091 \
    -v /root/.acme.sh/:/root/.acme.sh/ \
    -v `pwd`/config.yaml:/app/config.yaml \
    justyy/steem-load-balancer:latest
```

### Run
```bash
chmod +x start.sh
./start.sh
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
