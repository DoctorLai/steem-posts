---
type: post
author: justyy
permlink: proxy-and-load-balancer-node-updates
title: Proxy and Load Balancer Node Updates
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemdev, blog, steem-servers]
created: '2022-04-20T15:28:57Z'
updated: '2022-04-20T15:36:33Z'
url: /hive-102132/@justyy/proxy-and-load-balancer-node-updates
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUyib4NUVvGvSDqVEx4kwyXxRvYqd1n6goGjuEgoZbr14/image.png
children: 0
votes: 94
payout: 36.878
---

![image.png](https://cdn.steemitimages.com/DQmUyib4NUVvGvSDqVEx4kwyXxRvYqd1n6goGjuEgoZbr14/image.png)

Currently, I maintain two load balancer nodes and one proxy node for Steem Blockchain. I have stopped another two Load Balancer Nodes (on AWS Lambda) because of the unreasonable costs.

Proxy/Load Balancer Nodes are not real Steem RPC/API Nodes. The purpose is to forward (always) the requests to a healthy one(s), in order to minimize the api failure rate.

# Proxy Node
The Steem Proxy Node: https://steemyy.com/node/
### How it works?
1. the proxy server receives the request
2. the proxy server randomly picks a server that is healthy - if not, then try next one
3. the proxy server forwards the request
4. if all servers are exhausted, return 503

This server has rate-limitor in place - please contact me @justyy if you would like to use more. The Proxy Node does not add much overhead comparing to Load Balancer Nodes (mentioned below).

The proxy node will always forward the request to a healthy node.

# Load Balancer Nodes
The Cloudflare Worker Load Balancer: https://steem.justyy.workers.dev/
The Azure Function Load Balancer: https://justyy.azurewebsites.net/api/steem/

### How it works?
1. the Load Balancer Node receives the request
2. the Load Balancer sends a ping to all the servers in the list
3. the fastest one (and of course healthy) gets to serve the request.

The Load Balancers are serverless, and currently there is no rate limit.

As there is a first ping/healthy call, the load balancer may introduce a few ms latency.

There is a chance that the healthy node may be down right after the initial health check.

On the GET, all the servers show additional information - with this update, the API shows the list of all "good" candidate Steem RPC/API nodes (comment if you find nodes missing from the list) - A candidate node should be on its own and not just redirecting all traffic to other nodes.

![image.png](https://cdn.steemitimages.com/DQmPMP9oy8ubBEseNFueGVfrrjP5paBcdHBBYPjrkEKQzxa/image.png)

### Further reading
- [Tutorial: How to Set Up a API Load Balancer by Using CloudFlare Worker?](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/)
- [Develop a Load Balancer using AWS Lambda](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/)

@steemcurator01
@steemcurator02

<hr/>

## Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg

1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
