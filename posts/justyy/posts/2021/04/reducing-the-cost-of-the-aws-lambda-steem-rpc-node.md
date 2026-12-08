---
type: post
author: justyy
permlink: reducing-the-cost-of-the-aws-lambda-steem-rpc-node
title: Reducing the Cost of the AWS Lambda STEEM RPC Node
category: witness-category
tags: [witness-category, witness, steem, whalepower, sct, steemit, steemitdev, upmefund]
created: '2021-04-29T07:44:30Z'
updated: '2021-04-29T07:44:30Z'
url: /witness-category/@justyy/reducing-the-cost-of-the-aws-lambda-steem-rpc-node
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWKEUsTFWkU4ohbLY9FizrgC64KQDPXjfH2LN24RPvr99/image.png
children: 3
votes: 120
payout: 53.503
---

See [https://steemyy.com/witness-nodes.php](https://steemyy.com/witness-nodes.php)

Traffic is increasing on the following Node:

![image.png](https://cdn.steemitimages.com/DQmWKEUsTFWkU4ohbLY9FizrgC64KQDPXjfH2LN24RPvr99/image.png)


![image.png](https://cdn.steemitimages.com/DQmTLtKh2vYp6pGgr6D9ci7oWbsxurEehGSVDgUYCXDC92o/image.png)


The Cost is increasing.
![image.png](https://cdn.steemitimages.com/DQmUjSsRg35KCzXoKf6onpch3ViQWWyK6qhqBjk2MoYfjM1/image.png)


The Load Balancer will need to send traffic to internet (outside AWS Zones) thus the Traffic (EC2) will be charged. 

## A few changes to reduce the traffic/cost
1. reduce the number of the candidate servers nodes behind the load balancer (currently setting to four)
2. remove the request to get version information (thus the version meta is removed from the JSON)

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
