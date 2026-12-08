---
type: post
author: justyy
permlink: fixed-exchange-rate-formatting-showing-on-steem2eth-swap
title: Fixed Exchange Rate Formatting Showing on Steem2ETH Swap
category: witness-category
tags: [witness-category, witness, steem, steem2eth, steemyy, steemit, steemitdev, php]
created: '2024-01-24T10:45:48Z'
updated: '2024-01-24T10:45:48Z'
url: /witness-category/@justyy/fixed-exchange-rate-formatting-showing-on-steem2eth-swap
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSpgRDJsUFPVqADXgKTmVVeYN4ekWsjeUkHVx1ReiNCvX/image.png
children: 0
votes: 320
payout: 29.46
---

The [Steem2ETH Swap](https://steemyy.com/steem2eth.php) showed a IEEE float format in the exchange rate column:

![image.png](https://cdn.steemitimages.com/DQmSpgRDJsUFPVqADXgKTmVVeYN4ekWsjeUkHVx1ReiNCvX/image.png)

![1706092810881.jpg](https://cdn.steemitimages.com/DQmbhUGXuQgBeS1ixfKMPMBAiMH9eRTkfikEeDwiPxxVem2/1706092810881.jpg)

which I have identified as a problem in using `round()` function. And I've fixed it by using:

```php
sprintf("%.10f",$row['rate'])
```

It works perfectly:
![image.png](https://cdn.steemitimages.com/DQmSd22wss2dmgykV3N6E4CeXgLE2w8LHHpcx3fWUgTqvLa/image.png)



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
