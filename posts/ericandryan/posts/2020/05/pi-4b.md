---
type: post
author: ericandryan
permlink: pi-4b
title: 树莓PI-4b可以用来做桌面电脑了（孩子的启蒙电脑）
category: cn
tags: [cn, cn-curation, cn-reader, whalepower, raspberry-pi, desktop, cn-story]
created: '2020-05-10T18:59:09Z'
updated: '2020-05-10T18:59:42Z'
url: /cn/@ericandryan/pi-4b
app: steemit/0.2
format: markdown
image: https://justyy.com/wp-content/uploads/2020/05/raspberry-pi.jpg
children: 1
votes: 23
payout: 1.544
---

Raspberry PI (树莓派) 是英国发明的，在剑桥就有两个办公室，在购物商场也有个实体店。树莓PI从版本1出来（历经4代），我买了好几个不过由于之前的配置都不是很高，所以都积灰了。

树莓PI的一大优点是价格便宜，主机就一块小板，其中最便宜的是 PI-ZERO, 价格只需要5美元，甚至有的捆绑到杂志上，买杂志就送 PI-zero. 不过PI-zero只有512M内存，实在不适合做桌面电脑。

我上周在 raspberry-pi 官网上订了一套 树莓PI-4b。主机30多英镑，但是加上外配件：电源，micro-HDMI线, 风扇，透明架子，键盘+鼠标，还有64G的SD卡，一套下来除了显示器是自己家里的，一共大概120多英镑。

https://justyy.com/wp-content/uploads/2020/05/raspberry-pi.jpg

至今，最新模型 树莓PI-4b 有4G的内存，CPU是4核。装上 Raspbian 操作系统+预装软件可以拿来做娃的启蒙电脑。

https://justyy.com/wp-content/uploads/2020/05/raspberry-pi-4b-front.jpg

https://justyy.com/wp-content/uploads/2020/05/raspberry-pi-4b-back.jpg

<h3>树莓PI-4b的配置</h3>
CPU 处理器 – Broadcom BCM2711，四核Cortex-A72（ARM v8）64位SoC @ 1.5GHz
内存 – 1GB，2GB 或 4GB LPDDR4-2400 SDRAM
WiFI – 2.4 GHz和5.0 GHz IEEE 802.11ac无线，蓝牙5.0，BLE
以太网–千兆位
USB – 2个USB 3.0端口； 2个USB 2.0端口
GPIO接头– Raspberry Pi标准40针
HDMI – 2个micro-HDMI端口（最多支持4kp60）
显示端口– 2通道MIPI DSI
摄像头端口– 2通道MIPI CSI
音频– 4针立体声音频和复合视频端口
存储– Micro-SD卡插槽，用于加载操作系统和数据存储
杂项– H.265（4kp60解码），H264（1080p60解码，1080p30编码），OpenGL ES 3.0图形
操作系统–基于Debian Linux 10，还可以用Ubuntu, Windows 10 Server

<h3>树莓PI-4b桌面电脑</h3>
其实，本来我是想用它来远程登陆我的 <a href="https://justyy.com/archives/2223" title="HP Z800 机箱照">HP Z800</a>服务器的。现在的服务器使用5年了，让我放在卧室里，声音特别大（风扇噪音）。想着可以把服务器放在车库里，然后通过树莓PI远程登陆。其实这也是个很不错的选择。

碰巧儿子现在没有电脑，平时就是玩我的IPAD, 所以想着，这还是个不错的选择，优点是 <a href="https://justyy.com/archives/336" title="树莓PI B型增强型">树莓PI</a>很轻巧，没有噪音（加上风扇的噪音很小很小），容易设置，占用空间小。给娃玩很适合不过了。

我测试了一下，裸机几分钟后，<a href="https://justyy.com/archives/2376" title="5美元的 Raspberry PI – Zero 树莓PI">树莓PI</a>-4b的主板上的CPU还是很烫的，所以还是架上了风扇。

https://justyy.com/wp-content/uploads/2020/05/raspberry-pi-4b-.jpg

轻便的工作站，孩子们可以用<a href="https://justyy.com/archives/1848" title="在树莓PI (Raspberry) 上运行 Apache 服务器">树莓派</a>来玩些游戏，上上网 (Chromium 浏览器)，打点字(Libra Office办公软件) 学点编程 (Python) 啥的。

https://justyy.com/wp-content/uploads/2020/05/raspberry-pi-desktop.jpg

https://justyy.com/wp-content/uploads/2020/05/raspberry-pi-desktop-.jpg

4核，4G内存，很不错的配置了。
https://justyy.com/wp-content/uploads/2020/05/raspberry-pi-4b-htop.jpg

通过官网的 Raspberry PI Image Writer (镜像工具), 很方便的就能往SD卡里写操作系统，推荐 Raspbian Full, 预装了很多软件。

https://justyy.com/wp-content/uploads/2020/05/raspberry-pi-4b-pi-imager.jpg

https://justyy.com/wp-content/uploads/2020/05/raspberry-pi-4b-cpu-ram-and-sd.jpg

测试一下SD卡的读写速度：
<pre lang=bash>
pi@raspberrypi:~ $ dd if=/dev/zero of=test bs=64k count=16k conv=fdatasync
16384+0 records in
16384+0 records out
1073741824 bytes (1.1 GB, 1.0 GiB) copied, 41.0762 s, 26.1 MB/s
</pre>

https://justyy.com/wp-content/uploads/2020/05/start-menu-raspbian.jpg

https://justyy.com/wp-content/uploads/2020/05/raspbian-task-manager.jpg

配置还是很简单易懂的。
https://justyy.com/wp-content/uploads/2020/05/raspbian-configure.jpg

然后我平时也可以利用起来，可以<a href="https://justyy.com/archives/6571" title="很好用的取代 PuTTY 的SSH远程登陆软件 Termius">SSH远程</a>连接到树莓派-4b上。想想现在的孩子真是幸福，这么小的年纪就能有自己的电脑可以玩。这电脑的配置已经远远比我小时候的电脑快多了（在当时看来，树莓派就算得上超级电脑了）

希望能提起孩子的电脑兴趣，让他们能尽快学 <a href="https://justyy.com/archives/7234" title="做题送美人 Python 题解: (两质数相乘等于 707829217)">Python</a>编程！

同步到[博文](https://justyy.com/archives/44508)
