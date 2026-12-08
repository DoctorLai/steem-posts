---
type: post
author: ericandryan
permlink: cpu-bios-cpu
title: 最好的给CPU降温方法就是通过改BIOS里的CPU风扇速度
category: cn
tags: [cn, wherein, wherein-daka, whalepower, cn-curation, cn-reader, blog, technology]
created: '2020-10-06T18:51:48Z'
updated: '2020-10-06T18:51:48Z'
url: /cn/@ericandryan/cpu-bios-cpu
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/10/hpz800-bios-turn-up-cpu-fan-speed-1024x768.jpg
children: 1
votes: 95
payout: 10.697
---

家里的<a href="https://justyy.com/archives/2343" title="折腾, 升级 HPZ800 的BIOS固件">HPZ800</a>服务器啥都好，就是太吵。之前<a href="https://justyy.com/archives/44849" title="通过开机箱吹风扇来降低AMD显卡的温度">显卡温度</a>过高（可能是积灰的缘故）拿着电风扇对着机箱吹，就更吵了。

最近我发现CPU温度也偏高，因为一旦跑一些程序，CPU利用率上来了，CPU自动调节风扇就特别响，像飞机起飞的。而且温度也很容易升到80多度。我查了一下，因特志强<a href="https://justyy.com/archives/44781" title="HPZ800服务器主板太老不支持超过2TB的大硬盘">X5650</a>系列最高工作温度（健康温度）是81点3度。想着不能就这样放任它不管，于是想到了一招：

重启F10进BIOS设置，调节CPU默认风扇速度为2。当1的时候噪声最小-调整到最大的时候你能感觉到飞机起飞特别特别吵。
<a href="https://helloacm.com/wp-content/uploads/2020/10/hpz800-bios-turn-up-cpu-fan-speed-scaled.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/10/hpz800-bios-turn-up-cpu-fan-speed-1024x768.jpg" alt="" width="680" height="510" class="alignnone size-large wp-image-112789" /></a>

重新进入WINDOWS 10，用 <a href="https://justyy.com/archives/2331" title="推荐 Speccy 来查看系统信息">Speccy</a> 或 HW Monitor 软件检测平均温度能少个5度左右。

同步到博文：[最好的给CPU降温方法就是通过改BIOS里的CPU风扇速度](https://justyy.com/archives/45002)
英文：<a href="https://helloacm.com/best-way-to-cool-down-cpu-temperature-by-increasing-the-cpu-fan-speed-in-bios-of-hpz800-server/" rel="noopener noreferrer" target="_blank">Best way to Cool Down CPU Temperature by Increasing the CPU Fan Speed in BIOS of HPZ800 Server</a>
