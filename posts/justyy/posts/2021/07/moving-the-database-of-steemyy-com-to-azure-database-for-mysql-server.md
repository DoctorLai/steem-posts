---
type: post
author: justyy
permlink: moving-the-database-of-steemyy-com-to-azure-database-for-mysql-server
title: Moving the Database of SteemYY.com to Azure Database for MySQL Server
category: witness-category
tags: [witness-category, witness, whalepower, database, steem, steemit, steemdev, upfundme]
created: '2021-07-25T10:40:54Z'
updated: '2021-07-25T10:40:54Z'
url: /witness-category/@justyy/moving-the-database-of-steemyy-com-to-azure-database-for-mysql-server
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZ5W3FxmTjW5CG5p1iQhYebS3gnCGH3NngpzJDrZmyKFN/image.png
children: 1
votes: 104
payout: 65.765
---

Previously, the database on [steemyy.com](https://steemyy.com) is a self-managed mysql server that is also running on the same physical server. I have now moved the database to Azure Database for MySQL server - which is a managed Database server that is more reliable (in terms of performance, security, data replica/backup/data protection/redudancy)

This is also to separate the front-end from the backend - so that when steemyy.com goes down, the database is still reliable. In the future, we can put a [load balancer](https://helloacm.com/develop-a-load-balancer-using-aws-lambda/) in front of the steemyy.com or simply make the site serverless to scale the front-end infinitely.


![image.png](https://cdn.steemitimages.com/DQmZ5W3FxmTjW5CG5p1iQhYebS3gnCGH3NngpzJDrZmyKFN/image.png)



Reposted to [Blog](https://helloacm.com/bash-function-to-error-warnings-and-messages-with-terminal-colours/)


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
[Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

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
