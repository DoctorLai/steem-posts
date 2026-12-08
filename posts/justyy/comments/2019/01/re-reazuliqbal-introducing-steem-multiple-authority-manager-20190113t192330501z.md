---
type: comment
author: justyy
permlink: re-reazuliqbal-introducing-steem-multiple-authority-manager-20190113t192330501z
parent_author: reazuliqbal
parent_permlink: introducing-steem-multiple-authority-manager
root_author: reazuliqbal
root_permlink: introducing-steem-multiple-authority-manager
root_title: Introducing Steem Multiple Authority Manager
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-01-13T19:23:33Z'
updated: '2019-01-13T20:58:06Z'
url: /utopian-io/@reazuliqbal/introducing-steem-multiple-authority-manager#@justyy/re-reazuliqbal-introducing-steem-multiple-authority-manager-20190113t192330501z
app: steemit/0.1
children: 2
votes: 25
payout: 15.779
---

Thank you for your contribution! Great work.

1. You might want to check the input using `steem.utils.validateAccountName` currently, any invalid account names including the prefix @ will cause a `TypeError: Cannot read property 'name' of undefined     at f.database.getAccounts.then (app.js:1)`error in the console - which is slient to users.
2. In fact, would it be better if your login requires actual validation via `steemconnect` so that users won't have to type in WIF everytime? Currently, it looks to me the login function is a bit fake... Look, I wished I can do this: LOL
![](https://cdn.steemitimages.com/DQmPyXZHFz9ZYWTiRt4MhCADbzha9PRJ7wkKqzQCNnPcPbR/image.png)
3. I would love to see a few unit tests in such kind of project - and it will be great if you can use `travis-ci.com` to set up a build system to boost some confidence.
4. It might be useful to consider using some front-end frameworks such as Vue or React, currently I can see you have some code mixing the presentation and logics using jQuery.

Great work! 

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-1-1-1-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
