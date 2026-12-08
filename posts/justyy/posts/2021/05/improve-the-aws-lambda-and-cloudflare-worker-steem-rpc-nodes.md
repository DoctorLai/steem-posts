---
type: post
author: justyy
permlink: improve-the-aws-lambda-and-cloudflare-worker-steem-rpc-nodes
title: Improve the AWS Lambda and CloudFlare Worker STEEM RPC Nodes
category: witness-category
tags: [witness-category, sct, steem, steemit, whalepower, upmefund, zzan, palnet]
created: '2021-05-01T00:49:09Z'
updated: '2021-05-01T00:49:09Z'
url: /witness-category/@justyy/improve-the-aws-lambda-and-cloudflare-worker-steem-rpc-nodes
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUdGpBNpa2cj84KqeQbq354DrLfEuL57vL7SKg5aJ5Cam/image.png
children: 10
votes: 123
payout: 60.544
---

I have spent a few hours to optimise the Load Balancer Code For STEEM RPC Nodes:

## Permanently Reducing one API Call
Previously, the Load Balancer first sends a ping, and then sends another API call to get version (for optional meta version). 

Now, the ping has been replaced by get version - so one API call is removed. Faster response time , lower latency, and also lower traffice charges (for AWS Lambda)

## Adding Meta-data

STEEM API Load Balancer Node via Cloudflare Worker:
![image.png](https://cdn.steemitimages.com/DQmUdGpBNpa2cj84KqeQbq354DrLfEuL57vL7SKg5aJ5Cam/image.png)

STEEM API Load Balancer Node via AWS Lambda:
![image.png](https://cdn.steemitimages.com/DQmccV5RFPmX4CwyP2Qxoaao2pyArPkjJ5fuoRXKXyAdb4T/image.png)

## Remove Forwarding Nodes from the Candidate List
Some nodes are only forwarding to api.steemit.com and thus no need to be in the candidate servers behind the load balancer.


@steemcurator01
@steemcurator02
@steemcurator03
@steemcurator04
@steemcurator05
@steemcurator06
@steemcurator07
@steemcurator08
@steemcurator09

- [The Load Balancer using CloudFlare](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/)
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
