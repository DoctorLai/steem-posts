---
type: post
author: ericandryan
permlink: 5cuicc-chatgpt
title: 整合 ChatGPT 到微信公众号机器人
category: cn
tags: [cn, chatgpt, blog]
created: '2023-04-02T10:01:21Z'
updated: '2023-04-02T10:01:21Z'
url: /cn/@ericandryan/5cuicc-chatgpt
app: steemit/0.2
format: markdown
image: https://justyy.com/justyy-wx2.jpg
children: 2
votes: 118
payout: 23.662
---

ChatGPT 很火也很适合整合到各种机器人上，比如 Telegram, Discord, Slack 等，我把它加到了我的<a href="https://justyy.com/archives/5229" title="微信公众号(justyyuk)机器人支持 STEEM 查询啦">微信公众号 justyyuk</a> 上了.

微信公众号 justyyuk: 小赖子的英国生活和资讯 - 扫码就能关注微信公众号，用 !ask 后加问题来向 ChatGPT 提问。
<img src="https://justyy.com/justyy-wx2.jpg" alt="微信公众号 justyyuk: 小赖子的英国生活和资讯"/>

时效性的问题答得不对，因为<a href="https://justyy.com/archives/61321" title="让ChatGPT给孩子讲讲什么是公司股票">ChatGPT</a>设定没法联网去搜索，即使你给它一个URL并让它访问总结，它也会有模有样的给你回答一个完全不相关的答案。
[caption id="attachment_61543" align="alignnone" width="1284"]<a href="https://justyy.com/wp-content/uploads/2023/04/wechat-chatgpt-outdated-answer.png"><img src="https://justyy.com/wp-content/uploads/2023/04/wechat-chatgpt-outdated-answer.png" alt="训练 ChatGPT3.5 的数据库还是基于2021年, 所以问它一些时效性的答案就给得不正确了" width="1284" height="2778" class="size-full wp-image-61543" /></a> 训练 ChatGPT3.5 的数据库还是基于2021年, 所以问它一些时效性的答案就给得不正确了[/caption]

限制了API的访问频率，并且缓存了答案，这样就能减少API的调用次数，能用得久一些。ChatGPT 同样问题是每次是会给出不一样的答案的。
[caption id="attachment_61542" align="alignnone" width="1284"]<a href="https://justyy.com/wp-content/uploads/2023/04/wechat-chatgpt-bot.png"><img src="https://justyy.com/wp-content/uploads/2023/04/wechat-chatgpt-bot.png" alt="暂时每1分钟问一个问题，同样的问题缓存了，减少API调用的次数" width="1284" height="2778" class="size-full wp-image-61542" /></a> 暂时每1分钟问一个问题，同样的问题缓存了，减少API调用的次数[/caption]

由于API调用的时间有时候会超过5秒，这样<a href="https://justyy.com/archives/2340" title="开启 微信公众号 – justyyuk !">微信公众号</a>就会显示超时，这种情况我暂时没有更好的处理方式，因为微信公众号是个人号，没法申请通过相应异步API的调用权限。异步API就是说可以让公众号主动给哪个用户发消息，而不是仅仅回复（5秒内）用户的消息。不过，一旦遇到超时的情况，之后再试几次往往就好了。

博客: [整合 ChatGPT 到微信公众号机器人](https://justyy.com/archives/61541)
