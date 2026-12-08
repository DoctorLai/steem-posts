---
type: post
author: justyy
permlink: steemyy-fix-client-tools-due-to-getaccounthistory-limit
title: 'SteemYY: Fix Client Tools due to getAccountHistory Limit'
category: hive-102132
tags: [hive-102132, witness-category, witness, steemyy, steemit, steemdev, steemitdev, steemtools]
created: '2022-09-17T17:32:15Z'
updated: '2022-09-17T17:32:15Z'
url: /hive-102132/@justyy/steemyy-fix-client-tools-due-to-getaccounthistory-limit
app: steemit/0.2
format: markdown
image: https://justyy.com/png/whale.png
children: 1
votes: 167
payout: 28.117
---

steem.getAccountHistory has been limited to max 100 items (previously it was 10K) - thus many tools were affected, especially if the tools, scripts or services  were using the steemjs aka steem.getAccountHistory API:

The fix is simple, just change the limit to 100 and it should continue to work, but only slower (previously, one API gives you 10K records, but now, it is 100).

I have fixed the following Tools on the https://SteemYY.com (they are using [steemjs library](https://steemyy.com/steemjs/) and work in the browser aka clientside tools).

- [Steem Witness Information](https://steemyy.com/witness-data/)
- [Steem Blockchain Delegators Checker - Check Who Delegates SP to Your Steem Account](https://steemyy.com/delegators/)
- [Steem Conversations Viewer](https://steemyy.com/steem-conversations/)
- [Steem Blockchain Real time Lookup: Upvotes and Downvotes](https://steemyy.com/votes/)
- [Steem Account Transfer Viewer](https://steemyy.com/transfer-viewer/)
- [Steem Blockchain Witness Voting History](https://steemyy.com/witness-votes-history/)
- [Steem Account Information](https://steemyy.com/account/)

Chinese Version:
- [Steem 见证人信息](https://steemyy.com/witness-lookup/)
- [Steem 查看谁委派代理给你Steem Power？](https://steemyy.com/list-of-delegators/)
- [Steem 评论历史查看器](https://steemyy.com/steem-conversations-viewer)
- [Steem 区块链实时查询: 点赞和踩](https://steemyy.com/votes-lookup/)
- [Steem 钱包转帐查询工具](https://steemyy.com/advanced-transfer-viewer/)
- [Steem 见证人投票查询](https://steemyy.com/witness-votes/)
- [Steem 帐号信息](https://steemyy.com/account-data/)

See a full list of tools: [https://steemyy.com/list-of-tools.php](https://steemyy.com/list-of-tools.php)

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


-------------
