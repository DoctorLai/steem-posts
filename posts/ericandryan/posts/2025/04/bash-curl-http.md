---
type: post
author: ericandryan
permlink: bash-curl-http
title: 'BASH: 如何使用 cURL 命令获取 HTTP 响应代码?'
category: cn
tags: [cn, blog, bash, curl]
created: '2025-04-19T22:02:33Z'
updated: '2025-04-19T22:02:33Z'
url: /cn/@ericandryan/bash-curl-http
app: steemit/0.2
format: markdown
children: 0
votes: 168
payout: 23.176
---

检查运行 <a href="http://helloacm.com/curl/" title="curl command" rel="noopener" target="_blank">curl命令</a>  后的HTTP响应代码，您可以使用 curl 的 -w` 选项，这样可以指定自定义输出格式。以下是命令：

<pre lang=bash>
curl -o /dev/null -s -w "%{http_code}\n" &lt;URL&gt; 
</pre>

您可以将HTTP响应代码保存到<a href="https://justyy.com/archives/45174" title="通过BASH脚本显示树莓PI的温度和频率">BASH</a>变量中，如下所示：

<pre lang=bash>
resp=$(curl -o /dev/null -s -w "%{http_code}\n" &lt;URL&gt;) 
</pre>

解释：
<ul> 
<li>-o /dev/null: 丢弃响应体的输出。</li> 
<li>-s: 以静默模式运行curl（不显示进度或错误信息）。</li> 
<li>-w "%{http_code}\n": 仅输出HTTP响应代码。</li> 
</ul>

将 &lt;url&gt; 替换为您正在检查的实际URL。

<h3>如何获取HTTP响应代码和输出？</h3> 
如果您想同时获取HTTP输出，您需要使用 `-o` 来重定向输出。例如： 

<pre lang=bash>
resp=$(curl -s -w "%{http_code}" -o /tmp/curl_output.txt &lt;URL&gt;) 
</pre>

然后，BASH 变量 $resp 包含HTTP响应代码，而文件 /tmp/curl_output.txt 则会保存请求的输出文本。

<h4>BASH小技巧</h4>
<ul>
<li><a href="https://justyy.com/archives/68540" title="BASH: 如何使用 cURL 命令获取 HTTP 响应代码?">BASH: 如何使用 cURL 命令获取 HTTP 响应代码?</a></li>
<li><a href="https://justyy.com/archives/45174" title="通过BASH脚本显示树莓PI的温度和频率">通过BASH脚本显示树莓PI的温度和频率</a></li>
<li><a href="https://justyy.com/archives/6813" title="如何通过BASH命令把频繁访问服务器的IP找出来? ">如何通过BASH命令把频繁访问服务器的IP找出来? </a></li>
<li><a href="https://justyy.com/archives/2468" title="BASH编程: 计算一个文本文件中每个单词的频率">BASH编程: 计算一个文本文件中每个单词的频率</a></li>
<li><a href="https://justyy.com/archives/1830" title="LINUX BASH下的 大括号数组">LINUX BASH下的 大括号数组</a></li>
<li><a href="https://justyy.com/archives/1612" title="BASH 脚本 防止 iptablex 攻击">BASH 脚本 防止 iptablex 攻击</a></li>
<li><a href="https://justyy.com/archives/1569" title="BASH 脚本匹配 IP 地址的 简单例子 (正则表达式)">BASH 脚本匹配 IP 地址的 简单例子 (正则表达式)</a></li>
<li><a href="https://justyy.com/archives/779" title="如何在 Linux 下 列出最耗资源的进程 (BASH 脚本)">如何在 Linux 下 列出最耗资源的进程 (BASH 脚本)</a></li>
<li><a href="https://justyy.com/archives/66252" title="BASH: 通过dd命令测试硬盘读写速度/性能">BASH: 通过dd命令测试硬盘读写速度/性能</a></li>
<li><a href="https://justyy.com/archives/66248" title="判断服务器的硬盘类型: 是否是固态硬盘/NVMe">判断服务器的硬盘类型: 是否是固态硬盘/NVMe</a></li>
<li><a href="https://justyy.com/archives/1616" title="LINUX 命令 cowsay, cowthink 牛说/牛想">LINUX 命令 cowsay, cowthink 牛说/牛想</a></li>
<li><a href="https://justyy.com/archives/3034" title="BASH: 怎样通过curl命令查看服务器响应时间??">BASH: 怎样通过curl命令查看服务器响应时间??</a></li>
<li><a href="https://justyy.com/archives/1570" title="BASH: LINUX 下竖中指">BASH: LINUX 下竖中指</a></li>
</ul>

英文：<a href="https://helloacm.com/bash-how-to-get-http-response-code-using-curl-command/" title="How to Get HTTP Response Code using cURL Command?">How to Get HTTP Response Code using cURL Command?</a></url>
