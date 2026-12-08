---
type: comment
author: justyy
permlink: pv0dtp
parent_author: quantumdeveloper
parent_permlink: snake3d-released-version-1-0-containing-more-features-and-bug-fixes-repost
root_author: quantumdeveloper
root_permlink: snake3d-released-version-1-0-containing-more-features-and-bug-fixes-repost
root_title: 'Snake3D: Released Version 1.0 containing more features and bug fixes. [Repost]'
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-07-21T20:20:15Z'
updated: '2019-07-21T20:20:15Z'
url: /utopian-io/@quantumdeveloper/snake3d-released-version-1-0-containing-more-features-and-bug-fixes-repost#@justyy/pv0dtp
app: steemit/0.1
children: 2
votes: 27
payout: 7.815
---

Thank you for your contribution! Excellent/creative idea to bring the classic snake game to 3D.

1. I would expect unit tests to cover the behavior of snake movements and others.
2. I think you can simplify the logics of `move()` a lot if you use a double-ended queue to represent the body, in your case, the `seg`. Read more details at: [How to Design a Snake Game?](https://helloacm.com/how-to-design-a-snake-game/) i.e. you don't move the tails, you pop one from tail, and add a new one to the front.
3. many magic numbers need to be defined as constants.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-1-2-2-1-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
