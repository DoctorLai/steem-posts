---
type: comment
author: justyy
permlink: re-mahdiyari-5qcnzs-dblog-io-decentralized-blogging-platform-backend-improvement-20180717t045343464z
parent_author: mahdiyari
parent_permlink: 5qcnzs-dblog-io-decentralized-blogging-platform-backend-improvement
root_author: mahdiyari
root_permlink: 5qcnzs-dblog-io-decentralized-blogging-platform-backend-improvement
root_title: DBlog.io - Decentralized Blogging Platform - Backend improvement
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-07-17T04:54:03Z'
updated: '2018-07-17T04:54:30Z'
url: /utopian-io/@mahdiyari/5qcnzs-dblog-io-decentralized-blogging-platform-backend-improvement#@justyy/re-mahdiyari-5qcnzs-dblog-io-decentralized-blogging-platform-backend-improvement-20180717t045343464z
app: steemit/0.1
children: 0
votes: 9
payout: 0.046
---

Thank you for your contribution. 

1. magic numbers such as `if (nextPosts.length === 100) { startPermlink = nextPosts[99].permlink; startAuthor = nextPosts[99].author }`
2. why not `index = (index + 1) % maxIndex` instead of `if (index < maxIndex) index += 1 ; else index = 0`
3. why not use something like mongodb for better scaleablity. I am sure the table will become very huge and there will be performance issues later.
4. What is the innovation for this project? I have seen similar projects.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/3322232).

---- 
Need help? Write a ticket on https://support.utopian.io/. 
Chat with us on [Discord](https://discord.gg/uTyJkNm). 
[[utopian-moderator]](https://join.utopian.io/)
