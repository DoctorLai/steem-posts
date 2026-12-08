---
type: comment
author: justyy
permlink: re-raycoms-minecolonies-and-small-fixes-and-features-20190317t202621203z
parent_author: raycoms
parent_permlink: minecolonies-and-small-fixes-and-features
root_author: raycoms
root_permlink: minecolonies-and-small-fixes-and-features
root_title: Minecolonies & Small Fixes and Features
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-17T20:26:21Z'
updated: '2019-03-17T20:26:21Z'
url: /utopian-io/@raycoms/minecolonies-and-small-fixes-and-features#@justyy/re-raycoms-minecolonies-and-small-fixes-and-features-20190317t202621203z
app: steemit/0.1
children: 2
votes: 22
payout: 12.612
---

Thank you for your contribution.

1. I can see you add null checks and try to solve/fix the errors, but it is very dangerous, as you are explicitly hiding the errors. One better way would be to throw the exception and log it in upper application level.
2. Some paramters to method could be replaced with interfaces, so that you can unit tests them later with mocking.
3. public, static methods can be unit tested for example the `checkForListInInvAndRequest` especially you have made quite a lot of changes which need to be covered by tests.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-2-1-2-2-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
