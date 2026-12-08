---
type: comment
author: justyy
permlink: re-pcsg-dev-user-api-implementation-into-the-php-client-for-makerlog-20190324t195945555z
parent_author: pcsg-dev
parent_permlink: user-api-implementation-into-the-php-client-for-makerlog
root_author: pcsg-dev
root_permlink: user-api-implementation-into-the-php-client-for-makerlog
root_title: User API implementation into the PHP Client for Makerlog
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-24T19:59:48Z'
updated: '2019-03-24T19:59:48Z'
url: /utopian-io/@pcsg-dev/user-api-implementation-into-the-php-client-for-makerlog#@justyy/re-pcsg-dev-user-api-implementation-into-the-php-client-for-makerlog-20190324t195945555z
app: steemit/0.1
children: 1
votes: 22
payout: 11.45
---

Thank you for your contribution.

1. I think this is a bit verbose `$Makerlog->getUsers()->getUserObject('dehenne');` instead, you can do `$Makerlog->getUserObject('dehenne');`
2. Your APIs contains a few duplicate pattern, which could be refactored. For example, `getRequests()`, `json_decode`, `try .. throw`
3. As I have always pointed out in your previous contributions, I'd like to see unit tests, which could be perfectly suitable to serve this purpose e.g. API design.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-2-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
