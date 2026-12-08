---
type: post
author: justyy
permlink: best-way-to-cool-down-cpu-temperature-by-increasing-the-cpu-fan-speed-in-bios-of-hpz800-server
title: Best way to Cool Down CPU Temperature by Increasing the CPU Fan Speed in BIOS of HPZ800 Server
category: wherein
tags: [wherein, wherein-daka, whalepower, cpu, palnet, zzan, blog, technology]
created: '2020-10-06T18:27:36Z'
updated: '2020-10-06T18:30:03Z'
url: /wherein/@justyy/best-way-to-cool-down-cpu-temperature-by-increasing-the-cpu-fan-speed-in-bios-of-hpz800-server
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/10/hpz800-bios-turn-up-cpu-fan-speed-1024x768.jpg
children: 0
votes: 162
payout: 18.256
---

I was putting a physical Fan to cool down my twin Intel Xeon X5650 CPUs as well as the Graphic Card on the HPZ800 Server: <a href="https://helloacm.com/using-the-external-fan-to-cool-the-hot-amd-radeon-hd-6700-graphic-card/" title="Using the External Fan to Cool the Hot AMD Radeon HD 6700 Graphic Card">Using the External Fan to Cool the Hot AMD Radeon HD 6700 Graphic Card</a>. 

However, one problem is that the fan is noisy - and in hot summer, I do need the fan as badly as the CPU. Therefore, here is another way to cool down the CPU temperature - by simply increasing the speed of the CPU fan speed in BIOS:

<a href="https://helloacm.com/wp-content/uploads/2020/10/hpz800-bios-turn-up-cpu-fan-speed-scaled.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/10/hpz800-bios-turn-up-cpu-fan-speed-1024x768.jpg" alt="" width="680" height="510" class="alignnone size-large wp-image-112789" /></a>

By default, it is at the lowest level - which also means the noise is minimal. However, if i increase to level 3 - I will hear very obvious noise - and if it reaches level 5 - sounds like an airplane is taking off.

I take a step back as a compromise - setting the Fan level to 2, and now I do see the CPU temperature reducing on average 5 degree. Remember the maximum working temperature (healthy state) for <a href="https://helloacm.com/how-to-flash-upgrade-the-bios-for-hpz800-workstation-steps-by-steps/" title="How to Flash (Upgrade) the BIOS for HPZ800 Workstation, Steps by Steps?">X5650</a> CPU is 81.3 degree. 

Also, it is worth mentioning that the CPU will automatically adjust the fan levels upon the CPU <a href="https://helloacm.com/bash-command-to-find-out-the-ips-that-hit-your-server/" title="Bash Command to Find Out the IPs that Hit Your Server">High Spikes</a> where the CPUs are at the full power (95W times two) and surely it requires cooling down a bit faster than usual.

Use <a href="https://helloacm.com/software-speccy-for-hardware-information/" title="Software Speccy for Hardware Information">Speccy</a> or HWID Monitor to view the temperature of your PC/Server.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Computing and Technology](https://helloacm.com/best-way-to-cool-down-cpu-temperature-by-increasing-the-cpu-fan-speed-in-bios-of-hpz800-server/)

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

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!** and you can also vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
