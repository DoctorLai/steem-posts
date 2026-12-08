---
type: post
author: ericandryan
permlink: raid-1
title: 手动RAID-1硬盘镜像(冗余备份)
category: cn
tags: [cn, wherein, life, blog, raid-1, raid, backup]
created: '2023-01-14T12:27:24Z'
updated: '2023-01-14T12:27:24Z'
url: /cn/@ericandryan/raid-1
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/01/raid-1.jpg
children: 0
votes: 90
payout: 25.856
---

你的数据如果只有一个备份，那丢了就没了，数据有多个<a href="https://justyy.com/archives/46272" title="搞了一个18TB的台式机硬盘当成云硬盘">异地备份</a>才能做到万无一失。

数据备份很重要，但有时候又不愿意花更多的钱放云上。我自己有付费购买 Google One (200GB 每月2.5英镑), 苹果 Apple iCloud 2TB (每月7英镑, 可供家庭分享)。免费用的还有 <a href="https://justyy.com/archives/2271" title="微软的 OneDrive 误认为文本是病毒">微软 One Drive</a> 32GB, Dropbox 28 GB (通过推荐链接挣了16个GB的空间)

平时有很多<a href="https://justyy.com/archives/45834" title="写在教娃编程视频300天">教娃视频</a> 照片等，体积不小，我不可能都放在云上，一个是一些较隐私的<a href="https://justyy.com/archives/4983" title="记录那些值得回忆的精彩瞬间">照片视频</a>等为了安全不上云，一个是体积实在是太大了，要是都上云了估计云的每月开销就贵了，用不起。

前几年丢过一次硬盘，还有一次<a href="https://justyy.com/archives/44630" title="英国硬盘数据恢复失败的经验和教训">硬盘坏了</a>被我折腾得数据一点都找不回来了（还花了300英镑尝试数据恢复），很多宝贵的照片和视频都没了，很可惜。

去年买了2个<a href="https://justyy.com/archives/46272" title="搞了一个18TB的台式机硬盘当成云硬盘">18TB的移动硬盘</a>，本来一个放车库，一个放家里的办公室里，前几周车库的<a href="https://justyy.com/archives/47835" title="用了7年的HPZ800服务器坏了 (SAS Discovery Error 0x00000002: Adaptor 0, Port 0)">HPZ800服务器</a>坏了，于是我就把那个18TB的硬盘也一并接到我那小电脑上。

然后就想到了RAID-1冗余。

[caption id="attachment_151834" align="alignnone" width="346"]<a href="https://helloacm.com/wp-content/uploads/2023/01/raid-1.jpg"><img src="https://helloacm.com/wp-content/uploads/2023/01/raid-1.jpg" alt="RAID-1 Mirror 磁盘冗余镜像" width="346" height="500" class="size-full wp-image-151834" /></a> RAID-1 Mirror 磁盘冗余镜像[/caption]

Windows自带的 <a href="https://justyy.com/archives/2378" title="用 Win 10 的 Storage Space 创建 软件 RAID">Storage Space</a> 是可以管理硬盘并将多个硬盘弄成(软件)冗余阵列 - 可以是 RAID-1镜像或者是其它的像RAID-5。但是有一个问题就是两个硬盘毕竟同时在一块使用。当设置好的时候在电脑上只能看到一个虚拟的RAID硬盘。不过好处是读写速度可能会改进，比如 如果选择RAID-1镜像，理论上读一个文件速度可以加快1倍。

[caption id="attachment_61090" align="alignnone" width="517"]<a href="https://justyy.com/wp-content/uploads/2023/01/raid-1-two-disks-mirror-manually.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/raid-1-two-disks-mirror-manually.jpg" alt="用两个硬盘来手动RAID-1冗余镜像" width="517" height="92" class="size-full wp-image-61090" /></a> 用两个硬盘来手动RAID-1冗余镜像[/caption]

其实可以手动简单的RAID-1，定时同步两硬盘的文件，可以用 FreeFileSync 这个软件来同步(还可以使用 G-Sync), 速度快。然后通过<a href="https://justyy.com/archives/2420" title="软件推荐: Crystal Disk Info 免费的一款硬盘信息查看利器">CrystalDiskInfo</a>来监测硬盘的健康，及时更换有问题的硬盘。

[caption id="attachment_61087" align="alignnone" width="904"]<a href="https://justyy.com/wp-content/uploads/2023/01/freefilesync.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/freefilesync.jpg" alt="FreeFileSync 磁盘同步软件" width="904" height="546" class="size-full wp-image-61087" /></a> FreeFileSync 磁盘同步软件[/caption]

这样手动RAID-1镜像的好处是两个硬盘并不需要同时挂接，如果你的数据大部分不会被更改比如电影照片音乐，那么甚至可以关掉一个<a href="https://justyy.com/archives/7272" title="如何延长硬盘的寿命 – 一定记得要备份">延长寿命</a>，只需要定期同步一下就好了。当然手动RAID-1镜像并不能享有读取速度的提升，毕竟在<a href="https://justyy.com/archives/301" title="步步高多媒体学生电脑(软驱1号) 或者98 DOS操作系统版本说明">操作系统</a>看来还是两个完全不同的硬盘。

[caption id="attachment_61089" align="alignnone" width="1346"]<a href="https://justyy.com/wp-content/uploads/2023/01/raid-1-on-crystaldiskinfo.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/raid-1-on-crystaldiskinfo.jpg" alt="用 CrystalDiskInfo 磁盘检测软件来看硬盘健康-及时替换掉有问题的硬盘" width="1346" height="702" class="size-full wp-image-61089" /></a> 用 CrystalDiskInfo 磁盘检测软件来看硬盘健康-及时替换掉有问题的硬盘[/caption]

[caption id="attachment_61088" align="alignnone" width="912"]<a href="https://justyy.com/wp-content/uploads/2023/01/freefilesync-completed.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/freefilesync-completed.jpg" alt="FreeFileSync RAID-1 数据同步完成" width="912" height="551" class="size-full wp-image-61088" /></a> FreeFileSync RAID-1 数据同步完成[/caption]

英文: <a href="https://helloacm.com/manual-raid-1-using-two-18tb-usb-external-hard-drive-hdd/" rel="noopener" target="_blank">Manual RAID-1 using Two 18TB USB External Hard Drive (HDD)</a>

同步到博客: [https://justyy.com/archives/61083](https://justyy.com/archives/61083)
