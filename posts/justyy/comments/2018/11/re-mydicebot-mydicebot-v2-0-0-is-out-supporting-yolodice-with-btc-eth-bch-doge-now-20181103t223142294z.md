---
type: comment
author: justyy
permlink: re-mydicebot-mydicebot-v2-0-0-is-out-supporting-yolodice-with-btc-eth-bch-doge-now-20181103t223142294z
parent_author: mydicebot
parent_permlink: mydicebot-v2-0-0-is-out-supporting-yolodice-with-btc-eth-bch-doge-now
root_author: mydicebot
root_permlink: mydicebot-v2-0-0-is-out-supporting-yolodice-with-btc-eth-bch-doge-now
root_title: MyDiceBot v2.0.0 is out - supporting YoloDice with BTC/LTC/ETH/DOGE NOW!
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-11-03T22:31:42Z'
updated: '2018-11-03T22:31:42Z'
url: /utopian-io/@mydicebot/mydicebot-v2-0-0-is-out-supporting-yolodice-with-btc-eth-bch-doge-now#@justyy/re-mydicebot-mydicebot-v2-0-0-is-out-supporting-yolodice-with-btc-eth-bch-doge-now-20181103t223142294z
app: steemit/0.1
children: 1
votes: 18
payout: 10.052
---

Thank you for your contribution.

1. You are committing everything in a single commit - and the commit message is not descriptive.
2. I would suggest creating a new branch, split your changes into several small commits and create a Pull Request, merge it to your master branch. As this will make your changes trackable, and easy to identify in the future.
3. I haven't found any useful comments in your commit. Comments are useful in the future even for your self to review your code.
4. There are some duplication code such as `checkParams`.
5. Each function should only does one single - single responsibility. For example, in your `checkParams` , you also console.log - which is not very good practice.
6. `isError` could be just one line of code - you could define as a function prototype.
7. In `setDatatable` you are directly setting HTML with CSS - which is mixing the presentation with logics - that is not recommended.. Try to use some JS frameworks e.g. Vue, React or, Angular.


Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2322244).

---- 
Need help? Write a ticket on https://support.utopian.io/. 
Chat with us on [Discord](https://discord.gg/uTyJkNm). 
[[utopian-moderator]](https://join.utopian.io/)
