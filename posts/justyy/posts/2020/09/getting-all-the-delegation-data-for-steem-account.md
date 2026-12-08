---
type: post
author: justyy
permlink: getting-all-the-delegation-data-for-steem-account
title: Getting all the Delegation Data for Steem Account
category: witness-category
tags: [witness-category, wherein, wherein-daka, whalepower, codeonsteem, steem, steemit, blog]
created: '2020-09-01T10:12:06Z'
updated: '2020-09-01T12:28:33Z'
url: /witness-category/@justyy/getting-all-the-delegation-data-for-steem-account
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQefDkjbLRqg91eEWreFjFdURVXtZ3h2UaDTVHVEEya6S/image.png
children: 0
votes: 157
payout: 17.988
---

I was asked by one of the @steemit members if possible to get all the delegation history for account @steem. Unfortunately,[this Delegation tool](https://steemyy.com/delegatees) only presents the latest delegatees - it does not preserve the entire account delegation history. For example, if a delegator undelegates then this record will be removed from the database. 

To get the full delegation history for an account only should be easy - via the usage of `getAccountHistory` however this takes time to do a fulls scan backwards from the current blockchain height. 

As a favor, I ran a script to do a full scan for the account @steem - but it was not as smooth as I thought.

First, if a query is too often, and I often get the following errors:

![image.png](https://cdn.steemitimages.com/DQmQefDkjbLRqg91eEWreFjFdURVXtZ3h2UaDTVHVEEya6S/image.png)
Also, the getAccountHistory may return `RPC Timeout` Error. Usually - this needs to be handled in a try-catch and usually the error disappears if you try it one more time.


![image.png](https://cdn.steemitimages.com/DQmXJxivXJh2RgY5exgvDRuruxZzVWDnHkVnUv6P2unPky3/image.png)


![image.png](https://cdn.steemitimages.com/DQmbQjGvoxP3Yordy2NZBVsdAj7JFTEC8bn8A4DQ27nMNa4/image.png)

I also use my [Load Balancer Node](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/) `https://steem.justyy.workers.dev` to minimize the connection errors.

It really takes time, 30% for about an hour.

![image.png](https://cdn.steemitimages.com/DQmRDxbbudPjQNFggbtvAEZcEky7ZkkCzUHtfLmqrTPm81G/image.png)

As I use the Load Balancer Node - the usage is increasing:

![image.png](https://cdn.steemitimages.com/DQmWXKeadXfCR1PjNMuHmxg86qL3rzDJ1aftokHDL2VDFyq/image.png)


![image.png](https://cdn.steemitimages.com/DQmaTLWjdrHv3BYgDtAm1FQ3rERikbMGu5xVf38Yj5FEo1v/image.png)


The data is collected as a text file where each line contains a delegation record from @steem - also the undelegation is recorded as well. The command line uses the `tee` to simply redirect the output to the text file.

Text file 700MB, zipped to 140MB via tar - and the total number of lines is: 7259827

@steemcurator01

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
