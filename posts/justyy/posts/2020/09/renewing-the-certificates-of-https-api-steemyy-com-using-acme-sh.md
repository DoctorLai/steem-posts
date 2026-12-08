---
type: post
author: justyy
permlink: renewing-the-certificates-of-https-api-steemyy-com-using-acme-sh
title: Renewing the Certificates of https://api.steemyy.com using ACME.sh
category: witness-category
tags: [witness-category, witness, wherein, wherein-daka, whalepower, blog, technology, steem]
created: '2020-09-17T19:33:33Z'
updated: '2020-09-17T19:33:33Z'
url: /witness-category/@justyy/renewing-the-certificates-of-https-api-steemyy-com-using-acme-sh
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmd5Yvqk4J4oSxQi3e6zJJZukrfpmMZikVEX41i4MZ2TDG/image.png
children: 11
votes: 120
payout: 13.305
---

I have just renewed the HTTPS certificate of my RPC node (in Japan) https://api.steemyy.com


![image.png](https://cdn.steemitimages.com/DQmd5Yvqk4J4oSxQi3e6zJJZukrfpmMZikVEX41i4MZ2TDG/image.png)

The SSL tool is based on [ACME.sh](https://helloacm.com/how-to-get-free-https-certificates-via-acme-sh/). In order to renw, first I have to verify the domain - and thus I have to temperary disable the 80 port forwarding/redirecting to 443.

Fortunately, everything goes quite smooth. The auto renewal job has been added to crontab - which will renew before the next expiry and auto force reloading of the nginx server

> 7 0 * * * "/root/.acme.sh"/acme.sh --cron --home "/root/.acme.sh" > /dev/null

---------------
Follow me for topics of [*Algorithms, Blockchain and Cloud.*](https://helloacm.com)
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Powerful and Bargin VPS on *[VPS Database](https://anothervps.com/vps-database/)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
