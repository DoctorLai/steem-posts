---
type: comment
author: justyy
permlink: re-raycoms-structure-backend-rework-20190302t194632671z
parent_author: raycoms
parent_permlink: structure-backend-rework
root_author: raycoms
root_permlink: structure-backend-rework
root_title: Structure Backend Rework
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-02T19:46:36Z'
updated: '2019-03-02T19:46:36Z'
url: /utopian-io/@raycoms/structure-backend-rework#@justyy/re-raycoms-structure-backend-rework-20190302t194632671z
app: steemit/0.1
children: 2
votes: 23
payout: 11.572
---

Thank you for your contribution! This looks like a big chunk of refactoring- need to add some tests to your new classes and code changes. 

You might want to extract this into a variable i.e. the `isBluePrintMissing` may be costly to run twice. Also, I have seen thise appearing more than once - which hints a code smell.
![](https://cdn.steemitimages.com/DQmevbQwjqN1Q8oQ172XH596z4fuoDGKg6QV933QooLv1Z8/image.png)

You may be able to unroll the loop i.e put the if outside the for loop to achieve a better performance here.
![](https://cdn.steemitimages.com/DQmRbbKDk77Roia3VF5RXCxRGQdJdPm7krJvptwEyxnRd1R/image.png)

I have seen code moving around and other bits of refactoring, as I have a bit concern that:  does it break existing tests, if there are any?

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-1-2-2-2-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
