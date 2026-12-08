---
type: comment
author: justyy
permlink: re-miniature-tiger-block-ops-an-analysis-tool-account-creation-account-claiming-follows-unfollows-reblogs-power-ups-power-downs-and-more-1541238603758-20181103t101552298z
parent_author: miniature-tiger
parent_permlink: block-ops-an-analysis-tool-account-creation-account-claiming-follows-unfollows-reblogs-power-ups-power-downs-and-more-1541238603758
root_author: miniature-tiger
root_permlink: block-ops-an-analysis-tool-account-creation-account-claiming-follows-unfollows-reblogs-power-ups-power-downs-and-more-1541238603758
root_title: Block.ops - An Analysis Tool - Account Creation, Account Claiming, Follows, Unfollows, Reblogs, Power Ups, Power Downs and More!
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-11-03T10:15:54Z'
updated: '2018-11-03T10:15:54Z'
url: /utopian-io/@miniature-tiger/block-ops-an-analysis-tool-account-creation-account-claiming-follows-unfollows-reblogs-power-ups-power-downs-and-more-1541238603758#@justyy/re-miniature-tiger-block-ops-an-analysis-tool-account-creation-account-claiming-follows-unfollows-reblogs-power-ups-power-downs-and-more-1541238603758-20181103t101552298z
app: steemit/0.1
children: 3
votes: 20
payout: 9.573
---

Thank you very much for this intensive contribution. 

1. In `blockOps.js` you are using async/await - which is great but in `mongoblock.js` you are using Promise - which makes the code a lot messier.
2. sometimes you are using `==` to compare the boolean values (you should stick to `===`). 
3. and there is inconsistency of using semi-colon or not at each line. After JS-Minified, the JS code without semi-colons may have a problem.
4. Despite `let` in most places, you are also using `var` sometimes, in a for loop, please be noted that the `var` will lift up the variables and create unpredicted problems. It is in general a good practice to start using `let` or `const`.
5. Most functions are too big... You might want to break down a little bit - remember One function should only does one thing (Single Responsibility)

Overall, this is a nice piece of work!


Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2212121).

---- 
Need help? Write a ticket on https://support.utopian.io/. 
Chat with us on [Discord](https://discord.gg/uTyJkNm). 
[[utopian-moderator]](https://join.utopian.io/)
