---
type: post
author: justyy
permlink: steem-load-balancer-image-uploaded-to-docker-hub
title: 'Steem Load Balancer: Image Uploaded to Docker Hub'
category: steem
tags: [steem, crypto, loadbalancer, github, opensource, docker, image, blog]
created: '2025-03-29T23:07:57Z'
updated: '2025-03-29T23:07:57Z'
url: /steem/@justyy/steem-load-balancer-image-uploaded-to-docker-hub
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVAGEtUg9MW3ZgmjBGjHVaaQiFCnvTHikyuPHjmEz9Vqy/image.png
children: 0
votes: 121
payout: 53.351
---

I've uploaded a pre-built image to docker hub:

![image.png](https://cdn.steemitimages.com/DQmVAGEtUg9MW3ZgmjBGjHVaaQiFCnvTHikyuPHjmEz9Vqy/image.png)

And pushed a commit to README: https://github.com/DoctorLai/steem-load-balancer/pull/11/files

![image.png](https://cdn.steemitimages.com/DQmXPzFs1fcRnp7ZcgS63kdEMPWJY7mGXW95eircD2rMfS4/image.png)


A latest image has been built and store at docker hub, so you can do:

```bash
docker pull justyy/steem-load-balancer:latest
```

Then:

```bash
# Run the steem load balancer node with restart policy
HOST_PORT=443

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

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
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
