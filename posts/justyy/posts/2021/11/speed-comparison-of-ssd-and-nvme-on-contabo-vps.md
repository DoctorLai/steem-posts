---
type: post
author: justyy
permlink: speed-comparison-of-ssd-and-nvme-on-contabo-vps
title: Speed Comparison of SSD and NVme on Contabo VPS
category: vps
tags: [vps, nvme, ssd, blog, upfundme, zzan, palnet, wherein]
created: '2021-11-27T16:12:00Z'
updated: '2021-11-27T16:12:00Z'
url: /vps/@justyy/speed-comparison-of-ssd-and-nvme-on-contabo-vps
app: steemit/0.2
format: markdown
image: https://anothervps.com/wp-content/uploads/2021/11/hdd-vs-ssd-vs-nvme.jpg
children: 0
votes: 66
payout: 41.02
---

https://anothervps.com/wp-content/uploads/2021/11/hdd-vs-ssd-vs-nvme.jpg

Contabo VPS has offered options of choosing SSD and NVme. You can choose 100GB NVme or 400GB normal SSD.

Using <strong>dd</strong> command to test writing/reading speed on 1GB file for NVme:

dd if=/dev/zero of=test bs=64k count=16k conv=fdatasync
16384+0 records in
16384+0 records out
1073741824 bytes (1.1 GB, 1.0 GiB) copied, 2.22976 s, <strong>482 MB/s</strong>

Using dd to test reading/writing speed on 1GB file on SSD:

dd if=/dev/zero of=test bs=64k count=16k conv=fdatasync
16384+0 records in
16384+0 records out
1073741824 bytes (1.1 GB, 1.0 GiB) copied, 7.27682 s, <strong>148 MB/s</strong>

So, a quick result: the performance of a NVme disk on contabo server is roughly three times faster than a normal SSD.

See also: <a target="_blank" href="https://helloacm.com/testing-the-hddssd-disk-speed-on-vpsdedicated-server/" rel="noopener">Performance Testing the HDD/SSD/NVme Hard Disk speed on VPS/Dedicated Server</a>


Reposted: [https://anothervps.com/speed-comparison-of-ssd-and-nvme-on-contabo-vps/](https://anothervps.com/speed-comparison-of-ssd-and-nvme-on-contabo-vps/)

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
