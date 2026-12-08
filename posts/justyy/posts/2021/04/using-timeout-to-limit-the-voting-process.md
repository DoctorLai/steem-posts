---
type: post
author: justyy
permlink: using-timeout-to-limit-the-voting-process
title: Using timeout to Limit the Voting Process
category: witness-category
tags: [witness-category, steem, steemit, whalepower, sct, palnet, zzan, upmefund]
created: '2021-04-21T12:42:45Z'
updated: '2021-04-21T12:42:45Z'
url: /witness-category/@justyy/using-timeout-to-limit-the-voting-process
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRJoNfW9RsuBDPgsWRQGa4ueCjhmiR7XtpDFqP4aVabo3/image.png
children: 1
votes: 216
payout: 61.077
---

Last time, i talked about exiting the process if it takes too long by checking the time difference since process started ([here](https://steemit.com/witness-category/@justyy/voting-process-stuck-and-piped-up-in-the-task-manager))

Apparently, it didn't work quite well, and I was still able to see processes being stuck and couldn't exit properly.

![image.png](https://cdn.steemitimages.com/DQmRJoNfW9RsuBDPgsWRQGa4ueCjhmiR7XtpDFqP4aVabo3/image.png)

Luckily I found out there is a command `timeout` which works like a charm:

![image.png](https://cdn.steemitimages.com/DQmYJHuHXwsqBLzvXg7h2BaFUrEeC4Dyq85bKx61XMFWRkb/image.png)

For example:

`timeout 5 sleep 100` will exit the process after 5 seconds and sets $? to 124 error code.
but `timeout 5 sleep 4` will exit the process after 4 seconds and sets $? to 0 error code.

I have set timeout 10 minutes (600 seconds) for voting process to run.

And so far so good!


^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing &amp; Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap &amp; Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)
- [Online File/Video Merger](https://slowapi.com/merge-videos/)

#### Delegation Service
1. [Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
