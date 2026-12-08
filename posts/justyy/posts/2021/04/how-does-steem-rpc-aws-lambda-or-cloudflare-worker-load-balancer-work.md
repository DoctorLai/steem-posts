---
type: post
author: justyy
permlink: how-does-steem-rpc-aws-lambda-or-cloudflare-worker-load-balancer-work
title: How does STEEM RPC AWS Lambda or CloudFlare Worker Load Balancer work?
category: witness-category
tags: [witness-category, lambda, aws, whalepower, sct, steem, steemit, upmefund]
created: '2021-04-28T08:58:48Z'
updated: '2021-04-28T08:58:48Z'
url: /witness-category/@justyy/how-does-steem-rpc-aws-lambda-or-cloudflare-worker-load-balancer-work
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNRcu3vRzd88KSJeLGDCu6ipZamuiq9DrndKY25uLzGD1/image.png
children: 5
votes: 98
payout: 53.536
---

My Witness Nodes: [https://steemyy.com/witness-nodes.php](https://steemyy.com/witness-nodes.php)

![image.png](https://cdn.steemitimages.com/DQmNRcu3vRzd88KSJeLGDCu6ipZamuiq9DrndKY25uLzGD1/image.png)


![image.png](https://cdn.steemitimages.com/DQmXUAvf98A2PtF3mbca2YELFTd8TBndHDt7abaACDt7h3M/image.png)

# How it Works
Here is what happens:
1. End users call Load Balancer API
2. Load Balancer sends a ping to known API nodes: A, B, C, ...
3. Assuming B returns first and is healthy
4. Load Balancer forwards users requests (with payload) to B
5. B sends back the response to Load Balancer
6. Load Balancer forwards the response back to user.


@steemcurator01
@steemcurator02
@steemcurator03
@steemcurator04
@steemcurator05
@steemcurator06
@steemcurator07
@steemcurator08
@steemcurator09


- [The Load Balancer using AWS Lambda](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/)

^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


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
