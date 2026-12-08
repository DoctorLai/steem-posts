---
type: comment
author: justyy
permlink: re-stoodkev-additional-endpoints-for-steemplus-backend-20180423t143614370z
parent_author: stoodkev
parent_permlink: additional-endpoints-for-steemplus-backend
root_author: stoodkev
root_permlink: additional-endpoints-for-steemplus-backend
root_title: Additional endpoints for SteemPlus backend
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-04-23T14:36:18Z'
updated: '2018-04-23T14:36:18Z'
url: /utopian-io/@stoodkev/additional-endpoints-for-steemplus-backend#@justyy/re-stoodkev-additional-endpoints-for-steemplus-backend-20180423t143614370z
app: utopian/1.0.0
children: 2
votes: 5
payout: 0.046
---

Thank you for your contribution. @steemsql  is not free anymore and thus we should be very careful in this as this potentially will make the API server a proxy between users and steemsql.  

However, as I understand this, it is useful to separate logics from the presentation, as you are using the APIs in Chrome extension, thus intelligent users may view-source and get the API directly.

On [here](https://github.com/stoodkev/steemplus-api/blob/master/routes/routes.js), line 86, you are missing a *(NOLOCK)* which might impose load to the steemsql server. And I am not sure this is the 'correct' way to get incoming delegation as you are making assumptions that the ID increases as the timestamp increases. You might want to look at alternative solution such as [here](https://stackoverflow.com/questions/43895890/sql-selecting-the-rows-with-max-timestamp-by-group?rq=1)


----------------------------------------------------------------------
Need help? Write a ticket on https://support.utopian.io.
Chat with us on [Discord](https://discord.gg/uTyJkNm).

**[[utopian-moderator]](https://utopian.io/moderators)**
