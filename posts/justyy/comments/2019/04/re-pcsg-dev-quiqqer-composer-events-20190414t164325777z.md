---
type: comment
author: justyy
permlink: re-pcsg-dev-quiqqer-composer-events-20190414t164325777z
parent_author: pcsg-dev
parent_permlink: quiqqer-composer-events
root_author: pcsg-dev
root_permlink: quiqqer-composer-events
root_title: QUIQQER Composer Events
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-04-14T16:43:27Z'
updated: '2019-04-14T16:43:27Z'
url: /utopian-io/@pcsg-dev/quiqqer-composer-events#@justyy/re-pcsg-dev-quiqqer-composer-events-20190414t164325777z
app: steemit/0.1
children: 1
votes: 28
payout: 5.812
---

Thank you for your contribution.

I can see that you have replaced many instances of `array()` with `[]` but AFAIK, `array()` has a better backward compatibility. 

[Here](https://github.com/QUIQQER/composer/commit/843eb930aaf01aa51d34c166cadc2a605d7cccd9#diff-43a4a25b5920f2aec8a69de0c88e177cR436) a typo? `(!isset($matches[1]) || !isset($matches[1]) || !isset($matches[1]))`

Also, the usage of boolean parameters may be hint of code smell. See [this](https://medium.com/@amlcurran/clean-code-the-curse-of-a-boolean-parameter-c237a830b7a3)

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-3-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
