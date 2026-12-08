---
type: post
author: justyy
permlink: steem-load-balancer-fix-invalid-request-due-to-header-not-set
title: 'Steem Load Balancer: Fix Invalid Request due to Header Not Set'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, loadbalancer, bug, dev]
created: '2025-04-13T17:19:48Z'
updated: '2025-04-13T17:19:48Z'
url: /hive-102132/@justyy/steem-load-balancer-fix-invalid-request-due-to-header-not-set
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWfDSs26GzXwGcMEQY29LjGYEZ9cVCJy8bgid3ir7Z2JP/image.png
children: 3
votes: 119
payout: 23.49
---

Both Load Balancer Nodes for STEEM have been updated:
- https://api.steemyy.com (London, UK)
- https://steem.justyy.com (USA)

![image.png](https://cdn.steemitimages.com/DQmWfDSs26GzXwGcMEQY29LjGYEZ9cVCJy8bgid3ir7Z2JP/image.png)

Repo: https://github.com/DoctorLai/steem-load-balancer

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

It turns out when `-H "content-type:application/json"` is not set, the request body is treated as string instead of JSON. Thus, fixing it:

https://github.com/DoctorLai/steem-load-balancer/pull/18/files

I've also add this failure as tests.

```bash
## This tests the load balancer by sending a POST request to the server and checking the response
## curl -s --data '{"jsonrpc":"2.0", "method":"condenser_api.get_account_count", "params":[], "id":1}' https://api.steemyy.com | jq
send_request_condenser_api_get_account_count() {    
    resp=$(curl -k -s -m 5 --data '{"jsonrpc":"2.0", "method": "condenser_api.get_account_count", "params": [], "id":1}' http://127.0.0.1:443/)
    echo "Response: $resp"

    ## resp = {"jsonrpc":"2.0","result":1931791,"id":1}
    ## get jsonrpc, result, and id
    resp_jsonrpc=$(echo $resp | jq -r '.jsonrpc')
    resp_result=$(echo $resp | jq -r '.result')
    resp_id=$(echo $resp | jq -r '.id')

    ## check if the response is OK and the version is correct
    ## check if resp_result is a valid number
    if [ "$resp_jsonrpc" != "2.0" ] || [ "$resp_id" != "1" ] || ! [[ "$resp_result" =~ ^[0-9]+$ ]]; then
        echo "send_request_condenser_api_get_account_count failed: $resp"
        return 1
    fi
    echo "send_request_condenser_api_get_account_count passed!"
    return 0
}
```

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
