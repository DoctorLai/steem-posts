---
type: post
author: justyy
permlink: infura-api-changed-to-credit-based-subscription
title: Infura API changed to Credit-based Subscription
category: blog
tags: [blog, eth, steem2eth, infura, api, programming, steemit, steem]
created: '2024-09-17T09:17:36Z'
updated: '2024-09-17T09:17:36Z'
url: /blog/@justyy/infura-api-changed-to-credit-based-subscription
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRKWna8MqBwLQBVvNVJjfbLEa9GvXdx8FqNbdbHwZB5sQ/image.png
children: 0
votes: 119
payout: 32.553
---

I am using Infura API in [steem2eth swap](https://steemyy.com/steem2eth.php), but only in the last bit - to send the ETH over to another address.

Recently, the Infura API has changed to credit-based subscription - so for now, I think a Free Plan would work. I've also used the [alchemy](https://steemyy.com/out/alchemy) and Lava API, so the code looks like something like this - to improve the reliability and avoid [Single Point of Failure](https://helloacm.com/avoid-single-point-of-failures-by-introducing-multiple-master-backup-reader-node-on-steem-bot-applications/)

```js
const getBlockNumber = async() => {
    let result = await getBlockNumber_Alchemy();
    if (result != null) {
        return result;
    }
    result = await getBlockNumber_Lava();
    if (result != null) {
        return result;
    }
    result = await getBlockNumber_Infrua();
    if (result != null) {
        return result;
    }
    return null;
}
```

![image.png](https://cdn.steemitimages.com/DQmRKWna8MqBwLQBVvNVJjfbLEa9GvXdx8FqNbdbHwZB5sQ/image.png)

![image.png](https://cdn.steemitimages.com/DQmVn44esw5LLk7UKe9JuEFmG7sGWpKKLD82T846Jta6wAz/image.png)

![unnamed.png](https://cdn.steemitimages.com/DQmZM8ZbQ6JoCisfkJQCaaDZwnbkbRx51cszDcdy8onwt2b/unnamed.png)


![image.png](https://cdn.steemitimages.com/DQmduFJv3g4zYkFmBxUkWxTGowHVPKZZEZ4TFoRkzzQEp2b/image.png)

![image.png](https://cdn.steemitimages.com/DQmPTZUVQpWiwJApgSYS3R1fmMY9A9rRyAc7sFBTrvE8vGp/image.png)

![image.png](https://cdn.steemitimages.com/DQmSe5aFd7Wq3j5uDfuPa1xKmB8RkETUH1FQ1Yj1TL7H2Cq/image.png)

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
