---
type: post
author: justyy
permlink: votes-database-80gb-index-not-enough
title: Votes Database 80GB - Index Not Enough
category: witness-category
tags: [witness-category, witness, sql, api, blog, programming, optimisation, steemdev]
created: '2023-09-03T12:41:48Z'
updated: '2023-09-03T12:43:30Z'
url: /witness-category/@justyy/votes-database-80gb-index-not-enough
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmR6Gk6R73zj3bi7GNwNPPdUfaLDqrKCk97imUCcFYQjSa/image.png
children: 6
votes: 151
payout: 29.694
---

I have observed that some APIs take longer and longer to complete which results in timeout.

The votes DB is now more than 80GB.

![image.png](https://cdn.steemitimages.com/DQmR6Gk6R73zj3bi7GNwNPPdUfaLDqrKCk97imUCcFYQjSa/image.png)

Adding Indices is simply not enough.

![image.png](https://cdn.steemitimages.com/DQmbb8En2svAh7N5mmdaBZCqsNfsXYqNtAhLgcXfLFTJdh1/image.png)

I know the [SQLite](https://helloacm.com/using-adodb-to-query-sqlite-in-vbscript/) isn't a good choice here, but didn't have time to rewrite and migrate the data to MySQL or Posgres.

So, for now, I'll investigate how I can improve the Query Efficiency by possibly optimising the SQL or bringing in an extra layer of [caching](https://helloacm.com/speed-up-website-by-caching-static-resources-using-apache2-cache-control-htaccess/).

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
