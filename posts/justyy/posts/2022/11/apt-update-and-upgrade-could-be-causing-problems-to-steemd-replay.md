---
type: post
author: justyy
permlink: apt-update-and-upgrade-could-be-causing-problems-to-steemd-replay
title: apt update and upgrade could be causing problems to steemd (replay)
category: witness-category
tags: [witness-category, witness, steemd, blog]
created: '2022-11-14T22:50:24Z'
updated: '2022-11-14T22:50:24Z'
url: /witness-category/@justyy/apt-update-and-upgrade-could-be-causing-problems-to-steemd-replay
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcy6G7BF6d2cuZJsm39zwa79SkSWadxeEGMHuGk9WnRHM/image.png
children: 4
votes: 137
payout: 30.689
---

I run a `apt update` and `apt upgrade` on a backup server, and soon I realized that it might cause problems to the steemd process.

And indeed, the steemd process was sent a signal **SIGTERM* - which allows a graceful exit.
![image.png](https://cdn.steemitimages.com/DQmcy6G7BF6d2cuZJsm39zwa79SkSWadxeEGMHuGk9WnRHM/image.png)

And a restart should continue to work - however, not all occurences are so lucky so you might end up with broken/corrupt database.

<hr/>

### [Steem](https://steemyy.com) to the Moon!
