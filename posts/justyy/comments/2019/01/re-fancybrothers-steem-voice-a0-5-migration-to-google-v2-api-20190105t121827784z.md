---
type: comment
author: justyy
permlink: re-fancybrothers-steem-voice-a0-5-migration-to-google-v2-api-20190105t121827784z
parent_author: fancybrothers
parent_permlink: steem-voice-a0-5-migration-to-google-v2-api
root_author: fancybrothers
root_permlink: steem-voice-a0-5-migration-to-google-v2-api
root_title: Steem Voice A0.5 - Migration to Google V2 API
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-01-05T12:18:30Z'
updated: '2019-01-05T12:18:30Z'
url: /utopian-io/@fancybrothers/steem-voice-a0-5-migration-to-google-v2-api#@justyy/re-fancybrothers-steem-voice-a0-5-migration-to-google-v2-api-20190105t121827784z
app: steemit/0.1
children: 1
votes: 19
payout: 10.819
---

Thank you for your contribution. This is defintely a unique piece of work.

1.  It is in general a good practise to submit your changes in a separate branch, create a PR  and merge it - so you have a much cleaner commit logs in your master branch - and also it is easier to revert a set of changes if you decide to later.
2. It will be a good idea to extract the set of commands such as `ask('Would you like to confirm this upvote: %s...` and put them in a separate class, file or module, so that it will be easier to maintain.
3. I notice that the Google assistant is slightly laggy, any reasons/causes?
4. Also, you are using general exception e.g. `try .. catch` for some known issues, such as  user not registered. [General Exception](https://helloacm.com/throw-often-catch-rarely/) is bad.

Looking forward to your next contribution!


Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-3-2-2-2-2-).

---- 
Need help? Write a ticket on https://support.utopian.io/. 
Chat with us on [Discord](https://discord.gg/uTyJkNm). 
[[utopian-moderator]](https://join.utopian.io/)
