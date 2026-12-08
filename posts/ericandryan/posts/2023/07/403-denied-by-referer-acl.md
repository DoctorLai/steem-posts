---
type: post
author: ericandryan
permlink: 403-denied-by-referer-acl
title: 如何解决微博视频下载出现的403错误(Denied by Referer ACL)?
category: cn
tags: [cn, wherein, blog, weibo, video, download]
created: '2023-07-16T12:14:06Z'
updated: '2023-07-16T12:15:27Z'
url: /cn/@ericandryan/403-denied-by-referer-acl
app: steemit/0.2
format: markdown
image: https://weibomiaopai.com/static/how-to-solve-403-denied-by-acl-video-download-error.gif
children: 5
votes: 415
payout: 24.41
---

<h3>解析视频URL：被Referer ACL拒绝</h3>
这段时间好多网友私信我说我弄的那个<a href="https://weibomiaopai.com/online-video-download-helper/weibo" rel="noopener" target="_blank">微博视频下载器</a>给出的视频地址不能用，链接打开后会显示 403 错误：

<pre>
错误：访问被拒绝
403禁止 - 您无权访问此服务器上的URL。
被Referer ACL拒绝
由Tengine驱动
CDN请求ID：4f85b09916894965379787892e

ERROR: ACCESS DENIED
403 Forbidden - You don't have permission to access the URL on this server. 
denied by Referer ACL
Powered by Tengine
CDN Request Id: 4f85b09916894965379787892e
</pre>

<h3>视频无法下载显示403/Denied by Referer ACL的原因</h3>
腾讯云或阿里云为了防止盗链 (hotlink protection) (减少服务器请求数 进而降低负载)。这里显示 Denied by Referer ACL就是比较简单的通过判断HTTP请求头(Head)中是否含有指定Referer值来判断请求是否有效。很可惜，在客服端Client并没有一个比较好的方法可以在请求头部中加入这个Referer值, 不过可以在服务器里转发请求然后顺便加上这个请求，比如可以<a href="https://helloacm.com/php-code-to-redirect-with-302-and-a-referer/" rel="noopener" target="_blank">通过这个PHP代码</a>。

<h3>如何解决403被Referer ACL拒绝的错误？</h3>
以下是你可以解决403禁止错误的方法，重定向原始链接并在请求头部中添加引用者/Referer。然后在新标签页中粘贴链接 - 请查看下面的视频。

[video width="1744" height="1174" mp4="https://helloacm.com/wp-content/uploads/2023/07/how-to-solve-403-denied-by-acl-video-download-error.mp4"][/video]

![](https://weibomiaopai.com/static/how-to-solve-403-denied-by-acl-video-download-error.gif)

<h4>视频下载相关技术帖子</h4>
视频下载相关的几个帖子: 

<ul>
<li><a href="https://justyy.com/archives/62600" title="如何解决微博视频下载出现的403错误(Denied by Referer ACL)?">如何解决微博视频下载出现的403错误(Denied by Referer ACL)?</a></li>
<li><a href="https://justyy.com/archives/4609" title="怎样通过 Workflow 应用来下载视频?">怎样通过 Workflow 应用来下载视频?</a></li>
<li><a href="https://justyy.com/archives/4121" title="如何下载 Instagram 视频?">如何下载 Instagram 视频?</a></li>
<li><a href="https://justyy.com/archives/3888" title="如何下载 汤不热 Tumblr 视频?">如何下载 汤不热 Tumblr 视频?</a></li>
<li><a href="https://justyy.com/archives/3868" title="如何下载 91 P*rn 视频?">如何下载 91 (P*rn) 视频?</a></li>
<li><a href="https://justyy.com/archives/3761" title="如何下载 微博秒拍/weibo miaopai 视频?">如何下载 微博/weibo秒拍miaopai视频?</a></li>
<li><a href="https://justyy.com/archives/2908" title="如何下载 网页中的 视频?">如何下载 网页中的 视频?</a></li>
<li><a href="https://justyy.com/archives/4480" title="如何通过微信公众号机器人下载视频?">如何通过微信公众号机器人下载视频?</a></li>
<li><a href="https://justyy.com/archives/4490" title="怎么样下载 美拍/meipai视频 (含 Javascript 代码)?">怎么样下载 美拍/meipai视频 (含 Javascript 代码)?</a></li>
<li><a href="https://justyy.com/archives/4494" title="如何下载解析 爱拍/aipai视频?">如何下载解析 爱拍视频? (aipai)</a></li>
<li><a href="https://justyy.com/archives/4500" title="如何下载解析 快手/kuaishou视频?">如何下载解析 快手视频? (kuaishou)</a></li>
<li><a href="https://justyy.com/archives/4502" title="第一视频的解析技巧">第一视频的解析技巧</a></li>
<li><a href="https://justyy.com/archives/4504" title="梨视频(PearVideo)下载解析的方法和技巧">梨视频(PearVideo)下载解析的方法和技巧</a></li>
<li><a href="https://justyy.com/archives/5615" title="说说我那复活的视频下载插件">说说我那复活的视频下载插件</a></li>
<li><a href="https://justyy.com/archives/5699" title="如何下载TED视频?">如何下载TED视频?</a></li>
</ul>

博客: <a href="https://justyy.com/archives/62600">如何解决微博视频下载出现的403错误(Denied by Referer ACL)?</a>

英文: <a target="_blank" href="https://helloacm.com/how-to-solve-403-forbidden-error-denied-by-referer-acl-when-downloading-weibo-video/" rel="noopener">How to Solve 403 Forbidden Error (Denied by Referer ACL) when Downloading Weibo Video?</a>

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>
<h3><a href="https://steemyy.com/steemit-tools/" rel="noopener" target="_blank">Steem</a> 坐火箭🚀!</h3>
<ul>
<li>您可以通过 <a href="https://steemyy.com/steemit-tools/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a> 交换 STEEM/SBD 到 Tether USDT (波场U, TRC-20)！</li>
<li>您可以通过 <a href="https://steemyy.com/steemit-tools/steem2trx.php" rel="noopener" target="_blank">steem2trx</a> 交换 STEEM/SBD 到 波场 TRX (TRON)！</li>
<li>您可以通过 <a href="https://steemyy.com/steemit-tools/steem2bts.php" rel="noopener" target="_blank">steem2bts</a> 交换 STEEM/SBD 到 比特股 BTS (BitShares)！</li>
<li>在 <a href="https://steemyy.com/steemit-tools/reg.php" rel="noopener" target="_blank">SteemYY</a> 免费注册 STEEM 帐户！</li>
</ul>
