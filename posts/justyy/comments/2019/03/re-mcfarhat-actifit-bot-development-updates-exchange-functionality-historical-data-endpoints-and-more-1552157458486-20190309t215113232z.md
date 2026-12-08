---
type: comment
author: justyy
permlink: re-mcfarhat-actifit-bot-development-updates-exchange-functionality-historical-data-endpoints-and-more-1552157458486-20190309t215113232z
parent_author: mcfarhat
parent_permlink: actifit-bot-development-updates-exchange-functionality-historical-data-endpoints-and-more-1552157458486
root_author: mcfarhat
root_permlink: actifit-bot-development-updates-exchange-functionality-historical-data-endpoints-and-more-1552157458486
root_title: 'Actifit BOT Development Updates: Exchange Functionality, Historical Data, Endpoints & More'
depth: 1
category: actifit
tags: [actifit]
created: '2019-03-09T21:51:15Z'
updated: '2019-03-09T21:51:15Z'
url: /actifit/@mcfarhat/actifit-bot-development-updates-exchange-functionality-historical-data-endpoints-and-more-1552157458486#@justyy/re-mcfarhat-actifit-bot-development-updates-exchange-functionality-historical-data-endpoints-and-more-1552157458486-20190309t215113232z
app: steemit/0.1
children: 1
votes: 19
payout: 12.533
---

Thank you for your contribution.

1. there are quite a lot of `console.log`, as I understand this might be useful sometimes (are they visible to the end-users?), you might want to extract the logging function into a separate Logger class, which could be configured to write to log files (persistent for debuging purpose)
2. You might want to format your code, as some are not properly styled.
3. for Javascript, you might want to cache array length in a for loop such as `for (let i = 0, len = groupedTxs[index].length; i < len; i++) {`
4. Inconsistent usage of  semi-colon
5. `var` could be completely replaced by either `let` or `const`
6. commented out code that is misleading. such as 
![](https://cdn.steemitimages.com/DQmbPPPqEsZsPtHn8EaaTXJwVLEGHhQwBA5kk1m81qF38Pf/image.png)
7. Missing exception handling when e.g. MongoDB is not accessible.
8. Nested try-catch all catch [general exceptions](https://helloacm.com/throw-often-catch-rarely/) is not a good idea e.g. code-smell.
9. Regarding [this commit](https://github.com/actifit/actifit-bot/commit/57338fc896bb9fea13ffd17ec9555b01a6f504e9) not sure why it has shown changes even quite a lot of code are actually un-changed.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-1-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
