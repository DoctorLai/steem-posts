---
type: comment
author: justyy
permlink: re-petertag-steem-apps-discord-bot-utopian-io-submission-20190214t011126343z
parent_author: petertag
parent_permlink: steem-apps-discord-bot-utopian-io-submission
root_author: petertag
root_permlink: steem-apps-discord-bot-utopian-io-submission
root_title: Steem Apps Discord Bot - Utopian-io Submission
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-02-14T01:11:30Z'
updated: '2019-02-14T01:11:30Z'
url: /utopian-io/@petertag/steem-apps-discord-bot-utopian-io-submission#@justyy/re-petertag-steem-apps-discord-bot-utopian-io-submission-20190214t011126343z
app: steemit/0.1
children: 2
votes: 23
payout: 11.602
---

Thank you for your contribution @petertag ! 

1. The PR has been outside the 14-day window - but you 've made some great work here, so I'd give a few comments.
2. a few screenshots on discord could be useful for readers to understand how the bot actually works
3. `type == 4`, `type > 1` - magic numbers, could be replaced with meaningful names.
4. I'd expect to see some tests here using e.g. `mocha` or `chai`, and you could also set up a CI on https://travis-ci.com
5. could `msg.content` be null? should there be a null check? Also, you may use a regexp here e.g. `/^[!$].*/ to make your code look nicer.
6. For background discord bots, you may want to log to files instead of `console.log` 
7. ` if (args && Array.isArray(args)) {` is the `Array.isArray(args)` sufficient enough?
8. `color: 12607945` etc could be customized by moving it to a external json config.
9. Are you sure that in`qs[qs.length - 2]` , `qs` is at least 2 elements?

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/3-2-2-2-2-2-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
