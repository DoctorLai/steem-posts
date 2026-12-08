---
type: post
author: ericandryan
permlink: api
title: 比特币转帐API中的找零参数
category: cn
tags: [cn, bitcoin, btc, api, change, programming]
created: '2023-05-20T12:37:09Z'
updated: '2023-05-20T12:37:09Z'
url: /cn/@ericandryan/api
app: steemit/0.2
format: markdown
image: https://justyy.com/wp-content/uploads/2021/09/bitcoin2.jpg
children: 8
votes: 586
payout: 24.888
---

[caption id="attachment_45800" align="alignnone" width="1920"]<a href="https://justyy.com/wp-content/uploads/2021/09/bitcoin2.jpg"><img src="https://justyy.com/wp-content/uploads/2021/09/bitcoin2.jpg" alt="实体比特币(大饼)" width="1920" height="990" class="size-full wp-image-45800" /></a> 实体比特币(大饼)[/caption]

最近在研究怎么通过API来发送<a href="https://justyy.com/archives/45770" title="在亚马逊上买了一个实体比特币">比特币</a>, 看到了下面的示例代码:

<pre lang=js>
var transaction = new Transaction()
  .from(UXTOs)   // 提供可以使用的未使用交易输出的信息 unspent transaction outputs, UTXOs
  .to(receivingAddress, amount)   // 添加一个指定数量的 satoshis 的输出
  .change(changeAddress)   // 设置一个找零地址, 将剩余资金发送到该地址
  .sign(privateKey)   // 密钥签名
</pre>

<h3>怎么理解这里用到的 Change 参数-指定一个找零地址? </h3>
在以上 JavaScript 代码中, 用于将<a href="https://justyy.com/archives/31998" title="世界上总有些人不信比特币">比特币</a>从一个地址 UXTOs 发送到另一个地址. 如何解释"change"参数, 需要在其中指定剩余资金的去向?  

change方法用于指定交易的剩余资金的去向, 这些资金是在扣除交易金额和交易费用后的剩余资金. 

发送比特币时, 交易的输入通常是之前比特币交易中的未使用交易输出(unspent transaction outputs, UTXOs), 它们本质上是来自之前<a href="https://justyy.com/archives/4613" title="比特币钱包线上和线下有啥区别?">比特币</a>交易中未使用的资金.  from 方法用于指定要作为交易输入使用的钱包地址. 

to 方法用于指定接收方地址和要发送到该地址的<a href="https://justyy.com/archives/18782" title="贪心算法玩比特币玩的就是心跳">比特币</a>数量. change 方法用于指定找零钱用的的钱包地址, 即在扣除交易金额和费用后剩余资金的比特币地址. 

例如, 假设您要发送 0.1 BTC 到收件人地址, 并且您的输入地址中有 0.2 BTC. to 方法将指定收件人地址和 0.1 BTC, change 方法将指定您的找零地址, 剩余的 0.1 BTC 将发送到该<a href="https://justyy.com/archives/3734" title="我的比特币钱包">比特币钱包地址</a>. 

address 是找零地址, 在扣除交易金额和费用后剩余资金将发送到该地址. 该比特币<a href="https://justyy.com/archives/4852" title="小白教程 – 如何把 SBD或者STEEM转出到比特币钱包?">钱包地址</a>应该是您控制并具有私钥访问权限的地址, 以便在需要时稍后使用剩余资金. 

<h3>如果我不指定找零地址, 我会失去剩余的 0.1 BTC 吗? </h3>
是的, 如果您不指定找零地址, 扣除交易金额和费用后的输入剩余<a href="https://justyy.com/archives/1130" title="英国伴侣签证的资金证明">资金</a>将会丢失. 在我之前给出的例子中, 如果您不指定比特币找零钱地址, 剩余的 0.1 BTC 将会丢失. 

在发送<a href="https://justyy.com/archives/6379" title="公司今天上市,  我用比特币买了午餐 – Wirex 银行卡超级好用!">比特币</a>交易时, 始终指定找零地址非常重要, 以确保任何剩余资金都会返回到您控制的钱包地址. 找零地址应该是您可以访问(拥有私钥)的比特币钱包地址, 以便稍后在需要时使用剩余资金. 

值得注意的是, 一些<a href="https://justyy.com/archives/3734" title="我的比特币钱包">比特币钱包</a>软件可能会自动为您处理找零地址. 但是, 如果是自己写的的交易代码, 一定要确保在交易中指定一个找零地址, 以避免失去任何剩余资金. 

英文: <a target="_blank" href="https://helloacm.com/remember-to-specify-the-change-address-parameter-when-sending-funds-from-one-bitcoin-wallet-to-another-address/" rel="noopener">Remember to Specify the Change Address Parameter when Sending Funds from One Bitcoin Wallet to Another Address</a>
博客: <a href="https://justyy.com/archives/61689">比特币转帐API中的找零参数</a>

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>
<h3><a href="https://steemyy.com/steemit-tools/" rel="noopener" target="_blank">Steem</a> 坐火箭🚀!</h3>
<ul>
<li>您可以通过 <a href="https://steemyy.com/steemit-tools/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a> 交换 STEEM/SBD 到 USDT (TRC-20)！</li>
<li>在 <a href="https://steemyy.com/steemit-tools/reg.php" rel="noopener" target="_blank">SteemYY</a> 免费注册 STEEM 帐户！</li>
</ul>
