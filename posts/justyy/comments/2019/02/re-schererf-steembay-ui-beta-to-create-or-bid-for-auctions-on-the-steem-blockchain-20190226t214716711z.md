---
type: comment
author: justyy
permlink: re-schererf-steembay-ui-beta-to-create-or-bid-for-auctions-on-the-steem-blockchain-20190226t214716711z
parent_author: schererf
parent_permlink: steembay-ui-beta-to-create-or-bid-for-auctions-on-the-steem-blockchain
root_author: schererf
root_permlink: steembay-ui-beta-to-create-or-bid-for-auctions-on-the-steem-blockchain
root_title: steembay UI (Beta), to create or bid for auctions on the STEEM blockchain
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-02-26T21:47:21Z'
updated: '2019-02-26T21:47:21Z'
url: /utopian-io/@schererf/steembay-ui-beta-to-create-or-bid-for-auctions-on-the-steem-blockchain#@justyy/re-schererf-steembay-ui-beta-to-create-or-bid-for-auctions-on-the-steem-blockchain-20190226t214716711z
app: steemit/0.1
children: 2
votes: 22
payout: 10.25
---

Thank you @schererf for the contribution! I believe I got to know this idea when helping translating @arcange 's post long time ago and I am glad that this is actually alive, and yet for some time.

1. You can use async/await to replace your Promise
2. You can use `const` or `let` to replace the `var.
3. It is generally not a good idea to have a large commented-out of code.
4. `if (pDate === undefined || pDate === null) pDate = new Date();` could be better styled as something like `pDate = pDate || (new Date)` . Also the ES6 supports setting default values in the function parameter e.g. `function convertToDetailedDate(pDate = new Date())`
5. I expect to see some tests but couldn't find any despite that you have `ng test` in your readme.
6. Some of your parameters are tightly coupled with your functions you might want to define those parameters such as beneficials percentages in a JSON/XML config file. Similarly for messages you might want to localize them in a separate template file.

So... how to sell my old-goodies using steembay? is there a guide ?

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-1-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
