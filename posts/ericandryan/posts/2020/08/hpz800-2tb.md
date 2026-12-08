---
type: post
author: ericandryan
permlink: hpz800-2tb
title: HPZ800服务器主板太老不支持超过2TB的大硬盘
category: cn
tags: [cn, wherein, wherein-daka, cn-reader, cn-curation, whalepower, blog, palnet]
created: '2020-08-25T18:28:33Z'
updated: '2020-08-25T18:28:33Z'
url: /cn/@ericandryan/hpz800-2tb
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/08/hpz800-server-2xCPU-xeon-5650.jpg
children: 0
votes: 85
payout: 16.416
---

我家里一直用的是<a href="https://justyy.com/archives/2333" title="给HPZ800主机配了 西捷 Seagate 2TB 混合硬盘 SSHD">HPZ800</a>服务器，很吵，很老，虽然这台服务器已经有十年之久（我在EBAY上买来用了五年多了），但是即使放到今天，这服务器速度依旧很快，很稳定。由于服务器用的是ECC较验内存，所以基本上不重启关机。

HPZ800主机有两个硬核CPU - 因特志强 <a href="https://justyy.com/archives/2142" title="入手 HP Z800 主机">X5650</a> - 每个CPU是12核。频率是2点67 GHz，在 Turbo 和超频下可以到3点6。但要注意用好一点的CPU风扇散热。一般CPU工作时候的最高温度不超过80度为最佳（高了也不会怎么样，顶多影响寿命）。

每个 X5650 有12核 - 两个就是 24核，在任务管理器里可以看到24个小窗口。
https://helloacm.com/wp-content/uploads/2020/08/hpz800-server-2xCPU-xeon-5650.jpg

如果只看到12核，则很有可能是系统没有开启Hyber Threading 超线程支持，首先在<a href="https://justyy.com/archives/31896" title="计算机时钟不准确走得慢无法自动更新的原因和解决方法">BIOS</a>需要开启。
https://helloacm.com/wp-content/uploads/2015/10/bios-hyperthreading.jpg

这个主机有四个硬盘槽 - 每个是 SATA 2接口，最高速率是 3Gb 每秒。
https://helloacm.com/wp-content/uploads/2015/11/hpz800-sata-drawers.jpg

最近我在AMAZON上买了2块希捷4TB的<a href="https://justyy.com/archives/44650" title="系统盘用上了2TB的SSD固态硬盘的确速度飞快">硬盘</a>，虽然希捷硬盘的故障返厂率很高，但是我想着用2块来做RAID 1镜像这样不至于数据丢失，凑合用着，不至于两块同时坏。
https://helloacm.com/wp-content/uploads/2020/08/raid-1-seagate-4-tb-hdd.jpg

然后，因为HPZ800主板过老，无法认得。主板的确是有点老，首先不支持 SATA 3最高6 Gb每秒的速度，而且没有最新的像PCIe这样的卡槽，也无法直接使用NVme的固态硬盘。
https://helloacm.com/wp-content/uploads/2020/08/dying-hdds-by-crystal-disk-info.jpg

还好我这几天把数据先搞出来了，两块老硬盘在工作了五年多后开始显示有问题了(<a href="https://justyy.com/archives/7272" title="如何延长硬盘的寿命 – 一定记得要备份">CrystalDiskInfo</a>硬盘检测软件显示了黄色的警告数据）。买了三块西部数据2TB的硬盘明天到后又能折腾一下了。

英文: <a href="https://helloacm.com/hpz800-server-does-not-support-hard-drives-larger-than-2tb/" rel="noopener noreferrer" target="_blank">HPZ800 Server Does Not Support Hard Drives Larger Than 2TB</a>

博客同步到:  [https://justyy.com/archives/44781](https://justyy.com/archives/44781)
