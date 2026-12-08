---
type: post
author: justyy
permlink: changing-the-load-balancing-algorithm-to-selecting-the-node-among-k-fastest-nodes-that-has-the-max-jusi-number
title: Changing the load balancing algorithm to selecting the node (among k fastest nodes) that has the max jusi number
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, dev, devops]
created: '2025-10-17T15:05:33Z'
updated: '2025-10-17T15:05:33Z'
url: /hive-102132/@justyy/changing-the-load-balancing-algorithm-to-selecting-the-node-among-k-fastest-nodes-that-has-the-max-jusi-number
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQZu4iLtYJz7hiTkXwWQVNcecrGiuga64SK96pFMLNc7V/image.png
children: 0
votes: 111
payout: 23.701
---

Changing the [load balancing](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) algorithm to selecting the node (among k fastest nodes) that has the max jusi number : https://github.com/DoctorLai/steem-load-balancer/pull/41

The node first checks whether a previously selected node is still valid (i.e., the cached entry hasn’t expired). If it is valid, the request is directly forwarded to that node. Otherwise, the system sends a get_version request to the candidate nodes listed in config.nodes. Among the first config.firstK nodes (default: 1), the node with the highest jussi_num value is selected, cached, and used for subsequent requests.


![image.png](https://cdn.steemitimages.com/DQmQZu4iLtYJz7hiTkXwWQVNcecrGiuga64SK96pFMLNc7V/image.png)


PR: Refactor and Add another test when k < 0  https://github.com/DoctorLai/steem-load-balancer/pull/42
PR: Return the max jussi_num node from firstK https://github.com/DoctorLai/steem-load-balancer/pull/41


![image.png](https://cdn.steemitimages.com/DQmaTUGCf6kUjFoDMSyot6iKGmD1UdSKdUQr7smFYGV4Ngq/image.png)


Latest image has been updated to docker hub https://hub.docker.com/r/justyy/steem-load-balancer/tags

<blockquote>
async function firstKFulfilled(promises, k) {
  return new Promise((resolve) => {
    const fulfilled = [];
    let settledCount = 0;
    const total = promises.length;

    if (k <= 0) return resolve([]);
    if (total === 0) return resolve([]);

    promises.forEach((p) => {
      Promise.resolve(p)
        .then((value) => {
          fulfilled.push(value);
          if (fulfilled.length === k) {
            resolve(fulfilled); // early resolve once k succeeded
          }
        })
        .catch(() => {})
        .finally(() => {
          settledCount++;
          // if everything has settled and we never reached k
          if (settledCount === total && fulfilled.length < k) {
            resolve(fulfilled);
          }
        });
    });
  });
}
</blockquote>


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
