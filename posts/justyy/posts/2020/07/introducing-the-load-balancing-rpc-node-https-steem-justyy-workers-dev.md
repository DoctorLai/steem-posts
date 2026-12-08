---
type: post
author: justyy
permlink: introducing-the-load-balancing-rpc-node-https-steem-justyy-workers-dev
title: 'Introducing the Load Balancing RPC Node: https://steem.senior.workers.dev/'
category: witness-category
tags: [witness-category, witness, whalepower, witness-node, steem-nodes, rpc, steem-dev, codeonsteem]
created: '2020-07-08T13:21:39Z'
updated: '2022-08-26T21:45:12Z'
url: /witness-category/@justyy/introducing-the-load-balancing-rpc-node-https-steem-justyy-workers-dev
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmS8mqhoxG9iNDCJokMdtD64YEytJRJ9B1XqjMTpe2xwRD/image.png
children: 2
votes: 195
payout: 50.95
---

# Changing API Domain to: https://steem.senior.workers.dev/

A node is a node, it fails sometimes. So what happens when a RPC node fails? You can fail over - but that requires you to write some code to try next available node.

How about I tell you that I  provide a Load balancing RPC Node that will automatically find the fastest route (a good one) and redirect the STEEM API calls for you?


# Introducing the Load Balancing RPC Node: https://steem.justyy.workers.dev/

See the list of nodes: [https://steemyy.com/node-status.php](https://steemyy.com/node-status.php)

![image.png](https://cdn.steemitimages.com/DQmS8mqhoxG9iNDCJokMdtD64YEytJRJ9B1XqjMTpe2xwRD/image.png)

![image.png](https://cdn.steemitimages.com/DQmSeC6NvqAGFM1znKP6N28qWj1tNqe5ebqKnHPhFoWL29q/image.png)

[https://steemyy.com/steemjs/](https://steemyy.com/steemjs/)
![image.png](https://cdn.steemitimages.com/DQmQutYyxXv9GxQtw9V6HQjgwWT5oeRDkdrGgaaPKejpEHa/image.png)

# The candidate nodes:
Currently, I have added the following:

```
let nodes = [
"https://api.justyy.com",
"https://api.steemit.com",
"https://api.steemitdev.com",
];
```

So, the chance of all three nodes die - almost close to ZERO. That should give you some confidence of using it. The Load Balancer Node lives on the CloudFlare Edge - (yes, the serverless function)


![image.png](https://cdn.steemitimages.com/DQmVCUankzTKn3Ski71kG1RJDwqADQrJ6fonmPW8DUxTWtP/image.png)


## Beware that this node returns different version number, sometimes 0.23.0 and sometimes 0.23.1!

<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------

If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy

### Visit me at:  [https://steemyy.com](https://steemyy.com)

# Changing API Domain to: https://steem.senior.workers.dev/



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

#### Steem/Swap to USDT Swap
I also made this [Super Easy/Handy Service to Convert your STEEM or SBD to USDT (TRC-20)](https://steemyy.com/steem2usdt.php)

#### Delegation Service
[Voting Power Considered in Voting Schema](https://steemit.com/blog/@justyy/voting-power-considered-in-voting-schema) and [Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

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
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------


# Update 2022-08-26: [Move Load Balancer RPC from steem.justyy.workers.dev to steem.senior.workers.dev](https://steemit.com/hive-102132/@justyy/move-load-balancer-rpc-from-steem-justyy-workers-dev-to-steem-senior-workers-dev)
