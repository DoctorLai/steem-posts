---
type: post
author: justyy
permlink: servarica-vps-upgraded-to-1gbps-network
title: ServaRICA VPS upgraded to 1gbps Network
category: vps
tags: [vps, wherein, wherein-daka, server, blog, technology, witness-category]
created: '2020-09-09T16:01:00Z'
updated: '2020-09-09T16:01:00Z'
url: /vps/@justyy/servarica-vps-upgraded-to-1gbps-network
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 8
votes: 106
payout: 14.838
---

<a href="https://anothervps.com/out/sva" rel="noopener nofollow noreferrer" target="_blank">ServaRICA</a> is announcing a free network upgrade to 1gbp:

<blockquote>
We are happy to inform you that clients 1gbps VM ports are up and ready.

You can now switch to the new 1gbps by going through the client area and follow these instructions
https://servarica.com/clients/knowledgebase/12/How-to-Switch-to-1Gbps-Port.html

Once you switch your VPS will be able to use 1gbps port to the internet (It does no mean you can get full 1gbps to any destination as that depend on routing and congestion of the routes between our uplinks and the destination but you will definitely get better results than 100mbps to most destinations )

Basically, for Bandwidth we have now 4 options
<ul>
<li>1- Unlimited 100mbps (the one you are using now) (free)</li>
<li>2- 1gbps for first 4TB used (up and down counted) then it will revert to 10mbps unlimited (you can switch to this option from the client area as shown in the instruction link)</li>
<li>3- 1gbps for first 4TB then switch back to 100mbps unlimited (2$ extra per month) (you need to open ticket to switch to this option) (free)</li>
<li>4- 1gbps for first 4TB then you pay 2$/TB extra while remaining on 1gbps (you need to open ticket to switch to this option)</li>
</ul>

For the month of September you can switch back and forth between option 1 and 2 from your client area
once the month finish you will remain on what ever option you choose last (need to open ticket if you want to switch at start of the month to other option after the end of this month)

servaRICA team
</blockquote>

<h3>How to Upgrade to 1Gps Network?</h3>
Switching is super easy: login to (client area) dashboard and select "1Gbps for the first 4TB and then 10mbps unlimited". However, if you have a large traffic - you should really think about it. I checked mine and it used far less than the 4TB quota (roughly 50 GB per month) on the VPS Server which basically runs a Apache2 server.

There is no need to restart the <a href="https://helloacm.com/vps-tool-api-server-upgraded-to-four-cores/" rel="noopener noreferrer" target="_blank">VPS</a> or whatsoever. The bandwidth setting is taking effects immediately. We can run the following benchmarking command the verify that we have the new 1Gbps speed:

<pre lang=bash>
wget -qO- bench.sh | bash
</pre>

And here is what we got from the one-line benchmarking: 

```
----------------------------------------------------------------------
 CPU Model             : Intel(R) Xeon(R) CPU E5-2650 v2 @ 2.60GHz
 CPU Cores             : 4
 CPU Frequency         : 2593.877 MHz
 CPU Cache             : 20480 KB
 Total Disk            : 79.0 GB (7.3 GB Used)
 Total Mem             : 5929 MB (456 MB Used)
 Total Swap            : 1023 MB (0 MB Used)
 System uptime         : 5 days, 21 hour 29 min
 Load average          : 0.02, 0.03, 0.00
 OS                    : Ubuntu 18.04.5 LTS
 Arch                  : x86_64 (64 Bit)
 Kernel                : 4.15.0-115-generic
 TCP CC                : cubic
 Virtualization        : Xen
 Organization          : AS26832 Rica Web Services
 Location              : Toronto / CA
 Region                : Ontario
----------------------------------------------------------------------
 I/O Speed(1st run)    : 233 MB/s
 I/O Speed(2nd run)    : 342 MB/s
 I/O Speed(3rd run)    : 383 MB/s
 Average I/O speed     : 319.3 MB/s
----------------------------------------------------------------------
 Node Name        Upload Speed      Download Speed      Latency     
 Speedtest.net    666.62 Mbps       889.32 Mbps         8.03 ms     
 Beijing    CU    0.88 Mbps         963.91 Mbps         254.24 ms   
 Shanghai   CT    0.48 Mbps         974.95 Mbps         216.74 ms   
 Shanghai   CU    0.82 Mbps         450.09 Mbps         315.90 ms   
 Guangzhou  CT    0.23 Mbps         329.03 Mbps         230.93 ms   
 Guangzhou  CU    0.59 Mbps         567.49 Mbps         382.23 ms   
 Shenzhen   CU    122.57 Mbps       972.57 Mbps         290.12 ms   
```

Be warned that running this benchmark test requires around 5GB Traffic! 

<a href="https://anothervps.com/out/sva" rel="noopener nofollow noreferrer" target="_blank"><strong>ServaRICA VPS Sales!</strong></a>

Reposted to [VPS Reviews](https://anothervps.com/servarica-vps-upgraded-to-1gbps-network/)

---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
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
