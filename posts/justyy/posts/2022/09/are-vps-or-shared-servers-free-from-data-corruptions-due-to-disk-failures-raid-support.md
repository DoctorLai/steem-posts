---
type: post
author: justyy
permlink: are-vps-or-shared-servers-free-from-data-corruptions-due-to-disk-failures-raid-support
title: Are VPS or Shared Servers Free from Data Corruptions due to Disk Failures? (RAID Support)
category: vps
tags: [vps, raid, blog, servers, disk, failures]
created: '2022-09-03T22:14:33Z'
updated: '2022-09-03T22:14:33Z'
url: /vps/@justyy/are-vps-or-shared-servers-free-from-data-corruptions-due-to-disk-failures-raid-support
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2022/09/database.jpg
children: 1
votes: 162
payout: 28.067
---

The Dedicated Servers don't have direct hardware orchestration, thus we need to make sure the data is <a href="https://helloacm.com/personal-cloud-options-to-backup-data-and-photos/" title="Personal Cloud Options to Backup Data and Photos">backup</a> regually. It is highly recommended that we have the RAID in place to ensure data recovery in case one or more disk is failing.

<a href="https://helloacm.com/wp-content/uploads/2022/09/database.jpg"><img src="https://helloacm.com/wp-content/uploads/2022/09/database.jpg" alt="database" width="521" height="516" class="size-full wp-image-150968" /></a> 

For VPS or Shared Servers, due to virtualization, we don't access the host hardware directly. Thus, do we need to worry about the <a href="https://helloacm.com/personal-cloud-options-to-backup-data-and-photos/" title="Personal Cloud Options to Backup Data and Photos">disk failures</a>? Do the VPS hosting providers provide RAID support?

The TLDR is: yes, most VPS providers have <a href="https://helloacm.com/how-to-re-mount-a-raid-1-array-into-a-raid-0-on-linux-vps/" title="How to Re-mount a RAID-1 Array into a RAID-0 on Linux VPS?">RAID</a> in place so that when disks are failing, they are replaced in time. However, it is still highly recommended to backup data ourselves on our end (locally or on other cloud servers).

Here are a few answers from some <a href="https://anothervps.com/vps-database/" rel="noopener" target="_blank">VPS providers</a> when I asked them: May I have the confidence that the data stored on VPS is safe from the disk corruptions (HDD/SSD failures)?

Our nodes and backup servers run on RAID 10 storage with proactive RAID monitoring, with its own dedicated private backup network. We offer daily backups as a service. You also can take snapshots of your server. However, the above mentioned backup/snapshot features are only available for Scalable Cloud Servers. For VPS, it's recommended to take necessary backup locally on your end.

All our servers are Raid protected and we also provide snapshot backup.

Yes, it will be safe for sure. However, not everything is in our control. We assure that we could take alternative action for every challenge and issue.

Our storage plans have raid z2 configuration and we use RAID z1 in SSD plans, So data loss due to disk failure is very very minimal.

As an example, I have 20+ VPS servers, and three of them (different locations, different providers) are being used as a backup servers at the same time. Everyday, the cron job on all VPS servers will zip <a href="https://helloacm.com/common-mistakes-you-can-face-with-trying-to-switch-your-hosting-provider/" title="Common Mistakes You Can Face With Trying to switch Your Hosting Provider">databases</a>, and rsync all files to these three VPS servers.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 


Reposted to [Blog](https://helloacm.com/are-vps-or-shared-servers-free-from-data-corruptions-due-to-disk-failures-raid-support/)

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
