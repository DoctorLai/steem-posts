---
type: post
author: ericandryan
permlink: 7-hpz800-sas-discovery-error-0x00000002-adaptor-0-port-0
title: '用了7年的HPZ800服务器坏了 (SAS Discovery Error 0x00000002: Adaptor 0, Port 0)'
category: cn
tags: [cn, hpz800, blog, wherein, whalepower]
created: '2023-01-08T23:09:48Z'
updated: '2023-01-08T23:09:48Z'
url: /cn/@ericandryan/7-hpz800-sas-discovery-error-0x00000002-adaptor-0-port-0
app: steemit/0.2
format: markdown
image: https://justyy.com/wp-content/uploads/2023/01/rip-hpz800-server-wechat-moment.jpg
children: 2
votes: 41
payout: 26.909
---

[caption id="attachment_61039" align="alignnone" width="1022"]<a href="https://justyy.com/wp-content/uploads/2023/01/rip-hpz800-server-wechat-moment.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/rip-hpz800-server-wechat-moment.jpg" alt="7年前买的，当时买的时候机器 应该是5岁 现在是12岁" width="1022" height="1080" class="size-full wp-image-61039" /></a> 7年前买的，当时买的时候机器 应该是5岁 现在是12岁[/caption]

前两天，我用了7年的<a href="https://justyy.com/archives/44781" title="HPZ800服务器主板太老不支持超过2TB的大硬盘">HPZ800服务器</a>突然就坏了，启动不了了，显示以下信息。当时远程链接突然就掉了，然后就再也连接不上了。以往也发生过这样的情况，我就得去车库一趟重启一下电脑。但是这一次不一样，一过去就发现以下黑屏了。

[caption id="attachment_61035" align="alignnone" width="1920"]<a href="https://justyy.com/wp-content/uploads/2023/01/sas-discovery-error-adapter.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/sas-discovery-error-adapter.jpg" alt="sas-discovery-error-adapter" width="1920" height="1080" class="size-full wp-image-61035" /></a> sas-discovery-error-adapter[/caption]

Serial ATA aHCI BIOS, Version iSrc 1.17_D 03112008
Copyright (c) 2003-2008 Intel Corporation
** This version supports only Hard Disk and CDROM drives **
Please wait. This will take few seconds.

Controller Bus#00, Device#1F, Function#02: 06 Ports
AHCI Bios not installed

LSI Corporation MPT SAS BIOS
MPTBIOS-6.22.00.00 (2008.04.10)
Copyright 2000-2008 LSI Corporation.

SAS discovery error 0x00000002 on adapter 0, port 0
enter the LSI Corp Configuration Utility to investigate!

Initializing.. Searching the devices at HBA 0...

我搜索了一下，大概就是可能接触不良，或者是啥 SAS Controller 控制器坏了。我原以为是灰尘或者接触不良，拿了吸尘器一顿狂吸，然后各种不知道啥的线拔了又插，甚至换了几个口插都没有啥卵用。于是做罢，把<a href="https://justyy.com/archives/44630" title="英国硬盘数据恢复失败的经验和教训">硬盘</a>拆了，祈祷不是硬盘坏了。

从HPZ800服务器上卸下来的硬盘: 三块西部数据2TB - 一个三星SSD 当C盘 还有一个1TB的移动三星SSD(买显示器的时候送的)
[caption id="attachment_61038" align="alignnone" width="1080"]<a href="https://justyy.com/wp-content/uploads/2023/01/harddrives-from-hpz800-server-rotated.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/harddrives-from-hpz800-server-rotated.jpg" alt="从HPZ800服务器上卸下来的硬盘: 三块西部数据2TB - 一个三星SSD 当C盘 还有一个1TB的移动三星SSD(买显示器的时候送的)" width="1080" height="608" class="size-full wp-image-61038" /></a> 从HPZ800服务器上卸下来的硬盘: 三块西部数据2TB - 一个三星SSD 当C盘 还有一个1TB的移动三星SSD(买显示器的时候送的)[/caption]

硬件坏了我不怕，数据丢了才可怕，还好我的大部分数据都在云上，桌面有备份，照片有备份，<a href="https://justyy.com/archives/46556" title="被动收入: 虚拟货币可以挣得12%年利率的利息 (DeFi 区块链金融产品)">虚拟货币</a>钱包密钥有备份, 所以目前看没啥损失. 不过我现在并没有搞RAID<a href="https://justyy.com/archives/4108" title="云VPS比传统VPS的好处 – 我为什么要再次迁移网站">硬盘冗余</a>，感觉并不是百分百安全。正好这次我朋友送我一个5口的硬盘盒，我可以研究一下弄一个软件 RAID。支持硬件RAID的硬盘盒很贵。

[caption id="attachment_61045" align="alignnone" width="1920"]<a href="https://justyy.com/wp-content/uploads/2023/01/nas-box-5-harddrives.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/nas-box-5-harddrives.jpg" alt="朋友送的硬盘盒可以插5个硬盘做NAS, 只能软件 RAID" width="1920" height="1080" class="size-full wp-image-61045" /></a> 朋友送的硬盘盒可以插5个硬盘做NAS, 只能软件 RAID[/caption]

放车库很多灰尘，也潮湿，我还开了抽湿机。
<a href="https://justyy.com/wp-content/uploads/2023/01/HPZ800-server-box-1.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/HPZ800-server-box-1.jpg" alt="" width="1920" height="1080" class="alignnone size-full wp-image-61042" /></a>

<a href="https://justyy.com/wp-content/uploads/2023/01/HPZ800-server-box-2.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/HPZ800-server-box-2.jpg" alt="" width="608" height="1080" class="alignnone size-full wp-image-61043" /></a>

<a href="https://justyy.com/wp-content/uploads/2023/01/HPZ800-server-box-3.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/HPZ800-server-box-3.jpg" alt="" width="608" height="1080" class="alignnone size-full wp-image-61044" /></a>

这机器用了7年有感情了，一直没舍得换，前两年换了硬盘，感觉可以再战几年 没想到这么快就嗝屁了。不过也好，在问题更大之前提醒我解决一下<a href="https://justyy.com/archives/5636" title="服务器无缘无故挂了第一步是检查硬盘空间">数据安全</a>的问题。

我这几天就只能用我那小电脑 <a href="https://justyy.com/archives/45399" title="通过 Mini PC (Windows 盒子) 远程连接车库的HPZ800服务器">Mini PC 盒子</a>主机，但是风扇一顿狂转，并不是长久之计，所以我下单了 <a href="https://justyy.com/archives/47233" title="微软顶配 Surface Studio Laptop 开箱和测评">Surface Laptop Studio</a>, 又买了一台。去年8月份买了一台被媳妇截胡拿去用了。

我媳妇问我那坏了的机器怎么处理，我说先放那儿，搞不好哪天就自己好了呢，好了我再放<a href="https://justyy.com/archives/3325" title="作为卖家如何在 EBAY上尽可能的保障自己的权利?">EBAY</a>上卖，或者装个LINUX继续放车库。HPZ800本来就是<a href="https://justyy.com/archives/45134" title="服务器搬到车库然后远程云桌面 Cloud Desktop">服务器</a>，只不过被我拿来装WINDOWS远程登陆当成云PC罢了。

谢谢<a href="https://justyy.com/archives/2223" title="HP Z800 机箱照">HPZ800</a>陪我了7年！

同步到博客: [https://justyy.com/archives/47835](https://justyy.com/archives/47835)
