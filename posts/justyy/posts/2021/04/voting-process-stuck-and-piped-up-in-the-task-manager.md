---
type: post
author: justyy
permlink: voting-process-stuck-and-piped-up-in-the-task-manager
title: Voting Process Stuck and Piped up in the Task Manager
category: witness-category
tags: [witness-category, steem, steemit, whalepower, sct, palnet, zzan, upmefund]
created: '2021-04-19T09:11:18Z'
updated: '2021-04-19T09:11:18Z'
url: /witness-category/@justyy/voting-process-stuck-and-piped-up-in-the-task-manager
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRJoNfW9RsuBDPgsWRQGa4ueCjhmiR7XtpDFqP4aVabo3/image.png
children: 3
votes: 141
payout: 42.267
---

`ps augx | grep voting` lists the currently voting process that is written in NodeJS scheduled to run every 12 minutes.

Quite often, the processes get stuck and won't exit - this is causing the processes to pile up - some processes are kinda of in the suspended state.

![image.png](https://cdn.steemitimages.com/DQmRJoNfW9RsuBDPgsWRQGa4ueCjhmiR7XtpDFqP4aVabo3/image.png)

I have added a [Automatically Exit if Too Long](https://helloacm.com/how-to-exit-your-background-process-that-takes-too-long-to-run-using-nodejs/) thingy but seems still not helping much.

I do see that sometimes the api.steemit.com node returns 403 forbidden - maybe this is due to rate limiting?

Keep investigating...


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
