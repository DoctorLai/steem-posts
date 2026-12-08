---
type: post
author: justyy
permlink: steem-load-balancer-investigation-of-invalid-request
title: 'Steem Load Balancer: Investigation of Invalid Request'
category: steem
tags: [steem, steemit, steemitdev, api, loadbalancer, bug, programming, debug]
created: '2025-04-13T11:12:03Z'
updated: '2025-04-13T11:12:03Z'
url: /steem/@justyy/steem-load-balancer-investigation-of-invalid-request
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVX7G3n6hnwEEhMJhrzma5u9tN2NWKwPkKBVEtWwSqf4H/image.png
children: 0
votes: 141
payout: 24.318
---

I've come across this bug - which I need to spend some time debugging:

> curl -s -X POST --data '{"jsonrpc":"2.0", "method":"condenser_api.get_account_count", "params":[], "id":1}' https:/
/api.steemyy.com | jq
{
  "jsonrpc": "2.0",
  "id": null,
  "error": {
    "code": -32600,
    "message": "Invalid Request",
    "data": {
      "error_id": "99d35fc4-804e-49a1-9613-98b4a9cdc0ec",
      "jussi_request_id": "001102709905755570"
    }
  }
}

It seems it only affects some APIs. Please bear with me. Thanks

Repo: https://github.com/DoctorLai/steem-load-balancer


![image.png](https://cdn.steemitimages.com/DQmVX7G3n6hnwEEhMJhrzma5u9tN2NWKwPkKBVEtWwSqf4H/image.png)


<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li><B>You can rent Steem Power via <a href="https://steemyy.com/rent-sp.php" rel="noopener" target="_blank">rentsp</a>!</B></li>
<li>You can swap the TRON:TRX/USDT/USDD to STEEM via <a href="https://steemyy.com/tron2steem.php" rel="noopener" target="_blank">tron2steem</a>!</li>
<li>You can swap the STEEM/SBD to SUI via <a href="https://steemyy.com/steem2sui.php" rel="noopener" target="_blank">steem2sui</a>!</li>
<li>You can swap the STEEM/SBD to SOL (Solana) via <a href="https://steemyy.com/steem2sol.php" rel="noopener" target="_blank">steem2sol</a>!</li>
<li>You can swap the STEEM/SBD to ETH (Ethereum) via <a href="https://steemyy.com/steem2eth.php" rel="noopener" target="_blank">steem2eth</a>!</li>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
<li><a href="https://steemyy.com/block.php">Steem Block Explorer</a></li>
<li>ChatGPT/Steem Integration: <a href="https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/">You can type !ask command to invoke ChatGPT</a></li>
<li><a href="https://steemyy.com/witness-ranking/">Steem Witness Table and API</a></li>
<li>Other <a href="https://steemyy.com/list-of-tools.php">Steem Tools</a></li>
</ul>
