---
type: comment
author: justyy
permlink: re-holger80-update-for-beem-post-reply-and-beneficiaries-commands-added-to-beempy-20181110t153614601z
parent_author: holger80
parent_permlink: update-for-beem-post-reply-and-beneficiaries-commands-added-to-beempy
root_author: holger80
root_permlink: update-for-beem-post-reply-and-beneficiaries-commands-added-to-beempy
root_title: update for beem - post, reply and beneficiaries commands added to beempy
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-11-10T15:36:15Z'
updated: '2018-11-10T15:36:15Z'
url: /utopian-io/@holger80/update-for-beem-post-reply-and-beneficiaries-commands-added-to-beempy#@justyy/re-holger80-update-for-beem-post-reply-and-beneficiaries-commands-added-to-beempy-20181110t153614601z
app: steemit/0.1
children: 1
votes: 21
payout: 8.043
---

Thank you for your contribution. I'm glad that BEEM is under active development regarding bug-fixes and new features. 

Regarding the method `beneficials`, you implemented in `cli.py`, could it be better if you extract the logics and put it somewhere not in the `cli.py` because it looks to me that the `cli.py` is the command line utility that should only handle the command line options etc - all other logics could be moved to other modules for better code resusablilty and code testing.

And also, `beneificals` and etc contains quite a lot of code with no comments.

How do you make sure these functions `beneificals`, `GetWitnesses`are not broken? e.g. I haven't seen unit tests covering these two newly-added methods.


Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2211222).

---- 
Need help? Write a ticket on https://support.utopian.io/. 
Chat with us on [Discord](https://discord.gg/uTyJkNm). 
[[utopian-moderator]](https://join.utopian.io/)
