---
type: post
author: ericandryan
permlink: windows
title: 当电脑/Windows变慢时, 也许是该更新系统了
category: cn
tags: [cn, blog, windows, updates, pc, computer]
created: '2025-03-08T20:39:42Z'
updated: '2025-03-08T20:39:42Z'
url: /cn/@ericandryan/windows
app: steemit/0.2
format: markdown
image: https://justyy.com/wp-content/uploads/2025/03/windows-slow-install-updates-please-keep-your-computer-on.jpg
children: 0
votes: 122
payout: 24.301
---

我每天使用 <a href="https://justyy.com/archives/47233" title="微软顶配 Surface Studio Laptop 开箱和测评">Microsoft Surface Studio</a> 作为我的主要工作站，并且很少关闭或重启电脑，除非 Windows 强制更新。

最近，整个操作系统变得异常缓慢，Chrome 浏览器在加载包含大型表格的页面时甚至会导致系统冻结。一开始，我尝试关闭不必要的应用程序并清理一些内存，但问题依然存在。即使是简单的操作，比如在窗口之间切换或打开“开始”菜单，都变得迟缓无比。最终，我决定重启电脑，而一旦重启，Windows 立即开始安装更新。

更新完成后，系统恢复了正常，Chrome 不再卡顿，整体性能也大幅改善。这让我意识到，长时间不开机更新可能会导致系统性能逐渐下降。虽然 Windows 具备管理内存和资源的机制，但某些更新（尤其是涉及安全性、驱动程序或性能优化的<a href="https://justyy.com/archives/31896" title="计算机时钟不准确走得慢无法自动更新的原因和解决方法">更新</a>）可能需要重启后才能生效。

所以，如果你的操作系统开始变得缓慢或无响应，这可能是在提醒你该安装更新了。定期更新系统不仅能提升性能，还能增强安全性和稳定性。今后，我可能会改变自己不愿<a href="https://justyy.com/archives/63824" title="禁用Windows操作系统的自动更新重启机器">重启</a>的习惯，把定期更新作为维护电脑的一部分。

<h3>浏览器很吃内存</h3>
别一个系统很卡的原因就是浏览器不释放内存，因为长时间不重启/关电脑，也不关<a href="https://justyy.com/archives/64693" title="怎么样把Chrome插件Manifest版本2更新到3?">浏览器</a>，经常我的Chrome和Edge的浏览器都是很多标签页，虽然关了程序，但是浏览器还是会在内存中不能正确得到释放，我一般就是强制删掉Chrome/Edge浏览器<a href="https://justyy.com/archives/779" title="如何在 Linux 下 列出最耗资源的进程 (BASH 脚本)">进程</a>：

<pre lang=powershell>
taskkill /im:chrome.exe /f
taskkill /im:msedge.exe /f

## 或者直接一行终止 Edge/Chrome浏览器
taskkill /im:msedge.exe /im:chrome.exe /f
</pre>

[caption id="attachment_68177" align="alignnone" width="1442"]<a href="https://justyy.com/archives/68176/windows-slow-install-updates-please-keep-your-computer-on" rel="attachment wp-att-68177"><img src="https://justyy.com/wp-content/uploads/2025/03/windows-slow-install-updates-please-keep-your-computer-on.jpg" alt="Windows每段时间都要强迫我更新。" width="1442" height="799" class="size-full wp-image-68177" /></a> Windows每段时间都要强迫我更新。[/caption]

<h4>Windows操作系统</h4>
<ul>
<li><a href="https://justyy.com/archives/68176" title="当电脑/Windows变慢时, 也许是该更新系统了">当电脑/Windows变慢时, 也许是该更新系统了</a></li>
<li><a href="https://justyy.com/archives/66235" title="DirectX 诊断工具 dxdiag 查看系统信息">DirectX 诊断工具 dxdiag 查看系统信息</a></li>
<li><a href="https://justyy.com/archives/66212" title="在WSL中启用调试控制台">在WSL中启用调试控制台</a></li>
<li><a href="https://justyy.com/archives/65624" title="天热让笔记本电脑的CPU限速/Nvidia GPU显卡崩溃蓝屏">天热让笔记本电脑的CPU限速/Nvidia GPU显卡崩溃蓝屏</a></li>
<li><a href="https://justyy.com/archives/65299" title="提高Windows性能的两个小技巧: 关闭隐私设定+和更新优化">提高Windows性能的两个小技巧: 关闭隐私设定+和更新优化</a></li>
<li><a href="https://justyy.com/archives/64682" title="Windows小技巧: 启用[上帝模式]的控制面板">Windows小技巧: 启用"上帝模式"的控制面板</a></li>
<li><a href="https://justyy.com/archives/63830" title="Windows提高系统运行速度最简单粗暴的方法">Windows提高系统运行速度最简单粗暴的方法</a></li>
<li><a href="https://justyy.com/archives/63824" title="禁用Windows操作系统的自动更新重启机器">禁用Windows操作系统的自动更新重启机器</a></li>
<li><a href="https://justyy.com/archives/6874" title="在WINDOWS下如何释放被占用的TCP/UDP端口?">在WINDOWS下如何释放被占用的TCP/UDP端口?</a></li>
<li><a href="https://justyy.com/archives/5165" title="在Windows下最佳的Linux开发环境 WSL2">在Windows下最佳的Linux开发环境 WSL2</a></li>
<li><a href="https://justyy.com/archives/3475" title="怎么样去掉 Windows 10 锁屏 (Lock Screen) 下的广告?">怎么样去掉 Windows 10 锁屏 (Lock Screen) 下的广告?</a></li>
<li><a href="https://justyy.com/archives/1882" title="升级到WINDOWS10之后清理一下垃圾">升级到WINDOWS10之后清理一下垃圾</a></li>
</ul>

英文：<a href="https://helloacm.com/when-your-pc-slows-down-it-might-be-time-for-an-update/" title="When Your PC Slows Down, It Might Be Time for an Update" target=_blank>When Your PC Slows Down, It Might Be Time for an Update</a>
