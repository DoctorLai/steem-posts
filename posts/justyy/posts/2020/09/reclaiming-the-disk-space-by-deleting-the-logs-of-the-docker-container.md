---
type: post
author: justyy
permlink: reclaiming-the-disk-space-by-deleting-the-logs-of-the-docker-container
title: Reclaiming the Disk Space by Deleting the Logs of the Docker Container
category: witness-category
tags: [witness-category, witness, wherein, wherein-daka, whalepower, blog, technology, steem]
created: '2020-09-27T12:59:24Z'
updated: '2020-09-27T12:59:24Z'
url: /witness-category/@justyy/reclaiming-the-disk-space-by-deleting-the-logs-of-the-docker-container
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/09/huge-log-file-at-docker-container-folder.jpg
children: 3
votes: 115
payout: 13.082
---

The <a href="https://helloacm.com/steemjs-programming-what-happens-on-the-steem-blockchain-in-the-last-24-hours/" title="SteemJs Programming: What Happens on the Steem Blockchain in the Last 24 Hours?">Steem Blockchain</a> is huge and currently it has over <a href="https://steemyy.com/block.php" rel="noopener noreferrer" target="_blank">47 Million blocks</a> and still growing!

To run a steem witness, you will need at least 16GB RAM and at least 1TB HDD/SSD. The blockchain size is currently over 300GB, and imagine you would need to restore from backup instead of <a href="https://helloacm.com/steem-witness-replay-time-takes-longer-and-longer/" title="Steem Witness Replay Time Takes Longer and Longer">replaying/reindexing the whole blockchain</a> which takes weeks, a large Disk would certainly help.

If your Steem Node (Using the Docker Container: SIAB: Steem-In-A-Box) is running for months, you will have lots of the logs written - which you can truncate and reclaim the lost space.

First, go to the container directory - which is located at <strong>/var/lib/docker/containers/</strong>.

Then for example, the log is the <em>-json.log</em> file - which you can locate them by <strong>find . -name "*.log"  -type f -size +100M</strong> to list log files that are larger than 100M.

<a href="https://helloacm.com/wp-content/uploads/2020/09/huge-log-file-at-docker-container-folder.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/09/huge-log-file-at-docker-container-folder.jpg" alt="" width="299" height="70" class="alignnone size-full wp-image-92189" /></a>

Then, we can just truncate the log file (do not simply remove it otherwise the logs will be stopped writing):

> echo "" > log_file-json.log

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Computing Technology](https://helloacm.com/reclaiming-the-disk-space-by-deleting-the-logs-of-the-docker-container/)

---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
