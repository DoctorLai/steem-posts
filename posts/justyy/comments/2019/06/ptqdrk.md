---
type: comment
author: justyy
permlink: ptqdrk
parent_author: mkt
parent_permlink: steem-engine-com-bugfix-and-mobile-optimization
root_author: mkt
root_permlink: steem-engine-com-bugfix-and-mobile-optimization
root_title: 'Steem-engine.com: Bugfix and Mobile Optimization'
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-06-27T00:09:18Z'
updated: '2019-06-27T00:18:03Z'
url: /utopian-io/@mkt/steem-engine-com-bugfix-and-mobile-optimization#@justyy/ptqdrk
app: steemit/0.1
children: 6
votes: 18
payout: 13.902
---

Thank you for your contribution.
1. using !important may be a code smell. https://css-tricks.com/when-using-important-is-the-right-choice/
2. it is good to know that .toFixed() has round-up, which reminds me to fix my [wallet tool](https://steemyy.com/wallet/) as well. You might unit-tests (or even TDD) this function. 
3. the `(3.1).toFixed(3)` will return "3.100" but your function will return "3.1"

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-3-2-2-2-3-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
