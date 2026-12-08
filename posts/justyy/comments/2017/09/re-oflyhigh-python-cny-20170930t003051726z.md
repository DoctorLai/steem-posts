---
type: comment
author: justyy
permlink: re-oflyhigh-python-cny-20170930t003051726z
parent_author: oflyhigh
parent_permlink: python-cny
root_author: oflyhigh
root_permlink: python-cny
root_title: Python 随机选取元素的一些方法以及概率问题
depth: 1
category: cn
tags: [cn]
created: '2017-09-30T00:30:54Z'
updated: '2017-09-30T00:32:27Z'
url: /cn/@oflyhigh/python-cny#@justyy/re-oflyhigh-python-cny-20170930t003051726z
app: steemit/0.1
children: 1
votes: 2
payout: 0.617
---

> 其中一个步骤是从名单中随机选择部分用户去执行一些操作，而且要保证用户被选中的概率大致相等。

其实可以换个思路，先  random.shuffle 然后再取 前N 个。
