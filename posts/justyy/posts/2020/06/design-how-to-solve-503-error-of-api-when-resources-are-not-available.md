---
type: post
author: justyy
permlink: design-how-to-solve-503-error-of-api-when-resources-are-not-available
title: 'Design: How to Solve 503 Error of API when Resources are not available?'
category: programming
tags: [programming, codeonsteem, steemjs, steemdev, whalepower, witness-category, api, steem]
created: '2020-06-13T16:25:09Z'
updated: '2020-06-21T20:16:18Z'
url: /programming/@justyy/design-how-to-solve-503-error-of-api-when-resources-are-not-available
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 5
votes: 140
payout: 52.645
---

*Reposted to [Blog](https://helloacm.com/design-how-to-solve-503-error-of-api-when-resources-are-not-available/)

The HTTP [503 Error](https://helloacm.com/how-to-respond-with-503-service-busy-to-requests-when-server-load-average-is-high/) indidicates the server is busy. It might be due to the fact that the servers are overloaded (high load average).

One of my API is designed to return 503 Error when the cached file is not available. It is designed as the follows:

```
if (!is_file($file)) {
    throw_503();
    die();
}
```

The $file will be updated periodically e.g. every minute via [Crontab](https://helloacm.com/crontab-generator/). When the OS is writing to that file, the `is_file` will return false because the file is in-use.

<hr/>

Every little helps! I hope this helps!


**Steem On!~**
*Reposted to [Blog](https://helloacm.com/design-how-to-solve-503-error-of-api-when-resources-are-not-available/)
------------------


If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy

### Visit me at:  [https://steemyy.com](https://steemyy.com)
