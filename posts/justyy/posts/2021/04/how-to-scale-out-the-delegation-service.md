---
type: post
author: justyy
permlink: how-to-scale-out-the-delegation-service
title: How to Scale out the Delegation Service?
category: witness-category
tags: [witness-category, steem, blog, sct, whalepower, upmefund, zzan, palnet]
created: '2021-04-15T19:29:27Z'
updated: '2021-04-15T19:29:27Z'
url: /witness-category/@justyy/how-to-scale-out-the-delegation-service
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUJw8MDZsxRRRW8wBk29JR8n21qXr5ee9DwKsuUEmwcqe/image.png
children: 10
votes: 108
payout: 69.448
---

Currently, the number of delegators is increasing, and more than 700, Thank you!

According to [Top Delegators by Number](https://steemyy.com/top-delegations-by-count/)


![image.png](https://cdn.steemitimages.com/DQmUJw8MDZsxRRRW8wBk29JR8n21qXr5ee9DwKsuUEmwcqe/image.png)

That introduces a problem: to check the posts of all delegators takes time - I set the process to run every 12 minutes - however, checking all of 700 delegators may require more than that.

Here are a few ways to speed up:
1. skip invalid delegators (blacklisted)
2. skip delegators that have not posted today
3. skip delegators that have been voted today already

However, still, it is slow. One way of scaling this service out would be to partition the delegators, so that it runs on multiple servers (scaling horizontally). And each server deals with a portion of the users and has its own voting database which won't affect each other.

We can also merge voting requests from each partition and only perform the actual voting (casting Steem API) on one place.

More work is on the road map!


^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)
- [Online File/Video Merger](https://slowapi.com/merge-videos/)

#### Delegation Service
1. [Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
