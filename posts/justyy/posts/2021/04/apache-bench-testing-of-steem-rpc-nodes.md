---
type: post
author: justyy
permlink: apache-bench-testing-of-steem-rpc-nodes
title: Apache Bench Testing of STEEM RPC Nodes
category: witness-category
tags: [witness-category, upmefund, sct, blog, palnet, zzan, steem, steemit]
created: '2021-04-14T18:42:45Z'
updated: '2021-04-14T18:42:45Z'
url: /witness-category/@justyy/apache-bench-testing-of-steem-rpc-nodes
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeKf9G2Zz25SqYaRc1eoW3Cnhyatf31d31nubvFgg1Jgy/image.png
children: 2
votes: 205
payout: 70.026
---

Apache Bench provides a useful tool command aka **ab** to stress/load testing the Server. Let's do this!

The following tests are conducted on the Server located in London UK.
If `ab` command is not found, you would probably need to install it via package `apache-utils` package.

## api.steemit.com
command: `ab -n 100 -c 10 https://api.steemit.com/`


![image.png](https://cdn.steemitimages.com/DQmeKf9G2Zz25SqYaRc1eoW3Cnhyatf31d31nubvFgg1Jgy/image.png)


## api.justyy.com
command: `ab -n 100 -c 10 https://api.justyy.com/`


![image.png](https://cdn.steemitimages.com/DQmQy6xE6PhCLkpTAFaxNbuPj8xqwXTq6mHrZTrf9DdyoSn/image.png)

## steem.justyy.workers.dev
This is the first Load Balancing Node provided by @justyy

command: `ab -n 100 -c 10 https://steem.justyy.workers.dev/`


![image.png](https://cdn.steemitimages.com/DQmdAHtf3mEuqc6jMW63SRUeqXKjvrWMHK7nYvuvrEvPvrv/image.png)

## Load Balancing Node on AWS Lambda Serverless
This is another Load Balancing Node provided by @justyy

command: `ab -n 100 -c 10 https://x68bp3mesd.execute-api.ap-northeast-1.amazonaws.com/release`


![image.png](https://cdn.steemitimages.com/DQme9UGnvQBsF42byczZgFfnFmZWRoV5sV4WUePc19N6iJ3/image.png)


See the nodes statues in [here](https://steemyy.com/node-status.php)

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
