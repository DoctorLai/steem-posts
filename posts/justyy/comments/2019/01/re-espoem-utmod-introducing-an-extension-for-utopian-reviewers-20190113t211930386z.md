---
type: comment
author: justyy
permlink: re-espoem-utmod-introducing-an-extension-for-utopian-reviewers-20190113t211930386z
parent_author: espoem
parent_permlink: utmod-introducing-an-extension-for-utopian-reviewers
root_author: espoem
root_permlink: utmod-introducing-an-extension-for-utopian-reviewers
root_title: 'UTmod: Introducing an extension for Utopian reviewers'
depth: 1
category: utmod
tags: [utmod]
created: '2019-01-13T21:19:33Z'
updated: '2019-01-13T21:19:33Z'
url: /utmod/@espoem/utmod-introducing-an-extension-for-utopian-reviewers#@justyy/re-espoem-utmod-introducing-an-extension-for-utopian-reviewers-20190113t211930386z
app: steemit/0.1
children: 4
votes: 22
payout: 15.744
---

Thank you for your contribution @espoem! Nice piece of work and great initiatives!

1. There are many chrome extension template generator for example [this](https://github.com/yeoman/generator-chrome-extension) seems a good one.
2. Next step is to publish in google webstore so it is easier for users to install the plugin - also, you might want to provide releases via tagging at [here](https://github.com/espoem/UTmod-extension/releases)
3. As you are using `npm` you might also want to configure the CI through `https://travis-ci.com` that will show a nice green build and passing if you have any unit tests.
4. Your `manifest.json` contains unnecessary permissions for example `unsafe-eval` is not required as far as I can see from your code.
5. Your `popup.js` should be related to the popup UI only and all other logics such as `getReviewCommentBody` could be better moved to a different module/file - which you can unit test if you do `module.exports`
6. +1 for the real time final score as this is currently missing from https://review.utopian.io/  @amosbastian 

Thanks! I will start using it next time!

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-1-2-2-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
