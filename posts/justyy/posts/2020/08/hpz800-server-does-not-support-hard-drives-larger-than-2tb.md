---
type: post
author: justyy
permlink: hpz800-server-does-not-support-hard-drives-larger-than-2tb
title: HPZ800 Server Does Not Support Hard Drives Larger Than 2TB
category: wherein
tags: [wherein, wherein-daka, whalepower, hardware, blog, server, zzan, palnet]
created: '2020-08-25T15:25:15Z'
updated: '2020-08-27T16:00:54Z'
url: /wherein/@justyy/hpz800-server-does-not-support-hard-drives-larger-than-2tb
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/08/hpz800-server-2xCPU-xeon-5650.jpg
children: 8
votes: 140
payout: 34.048
---

I have been using HPZ800 Server for a long time (the server was first made in 2010 - and I purchased it on Ebay at 2015). The server is very powerful even it is today (10 years old).

The <a href="https://helloacm.com/flashing-the-bios-of-hpz800-server-to-3-61-rev-a/" title="Flashing the BIOS of HPZ800 Server to 3.61 Rev.A">HPZ800</a> server has two physical CPUs: 2 x intel XEON X5650 - peak frequency 2.67 GHz and with Turbo and Overclock - you can reach up to 3.6GHz (although you would need a more powerful CPU fan to prevent overheating) - the normal temparature for CPU is around 80 degrees.

One X5650 CPU has 12 cores so 2 CPUs show 24 cores in Task Manager
https://helloacm.com/wp-content/uploads/2020/08/hpz800-server-2xCPU-xeon-5650.jpg

However you have to turn on the Hyber Threading settings in <a href="https://helloacm.com/how-to-flash-upgrade-the-bios-for-hpz800-workstation-steps-by-steps/" title="How to Flash (Upgrade) the BIOS for HPZ800 Workstation, Steps by Steps?">BIOS</a> to utilitize 24 cores.
https://helloacm.com/wp-content/uploads/2015/10/bios-hyperthreading.jpg

There are 4 SATA-3 (Peak rate 3.0Gbp/s) hard drives slots
https://helloacm.com/wp-content/uploads/2015/11/hpz800-sata-drawers.jpg

I recently purchased 2 Seagate 4TB Harddrives - I know Seagate HDD has a higher failing rate (annual failure rate (AFR)) but I intended to use two to make a RAID 1 mirror using the Windows <a href="https://helloacm.com/how-to-use-windows-10-storage-space-to-combine-multiple-physical-harddrives/" title="How to Use Windows 10 – Storage Space to Combine Multiple Physical Harddrives?">Storage Space</a>.
https://helloacm.com/wp-content/uploads/2020/08/raid-1-seagate-4-tb-hdd.jpg

However, the HDDs are not recongized at all by the system. Therefore I have to replace them with Western Data (WD) 2TB HDD - I purchased 3 of them so that I can replace the dying HDDs (they have been running for more than 5 years and started recently to showing yellow warning signs by <a href="https://helloacm.com/software-review-crystal-disk-info-the-harddisk-viewer/" title="Software Review: Crystal Disk Info – the HardDisk Viewer">CrystalDiskInfo</a> software).

<a href="https://helloacm.com/wp-content/uploads/2020/08/dying-hdds-by-crystal-disk-info.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/08/dying-hdds-by-crystal-disk-info.jpg" alt="" width="689" height="699" class="alignnone size-full wp-image-91591" /></a>

I guess I was lucky this time because I managed to <a href="https://helloacm.com/replace-harddrives-when-crystaldiskinfo-shows-caution-health-status/" title="Replace Harddrives when CrystalDiskInfo Shows Caution Health Status">backup the data</a> from the HDD before it is about to die.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Blog](https://helloacm.com/hpz800-server-does-not-support-hard-drives-larger-than-2tb/)

<hr/>

Every little helps! I hope this helps!

**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
