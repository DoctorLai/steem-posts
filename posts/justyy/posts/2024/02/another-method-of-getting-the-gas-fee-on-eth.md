---
type: post
author: justyy
permlink: another-method-of-getting-the-gas-fee-on-eth
title: Another method of getting the gas fee on ETH
category: blog
tags: [blog, crypto, steem2eth, api, eth, gas, steem, steemitdev]
created: '2024-02-10T09:45:18Z'
updated: '2024-02-10T09:45:18Z'
url: /blog/@justyy/another-method-of-getting-the-gas-fee-on-eth
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeULjYZyiTceiD8RaqJucovo2KT4mqvNVfSTn4mtAbWro/image.png
children: 3
votes: 350
payout: 31.837
---

I am currently checking different approaches to get the gas fee on ETH, because from 14/Feb/2024, the infrua API has a [rate limit](https://helloacm.com/protect-the-blockchain-or-the-dapp-from-ddos-by-rate-limiting/) of 10 requests per second, and previous methods may be impacted.

![image.png](https://cdn.steemitimages.com/DQmeULjYZyiTceiD8RaqJucovo2KT4mqvNVfSTn4mtAbWro/image.png)

<pre lang=js>
const getGasPrice = async () => {

    const body = {
        jsonrpc: "2.0",
        method: "eth_gasPrice",
        params: [],
        id: 1
    };

    try {
        const response = await fetch(MAIN_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        const data = await response.json();
        const wei = parseInt(data.result, 16); // Convert hex to decimal
        const gwei = wei / 1e9; // Convert wei to gwei

        return {
            wei: wei,
            gwei: gwei,
        };
    } catch (error) {
        console.error('Error fetching gas price:', error);
        return null;
    }
};
</pre>

See [all methods of getting ETH gas fee](https://helloacm.com/how-to-get-the-gas-price-and-gas-fee-on-ethereum-blockchain/)


From 14/Feb, the [Steem2ETH](https://steemyy.com/steem2eth.php) may be impacted, but I'll find out how to resolve this.

![image.png](https://cdn.steemitimages.com/DQmasZtTJW5Y1Q2HVSE5de5GJSR6fzBYNQPy8bTvGdhTzJC/image.png)


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
