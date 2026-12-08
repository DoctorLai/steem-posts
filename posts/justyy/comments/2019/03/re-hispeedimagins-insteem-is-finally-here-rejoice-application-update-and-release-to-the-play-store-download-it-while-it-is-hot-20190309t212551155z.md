---
type: comment
author: justyy
permlink: re-hispeedimagins-insteem-is-finally-here-rejoice-application-update-and-release-to-the-play-store-download-it-while-it-is-hot-20190309t212551155z
parent_author: hispeedimagins
parent_permlink: insteem-is-finally-here-rejoice-application-update-and-release-to-the-play-store-download-it-while-it-is-hot
root_author: hispeedimagins
root_permlink: insteem-is-finally-here-rejoice-application-update-and-release-to-the-play-store-download-it-while-it-is-hot
root_title: Insteem is finally here. Rejoice. Application update and release to the play store. Download it while it is hot.
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-09T21:25:54Z'
updated: '2019-03-09T21:25:54Z'
url: /utopian-io/@hispeedimagins/insteem-is-finally-here-rejoice-application-update-and-release-to-the-play-store-download-it-while-it-is-hot#@justyy/re-hispeedimagins-insteem-is-finally-here-rejoice-application-update-and-release-to-the-play-store-download-it-while-it-is-hot-20190309t212551155z
app: steemit/0.1
children: 2
votes: 22
payout: 12.626
---

Thank you very much for your contribution. I didn't know the Insteem app apart from esteem and parktio. But have to say that more competitions are good, at least for the steem community and steemians, we need more options.

1. You have a few commented-out code, including XML template. In general, it is not a good idea to have commented out code, as this will make the codebase messy.
2. What is 432000 magik number? you might want to define that as a constant.
3. The checks such as `result.user.reward_vesting_balance != "0.000000 VESTS"` looks very unstable, you might expect unexpected zeros sometimes - which might break the code.
4. At the level of such projects, I'd like to see some unit tests that cover your changes, at least to give some confidences.


Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
