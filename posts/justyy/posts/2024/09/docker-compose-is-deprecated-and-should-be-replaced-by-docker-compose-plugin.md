---
type: post
author: justyy
permlink: docker-compose-is-deprecated-and-should-be-replaced-by-docker-compose-plugin
title: Docker-compose is deprecated - and should be replaced by "Docker Compose" plugin
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, jussi, devops, steemitdev, steemit]
created: '2024-09-04T11:02:27Z'
updated: '2024-09-04T11:02:27Z'
url: /hive-102132/@justyy/docker-compose-is-deprecated-and-should-be-replaced-by-docker-compose-plugin
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXcGU1LgGrSrURqHi82aBYKhoQR1MEPbvD7uAe3XnWtUC/image.png
children: 1
votes: 122
payout: 32.761
---

I 've got the new [dedicated server](https://anothervps.com/vps-database) from [colocrossing](https://justyy.com/out/colocrossing) and started to set it up. 

The OS is the latest Ubuntu 24.04 noble (I ran `do-release-upgrade` twice to upgrade from Ubuntu20.04 to 24.04)

![image.png](https://cdn.steemitimages.com/DQmXcGU1LgGrSrURqHi82aBYKhoQR1MEPbvD7uAe3XnWtUC/image.png)

I started to setup the Jussi which I ran the command `docker-compose up -d`

However, this gives error, because of the pip3 packages issues. see [this on github](https://github.com/docker/docker-py/issues/3113)

![d72554a5f11aa119af30830979cfdd5.png](https://cdn.steemitimages.com/DQmZMNQWWR5W9nyYEquGHGfcC5VYuHivVPHsdmEqqYYVAJx/d72554a5f11aa119af30830979cfdd5.png)

And in fact, the `docker-compose` is deprecated, and should be replaced by `docker compose` command which is an official plugin from [docker](https://helloacm.com/bash-function-to-install-docker/): see [the installation notes](https://docs.docker.com/compose/install/linux/#install-the-plugin-manually)

After installation, it works fine:

![c2a8f0c615d26a68fb1175c9e3fe431.png](https://cdn.steemitimages.com/DQmaJunw3x57kkwUGSywoRTHnBpRRpfsThQpqcEwiDFUExN/c2a8f0c615d26a68fb1175c9e3fe431.png)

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
