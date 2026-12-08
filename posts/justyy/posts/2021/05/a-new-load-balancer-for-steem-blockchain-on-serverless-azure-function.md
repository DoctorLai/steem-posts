---
type: post
author: justyy
permlink: a-new-load-balancer-for-steem-blockchain-on-serverless-azure-function
title: A new Load Balancer for STEEM Blockchain on Serverless Azure Function
category: witness-category
tags: [witness-category, witness, sct, whalepower, steem, steemit, steemdev, blog]
created: '2021-05-22T17:33:54Z'
updated: '2023-11-26T13:29:30Z'
url: /witness-category/@justyy/a-new-load-balancer-for-steem-blockchain-on-serverless-azure-function
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmV5mTGMitcyiRR4YBHwk8PvSovg66UhwLkC68tyvBAY4C/image.png
children: 4
votes: 266
payout: 34.576
---

## Notice: *[Suspended at 2023 Nov](https://steemit.com/witness-category/@justyy/sunset-rpc-lb-on-azure)*

Spent two days on developing/debugging another Load Balancer using Serverless Azure Function for Steem Blockchain.

New Load Balancer on Azure Function (London, UK) for Steem RPC Nodes: 
**https://justyy.azurewebsites.net/api/steem**

# Why Load Balancer?
Real STEEM RPC Nodes are sitting behind a Load Balancer. When users send request to Load Balancer (LB). LB then sends a ping (asking for the version information by the way) to each candidate servers, the fastest response (with 200) wins.

Then, the users' requests are forwarded to that server, and the responses are forwarded by LB to the users.


![image.png](https://cdn.steemitimages.com/DQmV5mTGMitcyiRR4YBHwk8PvSovg66UhwLkC68tyvBAY4C/image.png)

# Why Serverless?
A Physical Server is a single point of failure. By using serverless technology (AWS Lambda, Azure Function, CloudFlare Worker) - we greatly are confident that the LB will not die (highly available).

# Any Drawbacks?
LB increases the latency since it needs to first send pings and wait for the response back - there is a middle hop. Also, with Serverless technology - there is usually a cold start - but this can be improved if we set up a canary (health check that runs at a interval)

# Current Load Balancers for STEEM Blockchain
I have provided the following LB for steem blockchains:

1. Global Edge Network: https://steem.justyy.workers.dev
2. Asian Pacific (Tokyo): https://x68bp3mesd.execute-api.ap-northeast-1.amazonaws.com/release
3. Europe: https://justyy.azurewebsites.net/api/steem
4. America:	https://e51ewpb9dk.execute-api.us-east-1.amazonaws.com/release

# All Nodes that I have provided:
Check: [https://steemyy.com/witness-nodes.php](https://steemyy.com/witness-nodes.php)


![image.png](https://cdn.steemitimages.com/DQmW3NCHVw5byjS3bHqN1YApNs8Q3eY9bris8L4G3H54B3J/image.png)


^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
- [Steem Blockchain Tools](https://steemyy.com)
- [Free Cryptos API](https://steemit.com/witness-category/@justyy/serverless-api-to-query-the-cryptos-and-fiat)
- [VPS Database](https://anothervps.com/vps-database/)
- [Computing Technology Blog](https://helloacm.com)
- [A few useless tools](https://helloacm.com/tools/)
- [And some other online software/tools](https://steakovercooked.com/Software.Home)
- [Merge Files/Videos](https://slowapi.com/merge-videos/)
- [LOGO Turtle Programming Chrome Extension](https://chrome.google.com/webstore/detail/logo-turtle-graphics/dcoeaobaokbccdcnadncifmconllpihp)
- [Teaching Kids Programming - Youtube Channel](https://www.youtube.com/channel/UCK2ugmUOoYne1qQfSAph4nQ?view_as=subscriber) and [All Contents](https://github.com/DoctorLai/Teaching-Kids-Programming/blob/main/README.md)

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


## Notice: *[Suspended at 2023 Nov](https://steemit.com/witness-category/@justyy/sunset-rpc-lb-on-azure)*
