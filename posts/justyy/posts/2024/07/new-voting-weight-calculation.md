---
type: post
author: justyy
permlink: new-voting-weight-calculation
title: New Voting Weight Calculation
category: witness
tags: [witness, witness-category, steem, steemit, steemitblog, voting, blog, steemyy]
created: '2024-07-20T17:05:36Z'
updated: '2024-07-20T17:16:21Z'
url: /witness/@justyy/new-voting-weight-calculation
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdSM66XymS9RdNLbwX4T9CZrroAVc2zqXEeX6thd73NHL/image.png
children: 4
votes: 174
payout: 36.989
---

Hey steemians!

## New Voting Weight Calculation
I feel like previousl rules are not clear, and may have a few different exceptions which makes it difficult to understand. So I have applied a new voting weight calculation immediately which is quite simple.

### Rule number 0
If you spam - you might be blacklisted.

### Rule number 1
If you delegate 160,000 SP, you will get 1 vote which is 100% a day.


### Rule number 2
You will get SP/150000 voting weight, for example, if you delegate 1500 SP, you will get 1%.

### Rule number 3
Min SP = 10 SP, anything below 10 SP will not be considered for voting.

### Rule number 4
If you delegate more than [1000 USD worth of SP](https://steemyy.com/api/steemit/1000usd.php), and you will get bonus 1% if you vote witness to @justyy or 5% if you set proxy to @justyy

You can vote @justyy or proxy to @justyy at [SteemitWallet](https://steemitwallet.com/~witnesses)


![image.png](https://cdn.steemitimages.com/DQmdSM66XymS9RdNLbwX4T9CZrroAVc2zqXEeX6thd73NHL/image.png)


### Rule number 5
The min voting calculation weight is 0.01% and the max is 99%.

### Rule number 6
All the weight will be adjusted based on the current voting power of @justyy

### The code

```js
// SP = user's delegated Steem Power to @justyy
// curVP = @justyy's current voting power
function getScore(SP, curVP) {
    if (delegateAtLeast_160000) {
        return 100;
    }

    let bonus = 0;
    if (votingWitness("justyy")) {
       bonus = 1;
    } else if (votingWitnessProxy("justyy")) {
       bonus = 5;
   }
    let score = (sp / 150000) * 100;
    if (bonus > 0) {
        if (delegateAtLeast_1000usd) {
            score += bonus;
        }
    }

    if (curVP >= 0) {
        score = score * curVP / 100;
    }  
    score = Math.min(score, 99);
    score = Math.max(score, 0.01);

    return score;
}
```

To delegate: [use this tool](https://steemyy.com/sp-delegate-form/?delegatee=justyy) or you can do it via [SteemItwallet](https://steemitwallet.com/)


![image.png](https://cdn.steemitimages.com/DQmUWGs2H2KH8SLT2a8LiTkazwpFhne44nZGZxmhxUGnU4R/image.png)


### Thank you for your support, any questions (inc missing votes) please comment below!

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to SOL Solana via [steem2sol](https://steemyy.com/steem2sol.php)!
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
