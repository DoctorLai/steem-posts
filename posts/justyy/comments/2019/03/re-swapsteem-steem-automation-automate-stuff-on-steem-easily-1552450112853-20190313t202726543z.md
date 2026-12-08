---
type: comment
author: justyy
permlink: re-swapsteem-steem-automation-automate-stuff-on-steem-easily-1552450112853-20190313t202726543z
parent_author: swapsteem
parent_permlink: steem-automation-automate-stuff-on-steem-easily-1552450112853
root_author: swapsteem
root_permlink: steem-automation-automate-stuff-on-steem-easily-1552450112853
root_title: Steem Automation - Automate stuff on steem easily
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-13T20:27:27Z'
updated: '2019-03-13T20:27:27Z'
url: /utopian-io/@swapsteem/steem-automation-automate-stuff-on-steem-easily-1552450112853#@justyy/re-swapsteem-steem-automation-automate-stuff-on-steem-easily-1552450112853-20190313t202726543z
app: steemit/0.1
children: 2
votes: 20
payout: 13.767
---

Thank you for your contribution. The idea looks promising and interesting, although I haven't seen any examples in your repro or post.

1. You probably want to add a handler (or callback) to `getTransactions` so that the logics of handling the automation and the getting blocks/transactions can be separated.
2. inconsistent usage of `let` and `var`, and the line-ending semicolon.
3. You may want to re-format the `utils.js`, and add some comments and blank lines between functions.
4. private activekey, the steem node are better configured/stored off the source code e.g. env parameter
5.console.log could be replaced by a Logger object which we can decide where to log e.g. output to files.
6. commented-out code should be removed to keep your codebase clean.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/3-3-2-2-2-2-3-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
