---
type: post
author: justyy
permlink: adding-downvote-mana-bar-in-account-and-witness-information-pages
title: Adding Downvote Mana Bar in Account and Witness Information Pages
category: busy
tags: [busy, witness-category, witness-tools, steemdev, development, programming, palnet, lassecash, sct, steemleo, marlians, zzan]
created: '2019-09-01T01:47:54Z'
updated: '2019-09-01T01:47:54Z'
url: /busy/@justyy/adding-downvote-mana-bar-in-account-and-witness-information-pages
app: busy/2.5.6
format: markdown
image: https://ipfs.busy.org/ipfs/Qmb2qsD4NxNmFL2gYD9Aak6HkiYXSd6brYDonxvySubhUM
children: 3
votes: 154
payout: 3.664
---

Since HF21, the downvote bar comes for free with 25% of the voting bar.

> Each user now has a mana pool specifically for down votes. This pool is 25% of the upvote mana pool. Downvotes will consume this mana first before consuming regular mana. When voting, 1/50th of the remaining mana is used for a 100% vote. The same math is used for downvote mana but multiplied by 4 because the downvote mana pool is 25% the size of the normal mana pool. The maximum of these values is used. When both mana pools are at 100%, the values are the same. When downvote mana runs out normal mana is used in the same manner as the current behavior.

I have added the downvote-bar to the following two pages:
1. Witness Information: https://steemyy.com/witness-data/justyy
2. Account Information: https://steemyy.com/account/justyy

![image.png](https://ipfs.busy.org/ipfs/Qmb2qsD4NxNmFL2gYD9Aak6HkiYXSd6brYDonxvySubhUM)

With steem-js, you can get the down-vote mana value with getAccounts API:

![image.png](https://ipfs.busy.org/ipfs/QmaXss72rpNE6KezUDgcrFEA6mPVQu7fmbhJjhGND9sfRm)

And also, you need the following two values: voting power and the voting mana

![image.png](https://ipfs.busy.org/ipfs/QmS61eD2fp6Fw1NNN1Y4fjRQWsNC9ZXZFTHMZXN8ZEr9CF)

So, we need to calculate the total upvote mana bar, multiply by 25% then we get the total downvote bar.

```
var current_mana = response[0].voting_manabar.current_mana;
var downvote_mana = response[0].downvote_manabar.current_mana;
var downvote_last_update_time = response[0].downvote_manabar.last_update_time;
var downvote_per = downvote_mana / (current_mana / (response[0].voting_power / 100) / 4);          
var secondsago = (new Date - new Date(downvote_last_update_time * 1000)) / 1000;
var pow = downvote_per * 100 + (10000 * secondsago / 432000);
pow = Math.min(pow / 100, 100).toFixed(2);
```

##  [Vote for me](https://steemconnect.com/sign/account_witness_vote?approve=1&witness=justyy) or [Set me as a witness Proxy](https://v2.steemconnect.com/sign/account-witness-proxy?proxy=justyy&approve=1) - Every vote counts! - Thank you!

## Your Vote is much appreciated, and every vote counts.
Check out [My Witness Page](https://steemyy.com/witness-data/justyy)

------------------------------------------------
### My Witness Campagin
Support me and my work: [my witness campagin](https://steemit.com/witness-category/@justyy/justyy-just-another-witness):

0. [One Year Witnessversary - A Great Start!](https://staging.busy.org/@justyy/one-year-winessversary-a-great-start)
1. voting me [here, or](https://steemconnect.com/sign/account_witness_vote?approve=1&witness=justyy)
2. voting me as a [proxy](https://v2.steemconnect.com/sign/account-witness-proxy?proxy=justyy&approve=1)

### Some of my contributions: 
1. [SteemIt Tools, Bots, APIs and Tutorial](https://helloacm.com/tools/steemit/)
2. [VPS Database](https://anothervps.com/vps-database/)
3. [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
4. [Cryptocurrency Discord Bot](https://discordapp.com/api/oauth2/authorize?client_id=417847038697406467&permissions=522304&scope=bot)
5. [SteemIt Discord Bot](https://discordapp.com/oauth2/authorize?client_id=418196534660694037&permissions=522304&scope=bot)

Join cnsteem Discord channel: https://discord.gg/SnNaaYS

------------------
### Vote for My Witness
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
Or [Vote @justyy via Steemconnect](https://steemconnect.com/sign/account-witness-vote?witness=justyy&approve=1) **Thank you!**
