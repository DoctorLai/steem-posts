---
type: comment
author: justyy
permlink: re-dehenne-tasks-api-implementation-into-the-php-client-for-makerlog-20190309t210027955z
parent_author: dehenne
parent_permlink: tasks-api-implementation-into-the-php-client-for-makerlog
root_author: dehenne
root_permlink: tasks-api-implementation-into-the-php-client-for-makerlog
root_title: Tasks API implementation into the PHP Client for Makerlog
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-09T21:00:30Z'
updated: '2019-03-09T21:00:30Z'
url: /utopian-io/@dehenne/tasks-api-implementation-into-the-php-client-for-makerlog#@justyy/re-dehenne-tasks-api-implementation-into-the-php-client-for-makerlog-20190309t210027955z
app: steemit/0.1
children: 2
votes: 22
payout: 12.663
---

Thank you for your contribution.

1. The build is failing on the github page.
2. It would be nice to have some unit tests to cover the new classes you added.
3. The `refresh()` is actually clearing the caching (doesn't do what exactly it says), it would be better to move (or re-organise) the correct logics e.g the code in `getTaskdata` into this function.
4. Often, the chainning such as `$this->Makerlog->getRequest()->get('/tasks/sync/');` is a code smell, because something may be null in the middle, try to have `if null` check, then throw exception accordingly.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-2-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
