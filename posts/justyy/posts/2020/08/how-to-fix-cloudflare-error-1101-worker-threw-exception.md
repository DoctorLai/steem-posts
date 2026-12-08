---
type: post
author: justyy
permlink: how-to-fix-cloudflare-error-1101-worker-threw-exception
title: How to Fix CloudFlare Error 1101 (Worker threw exception)?
category: wherein
tags: [wherein, wherein-daka, cloudflare, whalepower, programming, codeonsteem, steem, upmefund]
created: '2020-08-13T11:57:00Z'
updated: '2020-08-13T11:57:00Z'
url: /wherein/@justyy/how-to-fix-cloudflare-error-1101-worker-threw-exception
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/08/cloudflare-1101-error-worker-threw-exception.jpg
children: 3
votes: 128
payout: 26.69
---

After the update to the Load Balancer Node https://steem.justyy.workers.dev a few days ago, I started to notice the `scriptThrewException` error

<h4>scriptThrewException</h4><div class="table-responsive"><table style='width:100%;padding:10px;text-align:center' cellpadding="30px" border=1><tr><td>Number of Errors</td><td>6</td></tr><tr><td>Number of Requests</td><td>6</td></tr><tr><td>Number of Sub Requests</td><td>42</td></tr><tr><td>CPU Time P50 (ms)</td><td>2.11</td></tr><tr><td>CPU Time P90 (ms)</td><td>3.37</td></tr><tr><td>CPU Time P99 (ms)</td><td>3.8</td></tr><tr><td>CPU Time P99.9 (ms)</td><td>3.85</td></tr></table></div>

After investigation, I found out it is due to Error 1101 thrown by CloudFlare Worker.

<img src="https://helloacm.com/wp-content/uploads/2020/08/cloudflare-1101-error-worker-threw-exception.jpg" />

This usually happens, when the script throws a Javascript exception, and can be handled by <a href="https://helloacm.com/throw-often-catch-rarely/" title="Throw Often, Catch Rarely">Try-Catch</a>. 

Further investigation shows that the error is caused by a rejection in a <a href="https://helloacm.com/javascript-from-promises-to-async-await/" title="Javascript: From Promises to Async/Await">Promise</a>, which is not handled. Thus, changing to the following (error happens when sending API to RPC node to <a href="https://helloacm.com/how-to-get-blockchain-version-of-steem-rpc-node-using-javascript/">Get the Version</a> of the Steem Blockchain RPC Node)

<pre lang=js>
  let version = "";
  try {
    version = await getVersion(server);
  } catch (e) {
    version = JSON.stringify(e);
  }
</pre>

Reposted to [Blog](https://helloacm.com/how-to-fix-cloudflare-error-1101-worker-threw-exception/)

<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
