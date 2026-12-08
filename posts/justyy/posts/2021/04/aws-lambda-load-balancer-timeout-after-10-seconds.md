---
type: post
author: justyy
permlink: aws-lambda-load-balancer-timeout-after-10-seconds
title: AWS Lambda Load Balancer Timeout after 10 Seconds
category: witness-category
tags: [witness-category, steem, steemit, whalepower, sct, aws, steemdev, upmefund]
created: '2021-04-26T07:36:30Z'
updated: '2021-04-26T07:36:30Z'
url: /witness-category/@justyy/aws-lambda-load-balancer-timeout-after-10-seconds
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSvsm6REfcWCGGfNQ5jsgDHFkXpKFefXzE77PqK5zb3oS/image.png
children: 2
votes: 147
payout: 54.961
---

Getting Error Notification (by Email) for the Steem RPC Load Balancer (ap-northeast-1) today around midnight (UTC)


![image.png](https://cdn.steemitimages.com/DQmSvsm6REfcWCGGfNQ5jsgDHFkXpKFefXzE77PqK5zb3oS/image.png)


Searching the CloudWatch Log (Insight)
![image.png](https://cdn.steemitimages.com/DQmTH8bo33EwTwLQRH2opEp3JMCtWKm51RMxixvVphbiQoP/image.png)

Metrics

![image.png](https://cdn.steemitimages.com/DQmPbMBRSJhzGRLByKP573g65AaBkBFrUHJBpDAZpU82k9D/image.png)

Possible causes:
1. Lambda cold start time too long
2. The chosen STEEM node timed out 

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
