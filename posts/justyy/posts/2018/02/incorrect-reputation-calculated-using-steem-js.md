---
type: post
author: justyy
permlink: incorrect-reputation-calculated-using-steem-js
title: Incorrect Reputation Calculated using Steem Js
category: utopian-io
tags: [utopian-io, steemjs, bug]
created: '2018-02-07T20:11:21Z'
updated: '2018-02-08T23:57:00Z'
url: /utopian-io/@justyy/incorrect-reputation-calculated-using-steem-js
app: steemit/0.1
format: markdown
image: https://res.cloudinary.com/hpiynhbhq/image/upload/v1518034140/oh5z0okibghmqora6g9x.png
children: 5
votes: 83
payout: 31.12
---

Here is the code to reproduce:

```
steem.api.getAccounts(["mkt"], function(err, result) {
  if (!err) {
     console.log(result[0].reputation);
     console.log(steem.formatter.reputation(result[0].reputation));
  } 
});
```

It will output to console: 

```
10004392664120
70
```

From the steemd.com we can verify @mkt 's Reputation is:

![image.png](https://res.cloudinary.com/hpiynhbhq/image/upload/v1518034140/oh5z0okibghmqora6g9x.png)

But the correct reputation is 61 instead of 70. 

# Environment
Browser: Chrome v64
OS: Win10 64 bit

![](https://steemitimages.com/DQmPyEeD2KAGGW8iSa2KsvYMTYYuHuTNMrfV6vEeszc73Q8/image.png)


<br /><hr/><em>Posted on <a href="https://utopian.io/utopian-io/@justyy/incorrect-reputation-calculated-using-steem-js">Utopian.io -  Rewarding Open Source Contributors</a></em><hr/>
