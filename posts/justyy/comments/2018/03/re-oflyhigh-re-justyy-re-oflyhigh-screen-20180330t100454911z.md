---
type: comment
author: justyy
permlink: re-oflyhigh-re-justyy-re-oflyhigh-screen-20180330t100454911z
parent_author: oflyhigh
parent_permlink: re-justyy-re-oflyhigh-screen-20180330t041127422z
root_author: oflyhigh
root_permlink: screen
root_title: 对懒人而言，screen 很简单(三板斧)
depth: 3
category: screen
tags: [screen]
created: '2018-03-30T10:04:57Z'
updated: '2018-03-30T10:04:57Z'
url: /screen/@oflyhigh/screen#@justyy/re-oflyhigh-re-justyy-re-oflyhigh-screen-20180330t100454911z
app: steemit/0.1
children: 0
votes: 0
payout: 0
---

奇怪了，我一直就是认为 & 和 bg 是可以的，今天查了一下:
- https://stackoverflow.com/questions/625409/how-do-i-put-an-already-running-process-under-nohup
- https://unix.stackexchange.com/questions/4004/how-can-i-close-a-terminal-without-killing-the-command-running-in-it
说了其实是可以通过 disown 这个命令实现同样的 nohup...
但是很奇怪是我并没有运行第三步，实际上一直都没有问题。难道我开了两个窗口，只要有一个开着就没事？
