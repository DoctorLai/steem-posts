---
type: post
author: justyy
permlink: rate-limit-for-accounthistoryapi-getaccounthistory-api-steemit-com
title: Rate Limit for account_history_api.get_account_history (api.steemit.com)
category: steemit
tags: [steemit, steem, steemitdev, crypto, api, blog, programming, curl]
created: '2023-10-19T15:35:09Z'
updated: '2023-10-19T15:35:09Z'
url: /steemit/@justyy/rate-limit-for-accounthistoryapi-getaccounthistory-api-steemit-com
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcoG76ffw2GVtLiB3WwdHtsa9PehT7buqrBNAH7KMBiJ7/image.png
children: 4
votes: 1504
payout: 29.743
---

You can test it by the following command

> for i in {1..30}; do 
    curl -s --data "{\"jsonrpc\":\"2.0\", \"method\":\"account_history_api.get_account_history\", \"params\":{\"account\": \"justyy\", \"start\":$i, \"limit\":$i}, \"id\":1}" https://api.steemit.com
done


![image.png](https://cdn.steemitimages.com/DQmcoG76ffw2GVtLiB3WwdHtsa9PehT7buqrBNAH7KMBiJ7/image.png)

You will see:

> {"jsonrpc":"2.0","error":{"id":1,"code":-32801,"message":"account_history_api.get_account_history upper limit is 20"}}

And 

> {"jsonrpc":"2.0","error":{"id":1,"code":-32801,"message":"this method is limited by 10r\/s per ip"},"id":1}

So here are the limitations:
1. the limit parameter upperbound is 20.
2. the max request speed is 10 per second per ip.

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to ETH (Ethereum) via <a href="https://steemyy.com/steem2eth.php" rel="noopener" target="_blank">steem2eth</a>!</li>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
