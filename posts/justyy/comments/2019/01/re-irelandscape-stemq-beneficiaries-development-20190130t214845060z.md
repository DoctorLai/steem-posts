---
type: comment
author: justyy
permlink: re-irelandscape-stemq-beneficiaries-development-20190130t214845060z
parent_author: irelandscape
parent_permlink: stemq-beneficiaries-development
root_author: irelandscape
root_permlink: stemq-beneficiaries-development
root_title: StemQ beneficiaries development
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-01-30T21:48:48Z'
updated: '2019-01-30T21:48:48Z'
url: /utopian-io/@irelandscape/stemq-beneficiaries-development#@justyy/re-irelandscape-stemq-beneficiaries-development-20190130t214845060z
app: steemit/0.1
children: 1
votes: 24
payout: 6.507
---

Thank you for your contribution @irelandscape 

1. A few places where you could replace `let` with `const`
2. You may want to use `steem.utils.validateAccountName` to validate the user name instead of `.acount.length >= 4`.
3. `onOK` and `mouted` are empty, do we really need them?
4. do we really need `this.form.beneficiaries = [...this.form.beneficiaries]`?
5. is there a chance that `max` could be negative?
6. a few more comments would be nice
7. maybe you can refactor and extract the logics to a few functions/modules so that you can unit test them.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-3-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
