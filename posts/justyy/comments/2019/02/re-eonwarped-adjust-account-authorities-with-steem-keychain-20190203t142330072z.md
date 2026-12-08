---
type: comment
author: justyy
permlink: re-eonwarped-adjust-account-authorities-with-steem-keychain-20190203t142330072z
parent_author: eonwarped
parent_permlink: adjust-account-authorities-with-steem-keychain
root_author: eonwarped
root_permlink: adjust-account-authorities-with-steem-keychain
root_title: Adjust Account Authorities with Steem Keychain
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-02-03T14:23:30Z'
updated: '2019-02-03T14:23:30Z'
url: /utopian-io/@eonwarped/adjust-account-authorities-with-steem-keychain#@justyy/re-eonwarped-adjust-account-authorities-with-steem-keychain-20190203t142330072z
app: steemit/0.1
children: 3
votes: 23
payout: 13.286
---

Thank you for your contribution! 

1. I find very little comments in your code, a little bit more would be nice for others to understand.
2. In general, you don't want to put too much code in the `case` - which bloats the entire switch statement - hard to maintain. You might want to extract the logics in a separate method - and unit test them.
3. You might want to add messages to hint the users what is going on, instead of throwing errors in the console see below.

![](https://cdn.steemitimages.com/DQmWSnxegBdBEkYwpf5Ex4aKYChaELVvSQSMyZzN8DJHuJ7/image.png)

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-2-2-2-1-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
