---
type: post
author: justyy
permlink: the-thumbup-bot-command-on-steem-blockchain-updates-and-improvements
title: The !thumbup Bot Command on Steem Blockchain (Updates and Improvements)
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, thumbup, steemitdev, blog, steemit]
created: '2022-10-09T21:46:30Z'
updated: '2022-10-09T21:46:30Z'
url: /hive-102132/@justyy/the-thumbup-bot-command-on-steem-blockchain-updates-and-improvements
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmT2aW6WQBe4z8SkckN2Q6wiCGAFopKaMt1cAA1Pjvxint/image.png
children: 4
votes: 70
payout: 52.031
---

You can invoke the thumbup bot by having "!thumbup" in the comment, like this:

![image.png](https://cdn.steemitimages.com/DQmT2aW6WQBe4z8SkckN2Q6wiCGAFopKaMt1cAA1Pjvxint/image.png)

A random GIF (of thumbup images) from giphy will be shown. The images are now stored on local servers to improve the robustness/availability.

So far, there are 51 gifs (these are chosen in advance) because:
1. no surprise compared to calling the GIPHY api.
2. images are always available because the copies have been saved to local server(s).

Current problems:
1. The bot listens to the transactions on the chain at real time, if it misses it, it won't go back to scan and action.
2. The RPC node may not work as expected. There is a failover, but it happened that the node fails to respond the `steem.api.streamOperations`

Future work:
1. when thumbup, give a small upvote (automatically).
2. scale the deployment horizontally, so there is a backup to avoid [single point of failure](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/).

-------------

https://justyy.com/png/whale.png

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
