---
type: comment
author: justyy
permlink: re-crokkon-steemrecovery-a-python-cli-to-recover-steem-accounts-1545996781750-20181228t124054147z
parent_author: crokkon
parent_permlink: steemrecovery-a-python-cli-to-recover-steem-accounts-1545996781750
root_author: crokkon
root_permlink: steemrecovery-a-python-cli-to-recover-steem-accounts-1545996781750
root_title: SteemRecovery - A Python CLI to recover Steem accounts
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-12-28T12:40:54Z'
updated: '2018-12-28T12:40:54Z'
url: /utopian-io/@crokkon/steemrecovery-a-python-cli-to-recover-steem-accounts-1545996781750#@justyy/re-crokkon-steemrecovery-a-python-cli-to-recover-steem-accounts-1545996781750-20181228t124054147z
app: steemit/0.1
children: 1
votes: 23
payout: 15.605
---

Thank you for your contribution.  I am sure this will help many steemians recover their account.

1. As I can see all the features are implemented in one single file, which is not easy to maintain and scale - you might want to break into modules.
2. No unit tests
3. Your functions like `stop_powerdown`, `remove_withdraw_vesting_routes` directly depend on `getpass` which relies on the user input.  This is not a good design as it is not easily unit test-able. Instead, you might want to pass `password` i.e. `getpass` so that you can test those functions.
4. `account.replace("@", "")` appears many many times - which should be extracted - avoid duplicate code, even it is one-line.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-2-2-).

---- 
Need help? Write a ticket on https://support.utopian.io/. 
Chat with us on [Discord](https://discord.gg/uTyJkNm). 
[[utopian-moderator]](https://join.utopian.io/)
