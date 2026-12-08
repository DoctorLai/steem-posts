---
type: post
author: justyy
permlink: cloudflare-worker-serverless-load-balancer-for-steem-api-failure-rate
title: CloudFlare Worker Serverless Load Balancer for STEEM API Failure Rate
category: witness-category
tags: [witness-category, witness, steem, steemit, sct, upmefund, zzan, palnet]
created: '2021-04-10T16:31:03Z'
updated: '2021-04-10T16:31:03Z'
url: /witness-category/@justyy/cloudflare-worker-serverless-load-balancer-for-steem-api-failure-rate
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWfY5H3XbLQ1N7mvW8ztS1WxqRfrkhiQWFzSF17zEzM8K/image.png
children: 1
votes: 241
payout: 98.045
---

I have set up an email notification to see how many times that the Steem RPC Load Balancer Failed during a day - due to e.g. network issues.


![image.png](https://cdn.steemitimages.com/DQmWfY5H3XbLQ1N7mvW8ztS1WxqRfrkhiQWFzSF17zEzM8K/image.png)

Notification emails will be sent if there is a 500 ERROR from [CloudFlare Worker Load Balancer API for STEEM Node](https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/).  On average, 2 to 3 hours per day. But each error means each time the API does not return 200 for a consective number of maxRetries.

The maxRetries policy is not linear back-off instead, it tries 1 second delay after previous failure.

The metrics confirm that there are errors - but on the other hand, the [AWS Lambda API](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) offers a far more stable "Load Balancer":


![image.png](https://cdn.steemitimages.com/DQmSwhYFJTZ6NS7LTynZgZi2quw4ScjDaaiKegMLdptRnx5/image.png)

## Load Balancer API for STEEM Blockchain.
Here are the first (and currently only two) Load Balancer APIs provided by me aka @justyy. See [Node Status](https://steemyy.com/node-status.php)

1. https://steem.justyy.workers.dev
2. https://x68bp3mesd.execute-api.ap-northeast-1.amazonaws.com/release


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



@steemcurator01
@steemcurator02
@steemcurator03
@steemcurator04
@steemcurator05
@steemcurator06
@steemcurator07
@steemcurator08
@steemcurator09
@wherein
@nutbox
@nutbox.mine
