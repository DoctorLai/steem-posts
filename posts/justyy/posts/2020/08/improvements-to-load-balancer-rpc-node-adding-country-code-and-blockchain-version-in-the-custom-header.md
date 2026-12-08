---
type: post
author: justyy
permlink: improvements-to-load-balancer-rpc-node-adding-country-code-and-blockchain-version-in-the-custom-header
title: 'Improvements to Load Balancer RPC Node: Adding Country Code and Blockchain Version in the Custom Header'
category: wherein
tags: [wherein, wherein-daka, witness-category, whalepower, steem, steemdev, upmefund, palnet]
created: '2020-08-05T18:19:18Z'
updated: '2020-08-05T18:22:51Z'
url: /wherein/@justyy/improvements-to-load-balancer-rpc-node-adding-country-code-and-blockchain-version-in-the-custom-header
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcWQZiP8BJYBgJ6dX1HuDXK9Wr8eELq1A5ZhMmR6eBUrS/image.png
children: 3
votes: 140
payout: 18.534
---

The Load Balancer RPC Node: https://steem.justyy.workers.dev acts as a proxy - which stand between the client (you) and a few list of the RPC nodes. It will forward your request to whoever qualifies (alive and shorter pings).


![image.png](https://cdn.steemitimages.com/DQmcWQZiP8BJYBgJ6dX1HuDXK9Wr8eELq1A5ZhMmR6eBUrS/image.png)


To see a list of RPC nodes available for STEEM blockchain: [https://steemyy.com/node-status.php](https://steemyy.com/node-status.php)

Currently, the list of candidate RPC nodes are:

"https://api.justyy.com", (@justyy)
"https://api.steemit.com", (@steemit)
"https://api.steemitdev.com", (@steemit)
"https://api.steem.fans", (@ety001)
"https://steem.61bts.com" (@ety001)

We can add more nodes to it however, as per Cloudflare worker's limit, only maximum 6 requests (pings) will be sent, therefore, adding more nodes will actually degrade the performance - as the additional requests will be queued and this increase the overall latency.

Previously, I have added the *Origin* custom header which indicates the final RPC server that serves your request. With this update, I have also added the *Country* code - which is the server place of the Load Balancer (serveless worker). This isn't much useful at the moment, but consider in the future, we have more RPC nodes globally in each regions, we can have a list of candidate nodes for each region respectively - which will greatly improve the users experience.

Also, the Blockchain version data is returned in Custom Header *version*. So you know the version number of the RPC node that serves you - however this is counted as an additional call, which will slightly increase the latency.


![image.png](https://cdn.steemitimages.com/DQmbox8uqKzwxv5XXKLZnuMRczYwhHWfzjCksGS2KAMkfwo/image.png)


<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
*[Computing & Technology](https://helloacm.com/)*

If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
