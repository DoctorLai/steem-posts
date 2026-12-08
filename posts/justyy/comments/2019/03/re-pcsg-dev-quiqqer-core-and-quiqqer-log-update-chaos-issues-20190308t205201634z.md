---
type: comment
author: justyy
permlink: re-pcsg-dev-quiqqer-core-and-quiqqer-log-update-chaos-issues-20190308t205201634z
parent_author: pcsg-dev
parent_permlink: quiqqer-core-and-quiqqer-log-update-chaos-issues
root_author: pcsg-dev
root_permlink: quiqqer-core-and-quiqqer-log-update-chaos-issues
root_title: QUIQQER Core and QUIQQER Log Update - Chaos issues
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-08T20:52:03Z'
updated: '2019-03-08T20:52:03Z'
url: /utopian-io/@pcsg-dev/quiqqer-core-and-quiqqer-log-update-chaos-issues#@justyy/re-pcsg-dev-quiqqer-core-and-quiqqer-log-update-chaos-issues-20190308t205201634z
app: steemit/0.1
children: 2
votes: 21
payout: 13.621
---

Thank you for your contribution.

1. you can write `$errorlevel |= E_WARNING`
2. you may want to cache / shorten the channel `self::getPackage()->getConfig()`,  does `getPackage()` return `null` sometimes?
3. you might consider using `let` or `const` to replace `var`.
4. have you considered using `async/await` to make your promises look nicer?
5. It is generally not a good idea to comment out the code. instead, code not needed should be just removed.
6. `$Parent->getAttribute('order_type')` can be extracted as a variable.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-1-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
