---
type: post
author: ericandryan
permlink: cloudflare-worker-js-proxy
title: 科学上网 通过 CloudFlare Worker 搭建 Js Proxy代理
category: cn
tags: [cn, whalepower, js, proxy, wherein-daka, cn-curation, wherein, cn-reader]
created: '2020-07-14T21:08:57Z'
updated: '2020-07-14T21:08:57Z'
url: /cn/@ericandryan/cloudflare-worker-js-proxy
app: steemit/0.2
format: markdown
image: https://justyy.com/wp-content/uploads/2020/07/proxy.justyy.com_.jpg
children: 0
votes: 7
payout: 13.587
---

<a href="https://justyy.com/archives/4186" title="时刻拥抱新技术 – 享用 CloudFlare – WebP 图片优化">CloudFlare</a> 的 Worker 就是 Serverless (无服务器，所有程序跑在云端)。以前是付费的，现在免费了。免费帐号可以创建30个 Worker, 每个帐号每天可以有10万次免费请求。超过了可以配置 Fail Open (直接把请求转发给源站)  或者是 Fail Close（报错）

CloudFlare 的免费帐号申请几乎没有门槛，邮箱即可。不得不说非常容易就可以撸羊毛了。我们还可以把 Worker 脚本绑定到域名中，这样一来，一个域名，CF 提供了免费的 <a href="https://justyy.com/archives/1805" title="多IP设置SSL 的 SNI问题">SSL 安全证书</a>，也提供了让脚本运行的 Serverless 的服务器(在 CloudFlare 几百个 Edge 网络中)，不得不说，很是强大和方便。

根据 <a href="https://github.com/EtherDream/jsproxy/tree/master/cf-worker" rel="noopener nofollow noreferrer" target="_blank">Js Proxy 代码</a>搭建了一个 免费的代理，方便回国的时候科学上网 应急一下。原理就是通过 CF的节点进行代理，实际上我们并不需要租服务器，如果没有域名也可以直接用 CF 的 proxy.justyy.workers.dev 不过我直接就绑定了二级域名: <a href="https://proxy.justyy.com" rel="noopener noreferrer" target="_blank">proxy.justyy.com</a>。这样一来，好记。

我是CloudFlare的深度用户，所以一个月5美元我还是付得起的。希望这个工具能帮助到你，也希望你能喜欢。当然尽我可能得让这个工具可以维持运营下去，以后实在不行就放点广告。

https://justyy.com/wp-content/uploads/2020/07/proxy.justyy.com_.jpg

同步到[博文](https://justyy.com/archives/44577).
