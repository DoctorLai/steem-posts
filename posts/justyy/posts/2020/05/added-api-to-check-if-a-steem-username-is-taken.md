---
type: post
author: justyy
permlink: added-api-to-check-if-a-steem-username-is-taken
title: Added API to check if a Steem UserName is taken
category: witness-category
tags: [witness-category, api, witness-update, steem-api, whalepower, programming, curl]
created: '2020-05-01T18:46:09Z'
updated: '2020-05-01T18:46:09Z'
url: /witness-category/@justyy/added-api-to-check-if-a-steem-username-is-taken
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 7
votes: 177
payout: 14.62
---

From now, you can query the API */api/steemit/account/validate-user/*  to retrieve the status of a steem account name.

For example:
> curl -s -X POST "https://steemyy.com/api/steemit/account/validate-user/" -d "id=justyy"

This will return:

> {"accountName":"justyy","result":"taken"}

If a username is invalid, e.g.

> curl -s -X POST "https://steemyy.com/api/steemit/account/validate-user/" -d "id=123"

This will return:

> {"accountName":"123","result":"Account name should start with a letter."}

Otherwise:

> curl -s -X POST "https://steemyy.com/api/steemit/account/validate-user/" -d "id=justyy12345"

if a user account is not existent (meaning that it is available)

> {"accountName":"justyy12345","result":"good"}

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
