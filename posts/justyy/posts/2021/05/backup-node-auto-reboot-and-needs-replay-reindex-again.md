---
type: post
author: justyy
permlink: backup-node-auto-reboot-and-needs-replay-reindex-again
title: Backup Node Auto Reboot and Needs Replay/Reindex Again
category: witness-category
tags: [witness-category, witness, sct, whalepower, blog, steemit, steeem, upmefund]
created: '2021-05-22T04:56:36Z'
updated: '2021-05-22T04:56:36Z'
url: /witness-category/@justyy/backup-node-auto-reboot-and-needs-replay-reindex-again
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbPar3FjviuaFn2KHxsS88TifEvm1fSiGbaor9K6y22Qt/image.png
children: 14
votes: 100
payout: 34.739
---

I can't SSH to One of the Backup Witness Node yesterday even though i can [send a ping](https://helloacm.com/ping/)

I VNC to the server:


![image.png](https://cdn.steemitimages.com/DQmbPar3FjviuaFn2KHxsS88TifEvm1fSiGbaor9K6y22Qt/image.png)

apparently, the server has been auto-rebooted to emergency mode.

The steem blockchain data files are corrupted and can't be used (as expected). Last backup file was 6 months ago, so I decided to download a latest backup file from @ety001 's server.

I check the logs using `journalctl -xb` and found this:


![image.png](https://cdn.steemitimages.com/DQmVdSnwJh4GbjNGRSHSqamDCh2T1FfTsHEDFQfWwSvjHyS/image.png)

maybe CPU high spikes causing host to reboot the instance or the disk had issues. I'll find out what happens.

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
