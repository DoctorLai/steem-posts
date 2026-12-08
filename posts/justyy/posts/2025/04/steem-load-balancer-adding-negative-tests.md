---
type: post
author: justyy
permlink: steem-load-balancer-adding-negative-tests
title: 'Steem Load Balancer: Adding Negative Tests'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, loadbalancer, programming]
created: '2025-04-18T10:04:51Z'
updated: '2025-04-18T10:04:51Z'
url: /hive-102132/@justyy/steem-load-balancer-adding-negative-tests
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVjKz9AxmMy3mfRP7sdTMUUAuTdbx89b1kd8NLxN6WjiR/image.png
children: 0
votes: 208
payout: 23.777
---

I've pushed a [commit](https://github.com/DoctorLai/steem-load-balancer/commit/23f8e47ee4174a74c75219f6e8dc7ef652eac824) to add some negative tests:

```bash
## This tests the load balancer by sending a GET request with header to the server and checking the response
## which should be a 500 error because all requests should be failed: No valid node found
## curl -s -H "Content-type:application/json" https://api.steemyy.com | jq
send_a_get_request_header_when_all_nodes_are_down() {
    ## send a GET request
    ## curl -s https://api.steemyy.com | jq 
    resp_status_code=$(curl -m 5 -o /dev/null -s -w "%{http_code}\n" http://127.0.0.1:443/)

    if [ "$resp_status_code" != "500" ]; then
        echo "send_a_get_request_header failed with http response code: $resp_status_code"
        return 1
    fi
    echo "send_a_get_request_header_when_all_nodes_are_down passed! (response code: $resp_status_code)"
    return 0
}
```

You can now supply a config in `./run.sh` for example:


![image.png](https://cdn.steemitimages.com/DQmVjKz9AxmMy3mfRP7sdTMUUAuTdbx89b1kd8NLxN6WjiR/image.png)

I've also pushed a latest image to `justyy/steem-load-balancer:latest` so you can do:

```bash
docker pull justyy/steem-load-balancer:latest

HOST_PORT=443
RETRY_COUNT=3

docker run \
    -e NODE_ENV=production \
    -e SSL_CERT_PATH=$SSL_CERT_PATH \
    -e SSL_KEY_PATH=$SSL_KEY_PATH \
    --name steem-load-balancer \
    --restart on-failure:$RETRY_COUNT \
    -p $HOST_PORT:8080 \
    -v /root/.acme.sh/:/root/.acme.sh/ \
    justyy/steem-load-balancer:latest
```

The two load balancers are now updated with the latest software:
- https://steem.justyy.com (USA)
- https://api.steemyy.com (London)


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
