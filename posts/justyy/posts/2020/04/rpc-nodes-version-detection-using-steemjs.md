---
type: post
author: justyy
permlink: rpc-nodes-version-detection-using-steemjs
title: RPC Nodes Version Detection using SteemJs
category: programming
tags: [programming, whalepower, witness-category, witness, steemjs, steem-tool, sct]
created: '2020-04-01T02:11:15Z'
updated: '2020-04-10T11:35:48Z'
url: /programming/@justyy/rpc-nodes-version-detection-using-steemjs
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeEfkerw5oTwbobUiccPHFPC1XyGrxMCB7Mt3HAUeFjZK/image.png
children: 14
votes: 144
payout: 0
---

Using SteemJS, we can easily detect the version of a Node:

```
steem.api.setOptions({url: "https://api.steemit.com"});
steem.api.getVersion(function(err, data) {
    log(err, data);
});
```

This will output something like this:

```
null
{"blockchain_version":"0.22.1","steem_revision":"53392cc31f011f9a8def8dfffff78dbab17ebf2e","fc_revision":"53392cc31f011f9a8def8dfffff78dbab17ebf2e"}
```

SteemJS <a href="https://steemyy.com/steemjs/?s=steem.api.setOptions(%7Burl%3A%20%22https%3A%2F%2Fapi.steemit.com%22%7D)%3B%0D%0Asteem.api.getVersion(function(err%2C%20data)%20%7B%0D%0A%20%20%20%20log(err%2C%20data)%3B%0D%0A%7D)%3B">Playground</a> here.

Now, it has been integrated into the page:


![image.png](https://cdn.steemitimages.com/DQmeEfkerw5oTwbobUiccPHFPC1XyGrxMCB7Mt3HAUeFjZK/image.png)

You can view the status of the nodes at: https://steemyy.com/
If a node is missing, please do let me know, thanks!


------------

I hope this helps!

**Steem On!~**

------------------

If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy

### Visit me at:  [https://steemyy.com](https://steemyy.com)
