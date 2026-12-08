---
type: post
author: justyy
permlink: testing-parallel-transfer-on-steem
title: Testing Parallel Transfer on STEEM
category: steem
tags: [steem, tutorial, programming, loadbalancing]
created: '2025-10-18T11:24:30Z'
updated: '2025-10-18T11:24:30Z'
url: /steem/@justyy/testing-parallel-transfer-on-steem
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXFGYNVA5LNQ4vGJSazZQS6DRf1EtP5hLPaQZxMmfcAtm/image.png
children: 0
votes: 100
payout: 22.763
---

### Different Memo
3 transfers all from @justyy to @justyy222 with amount 0.001 STEEM but different memo

Sent to 3 RPC nodes: all succeed.
Sent to 1 RPC nodes: only 1 succeed the rest fail with "Duplicate transaction check failed"

### Same Memo
3 transfers all from @justyy to @justyy222 with amount 0.001 STEEM and same memo

Only 1 succeed the rest fail with "Duplicate transaction check failed"

In short:
- Different memos → different transaction IDs → all succeed.
- Same memo → identical transaction ID → only one accepted; others rejected as duplicates.

This confirms that the Steem blockchain ensures idempotency at the transaction level when the signed content is identical.

Here is the Python test code

```python
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from steem import Steem

id = "FROM"
target = "TO"
amount = 0.001
wif = {"active": "XXXX" }

steem_nodes = [
    "https://api2.steemyy.com",
    "https://api.justyy.com",    
    "https://api.steemit.com",
]

# --- Worker function ---
def transfer_with_node(node, target, id, amount, unit):
    try:
        s = Steem(nodes=[node], keys=wif)
        print(f"[{node}] sending {amount} {unit} from @{id} to {target}")
        tx = s.transfer(target, amount=amount, asset=unit, memo="Testing transfer with ", account=id)
        return node, tx
    except Exception as e:
        return node, str(e)

# --- Run parallel transfers ---
nodes_to_use = steem_nodes

start = time.time()
with ThreadPoolExecutor(max_workers=len(nodes_to_use)) as executor:
    futures = []
    for node in nodes_to_use:
        futures.append(executor.submit(
            transfer_with_node, node, target, id, amount, "STEEM"
        ))

    for future in as_completed(futures):
        node, result = future.result()
        print(f"[{node}] result: {result}")

print(f"Done. Total time: {time.time() - start:.2f}s")
```


![image.png](https://cdn.steemitimages.com/DQmXFGYNVA5LNQ4vGJSazZQS6DRf1EtP5hLPaQZxMmfcAtm/image.png)

## Thoughts
OK, that means that I can simplify my load-balancing logics. Just fan out the requests to multiple nodes and return the quickest response. 

But i don't want to do this because it is against the idea of [load balancing](https://helloacm.com/what-does-aws-do-with-unhealthy-instance-under-load-balancer/). Faning out requests ---> putting loads on RPC nodes.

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
