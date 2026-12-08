---
type: post
author: justyy
permlink: introducing-the-witness-voting-tool
title: Introducing the Witness Voting Tool
category: steem
tags: [steem, programming, steem-tools, whalepower, steemdev, witness-category, software-development, steemjs]
created: '2020-04-04T13:18:12Z'
updated: '2020-04-10T11:36:27Z'
url: /steem/@justyy/introducing-the-witness-voting-tool
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeCxrSt5Bd5nWnmyXs9abgMfmVT5ao1R5i77p1sXsM4rr/image.png
children: 33
votes: 197
payout: 16.06
---

With lots of happening, I am just keen in making mini-tools. Here is another one:

**https://steemyy.com/witness-voting/**

![image.png](https://cdn.steemitimages.com/DQmeCxrSt5Bd5nWnmyXs9abgMfmVT5ao1R5i77p1sXsM4rr/image.png)

## What you can do in this tool?
1. cast a witness vote (approve)
2. cast a witness un-vote (unapprove)
3. set a proxy
4. clear a proxy.

You can do this by redirect to SteemConnect, or if you prefer, you can broadcast the action via SteemJs - which you will need to enter active key once (pretty safe, as the key will not go anywhere else).

If you choose the SteemJs method, you will need also your account ID.

The tool is also available in Chinese: **https://steemyy.com/voting-witness/**

The Core SteemJs code to broadcast a Witness Vote is:

```
// approve = 1, unapprove = 0
steem.broadcast.accountWitnessVote(ActiveKey, YourAccount, Witness, approve, function(err, result) {
  if (err) {
      log(err);        
  } else {
      log("Successful!", result);
  }
}); 
```

and to broadcast a Witness Proxy is:

```
steem.broadcast.accountWitnessProxy(ActiveKey, YourAccount, WitnessProxy, function(err, result) {
  if (err) {
      log(err);        
  } else {
      log("Successful!", result);
  }
}); 
```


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
