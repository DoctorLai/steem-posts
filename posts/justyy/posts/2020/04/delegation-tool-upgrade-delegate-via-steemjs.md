---
type: post
author: justyy
permlink: delegation-tool-upgrade-delegate-via-steemjs
title: 'Delegation Tool Upgrade: Delegate via SteemJs'
category: steem
tags: [steem, steem-tools, whalepower, steemdev, witness-category, delegation, software-development, steemjs]
created: '2020-04-03T19:20:12Z'
updated: '2020-04-10T11:36:06Z'
url: /steem/@justyy/delegation-tool-upgrade-delegate-via-steemjs
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcdRdHMnqdHJHCzcc3THHT2w9UB9659emh7jXJ3F4P5Q6/image.png
children: 11
votes: 109
payout: 12.219
---

Previously, the SP Delegation Tool I developed is only a simple tool that collects data in a simple form and redirects to SteemConnect.

My friends told me that the SteemConnect is blocked in China, some others told me that the SteemConnect is not user-friendly with too many buttons flowing between pages.

Thus, I have provided another way to delegate - via SteemJS.


![image.png](https://cdn.steemitimages.com/DQmcdRdHMnqdHJHCzcc3THHT2w9UB9659emh7jXJ3F4P5Q6/image.png)


**Tool: https://steemyy.com/sp-delegate-form/**
**Also available in Chinese: https://steemyy.com/delegate-form/**

Basically, The Core SteemJs code to broadcast a delegation is:

```
steem.broadcast.delegateVestingShares(ActiveKey, delegator, delegatee, amount + " VESTS", function(err, result) {
  if (err) {
      log(err);        
  } else {
      log("Successful!", result);
  }
}); 
```

## How to use?
1. Enter Delegator ID (Who you are)
2. Enter Delegatee ID (Who you want to delegate SP/Vests to?)
3. Amount (0 to undelegate)
4. Unit (SP or VESTS): if entered SP, it will automatically be converted to VESTS
5. Active Key (safe to use it in your browser)
6. Click the Button
7. Wait for the confirmed message.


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
