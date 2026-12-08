---
type: post
author: justyy
permlink: tool-improvement-showing-resource-credit-in-witness-and-account-page
title: 'Tool Improvement: Showing Resource Credit in Witness and Account Page'
category: witness-category
tags: [witness-category, steemjs, steemitdev, steemdev, programming, witness, coding, rc]
created: '2023-09-08T20:24:12Z'
updated: '2023-09-08T20:24:12Z'
url: /witness-category/@justyy/tool-improvement-showing-resource-credit-in-witness-and-account-page
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdAU36vxJZX39AMgzQFT8fjgF4RVNiFCaSNVSbzsKeBu5/image.png
children: 2
votes: 139
payout: 27.659
---

I have added the information in both Account and Witness Page:

For example:

Account Page: https://steemyy.com/account/justyy
Witness Account Page: https://steemyy.com/witness-data/justyy

![image.png](https://cdn.steemitimages.com/DQmdAU36vxJZX39AMgzQFT8fjgF4RVNiFCaSNVSbzsKeBu5/image.png)

![image.png](https://cdn.steemitimages.com/DQmemmJKL6W8o3GwJVs1guEshEiZuWWUNXSZgzPhbH6jXBP/image.png)

PS: thanks to @steemchiller here is a way to get RC using existing steem-js library.

```js
steem.api.send(
   "rc_api",
   {
      method: "find_rc_accounts",
      params: { accounts: [ "justyy" ] }
   },
   ( err, result ) => { log(result)}
);
```

You can wrap it in a function:

```js
function findRcAccounts(accountName) {
    return new Promise((resolve, reject) => {
        steem.api.send(
            "rc_api",
            {
                method: "find_rc_accounts",
                params: { accounts: [accountName] }
            },
            (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(result);
                }
            }
        );
    });
}

// Example usage
findRcAccounts("justyy")
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.error("Error fetching RC account:", error);
    });
```


![image.png](https://cdn.steemitimages.com/DQmcb7cao5HvhUEFe1i64MFmLa1gAq9HdDugo5wqUkMXu3T/image.png)

<a href="https://steemyy.com/steemjs/?s=steem.api.send(%0D%0A%20%20%20%22rc_api%22%2C%0D%0A%20%20%20%7B%0D%0A%20%20%20%20%20%20method%3A%20%22find_rc_accounts%22%2C%0D%0A%20%20%20%20%20%20params%3A%20%7B%20accounts%3A%20%5B%20%22justyy%22%20%5D%20%7D%0D%0A%20%20%20%7D%2C%0D%0A%20%20%20(%20err%2C%20result%20)%20%3D%3E%20%7B%20log(result)%7D%0D%0A)%3B">SteemJs Playground</a>

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
