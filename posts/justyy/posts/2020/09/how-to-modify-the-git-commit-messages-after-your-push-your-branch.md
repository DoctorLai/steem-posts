---
type: post
author: justyy
permlink: how-to-modify-the-git-commit-messages-after-your-push-your-branch
title: How to Modify the Git Commit Messages After Your Push Your Branch?
category: git
tags: [git, wherein, wherein-daka, whalepower, blog, technology, programming, software]
created: '2020-09-13T15:09:21Z'
updated: '2020-09-13T15:09:21Z'
url: /git/@justyy/how-to-modify-the-git-commit-messages-after-your-push-your-branch
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/09/git-commit-amend-message.jpg
children: 6
votes: 90
payout: 19.61
---

Git is a popular and widely used version control system. If you stage your local changes and commit it to local branch, you can change the commit message by:

```
git commit --amend "new message"
```

If you simply type without the message parameter:

```
git commit --amend
```

<a href="https://helloacm.com/how-to-prevent-commiting-to-master-develop-branch-by-accidents-using-pre-push-hooks-in-git/" title="How to Prevent Commiting to master/develop branch by Accidents using Pre-push Hooks in Git?">Git</a> will launch a text editor for you to change the commit message. You can edit and then save and exit (usually :wq for vim)

<a href="https://helloacm.com/wp-content/uploads/2020/09/git-commit-amend-message.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/09/git-commit-amend-message.jpg" alt="" width="657" height="676" class="alignnone size-full wp-image-91939" /></a>

This command only allows you  to amend the last commit - if you want to change multiple commit message you can <b>git rebase</b>

For example, you can change the last two commits:

```
git rebase -i HEAD~2
```

https://helloacm.com/wp-content/uploads/2020/09/git-rebase-i-commit-message.jpg

Then, you can <b>reword</b>, <b>drop</b>, or <b>squash</b> commit messages. You can also <b>exec</b> to run external command for example if you want to reword to a multiline commit message.

Once you have done changing the commit messages, you can <b>git push -f</b> to remote branch.

If you have a messy branch, it is recommended that you <b>git checkout -b NewBranch</b> then <b>git merge MessyBranch</b>, then you can squash your commit message by <b>git commit -m "Squashed new commit message"</b>.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Computing Technology](https://helloacm.com/how-to-modify-the-git-commit-messages-after-your-push-your-branch/)

---------------
Follow me for topics of [*Algorithms, Blockchain and Cloud.*](https://helloacm.com)
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Powerful and Bargin VPS on *[VPS Database](https://anothervps.com/vps-database/)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
