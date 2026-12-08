---
type: comment
author: justyy
permlink: re-pcsg-dev-quiqqer-matomo-with-new-e-commerce-tracking-20190314t213949334z
parent_author: pcsg-dev
parent_permlink: quiqqer-matomo-with-new-e-commerce-tracking
root_author: pcsg-dev
root_permlink: quiqqer-matomo-with-new-e-commerce-tracking
root_title: QUIQQER - Matomo - With new E-Commerce Tracking
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-14T21:39:54Z'
updated: '2019-03-14T21:39:54Z'
url: /utopian-io/@pcsg-dev/quiqqer-matomo-with-new-e-commerce-tracking#@justyy/re-pcsg-dev-quiqqer-matomo-with-new-e-commerce-tracking-20190314t213949334z
app: steemit/0.1
children: 1
votes: 20
payout: 10.107
---

Thank you for your contribution. I am taking [the changes from 1/Mar](https://github.com/QUIQQER/package-piwik/commits/master) for the review as the utopian guidance says a 14-day window.

1. In [here](https://github.com/QUIQQER/package-piwik/blob/ba4e455c01dd7765fa1742218216d14550f37f24/bin/eCommerceTracking.js#L55) you probably can check `product` for null only.
2. [here](https://github.com/QUIQQER/package-piwik/commit/bda1358061b8086ef12054d292d734aac9037f26) - you can convert the boolean to integer using `(boolean)` cast

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-3-2-3-2-3-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
