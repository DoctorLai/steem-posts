---
type: comment
author: justyy
permlink: re-adasq-pure-edit-your-steem-posts-metadata-with-ui-20190310t203809820z
parent_author: adasq
parent_permlink: pure-edit-your-steem-posts-metadata-with-ui
root_author: adasq
root_permlink: pure-edit-your-steem-posts-metadata-with-ui
root_title: 'Pure: Edit your STEEM Posts metadata with UI'
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-10T20:38:12Z'
updated: '2019-03-10T20:38:12Z'
url: /utopian-io/@adasq/pure-edit-your-steem-posts-metadata-with-ui#@justyy/re-adasq-pure-edit-your-steem-posts-metadata-with-ui-20190310t203809820z
app: steemit/0.1
children: 1
votes: 19
payout: 13.498
---

Thank you for your contribution. It looks like a useful tool. Could you achieve this without the steem-keychain tool? To most users, they click the save-changes-button, and they are asked to install the steem-keychain first which they could have no idea and don't even bother to proceed further.  Maybe the steemconnect or steemit has some open APIs to broadcast the update for the json_meta field?

Your `getAuthorAndPermlink` function does not correspond to the comment ` it parses url to retrive author & and permlink` instead, it just gets rid of the `@` symbol. Is this function necessary? and have you considered the edge cases for the inputs?

I understand that this project is more about the UI (via React), have you thought about testing the product using some mocking frameworks?

Another small thing is that the mouse not showing correct pointer-style when hovering on the button and links.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-2-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
