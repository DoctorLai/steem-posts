---
type: comment
author: justyy
permlink: re-sagescrub-woocommerce-steem-payment-method-now-queries-3-exchanges-for-steem-sbd-prices-17-march-2019-20190317t203744115z
parent_author: sagescrub
parent_permlink: woocommerce-steem-payment-method-now-queries-3-exchanges-for-steem-sbd-prices-17-march-2019
root_author: sagescrub
root_permlink: woocommerce-steem-payment-method-now-queries-3-exchanges-for-steem-sbd-prices-17-march-2019
root_title: WooCommerce Steem Payment Method Now Queries 3 Exchanges for STEEM/SBD Prices - 17 March 2019
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-17T20:37:45Z'
updated: '2019-03-17T20:37:45Z'
url: /utopian-io/@sagescrub/woocommerce-steem-payment-method-now-queries-3-exchanges-for-steem-sbd-prices-17-march-2019#@justyy/re-sagescrub-woocommerce-steem-payment-method-now-queries-3-exchanges-for-steem-sbd-prices-17-march-2019-20190317t203744115z
app: steemit/0.1
children: 2
votes: 22
payout: 12.591
---

Thank you for your contribution.

1. I would suggest you manage your commits via Pull Requests i.e. you can create a branch and submit a PR to merge to your master branch - this way the branch will contain more descriptive commits instead of single big commit.
2. You three exchanges could all extend to a interface which has a `query_rates` function signature. So you code will be much more organized later when you want to switch exchanges.
3. You might want to look at the APIs from `coinmarketcap` that can be used to convert between any two currencies/fiat - not use USD/BTC, BTC/STEEM, or BTC/SBD
4. Getting medians may be better than averaging the rates from exchanges . Sometimes, one exchange may show up abnormal rates because of pumping.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-4-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
