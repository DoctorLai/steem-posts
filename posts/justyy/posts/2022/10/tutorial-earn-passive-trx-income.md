---
type: post
author: justyy
permlink: tutorial-earn-passive-trx-income
title: 'Tutorial: Earn Passive TRX income'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, trx, passive-income, income, tron]
created: '2022-10-14T23:01:12Z'
updated: '2022-10-14T23:12:39Z'
url: /hive-102132/@justyy/tutorial-earn-passive-trx-income
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXXfRDzQrHDYEjQvrjsCA7qCZBP78JG55Z9sVPxntVq3C/image.png
children: 2
votes: 174
payout: 61.053
---

I received passive daily TRX in my wallet every day:

![image.png](https://cdn.steemitimages.com/DQmXXfRDzQrHDYEjQvrjsCA7qCZBP78JG55Z9sVPxntVq3C/image.png)

Here is how:

## Register STEEM account
If you don't have a STEEM account, you can register one using my tool: https://steemyy.com/reg.php

## Power Up and Earn TRX
Start writing posts on Steem Blockchain and remember to choose [Power Up 100% to receive TRX per 2 SP claim_rewards operation](https://steemit.com/hive-102132/@justyy/choose-100-power-up-to-support-steem-and-trx)

You can also upvote good contents (aka curation) and this rewards you SP (Steem Power)

## Freeze/Stake TRX
You can do this manually via Tronlink

![image.png](https://cdn.steemitimages.com/DQmajrN3Udgv47ah6wiWqweYx4ubcScUXr7vvZ1aguBvqPF/image.png)

And then you can choose Stake to Earn Bandwidth or Energy.

![image.png](https://cdn.steemitimages.com/DQmdNizoe9SGjz8ZYD8FgCosFQ89izn4ayZN2g7ZpafiyV5/image.png)

This can be done programatically ([Stake TRX](https://helloacm.com/automate-freeze-balance-on-tron-blockchain-using-nodejs-with-tronweb-trongrid/)):

```
const TrxAccount = "TRX WALLET";
const AppKey = '';
const privateKey = "<KEY>"

const TronWeb = require('tronweb');

const tronWeb = new TronWeb({
    fullHost: 'https://api.trongrid.io',
    headers: { "TRON-PRO-API-KEY": AppKey },
    privateKey: privateKey,
});

function getBalance(acc) {
    return new Promise((resolve, reject) => {
        tronWeb.trx.getBalance(acc).then(result => {
            resolve(result);
        })
    });
}

(async function() {
    const sun = await(getBalance(TrxAccount));
    const trx = tronWeb.fromSun(sun);
    console.log("Balance of SUN = " + sun + " or " + trx + " TRX");
    if (trx >= 1) {
        const trans = await tronWeb.transactionBuilder.freezeBalance(sun, 3, "BANDWIDTH", TrxAccount, TrxAccount, 1);
        const signedtxn = await tronWeb.trx.sign(trans, privateKey);
        const receipt = await tronWeb.trx.sendRawTransaction(signedtxn);
        console.log(receipt);
        console.log(trx + " TRX frozon!");
    } else {
        console.log("Not enough to Freeze!")
    }
})();
```

## Vote Super Representative
With Staked TRX, you can choose the Super Representatives (similar to Steem Witnesses) to vote. It is recommended to choose those who share 100% rewards.

You can do this via tronlink.
![image.png](https://cdn.steemitimages.com/DQmWDg6BudeqYKUnDkovD3hpfByS6TPXjoBrNfZauKHpaTT/image.png)

Allocate your votes:
![image.png](https://cdn.steemitimages.com/DQmSeSTM5vo8iezX67AnCKRDjLJkyCoQAzPiLGMUqBq6PMv/image.png)

Sign the transaction to confirm the votes:
![image.png](https://cdn.steemitimages.com/DQmPjRv8NhpJX6xXHgfSqaZixUeEcE3e91ZUd2BRWELGKNv/image.png)

## Claim the Rewards
The Rewards (TRX) can be claimed once per 24 hours. You can do it on tronscan:

![image.png](https://cdn.steemitimages.com/DQmRMXBFhryy6BkP1RsgQFjCgH95u2JErbdeFtYhKBUWXa3/image.png)

And this can be done programatically ([Claim TRX Rewards](https://helloacm.com/how-to-claim-the-witness-super-representative-voting-rewards-on-tron-blockchain-using-node-js-javascript/)):

```
const TrxAccount = "TRON WALLET";
const AppKey = '<KEY>';
const privateKey = '';

const fetch = require('node-fetch');
const url = 'https://api.trongrid.io/wallet/withdrawbalance';

const TronWeb = require('tronweb');

const tronWeb = new TronWeb({
    fullHost: 'https://api.trongrid.io',
    headers: { "TRON-PRO-API-KEY": AppKey },
    privateKey: privateKey,
});

async function claimRewards() {
  const options = {
    method: 'POST',
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'TRON-PRO-API-KEY': AppKey,
    },
    body: JSON.stringify({owner_address: TrxAccount, visible: true})
  };
  const res = await fetch(url, options);
  if (res.ok) {
    return await (res.json());
  }
}

(async function() {
    const tx = await claimRewards();
    if (tx.Error) {
        console.log(tx.Error);
    } else {
        console.log(tx);
        const signedtxn = await tronWeb.trx.sign(tx, privateKey);
        const receipt = await tronWeb.trx.sendRawTransaction(signedtxn);
        console.log(receipt);
    }
})();
```

And the daily passive TRX rewards can be staked again to earn more!

## Conclusion
That is it! Write good contents and upvote (curate) good contents on Steem Blockchain. Then besides the STEEM/SP/SBD, you will have 1 TRX per 2 STEEM.

Stake the TRX, Upvote the SR (Witnesses on Tron), and earn the passive TRX daily.

https://justyy.com/png/whale.png

<hr/>

@steemcurator01
@steemcurator02
@steemcurator03
@steemcurator04
@steemcurator05
@steemcurator06
@steemcurator07
@steemcurator08
@steemcurator09
@steemcurator10
@booming01
@booming02
@booming03
@booming04
@hungry-griffin

Follow me at [https://steemyy.com](https://steemyy.com)
And, don't forget, you can swap your STEEM to USDT (TRC-20) via [Super Easy/Handy Service to Convert your STEEM or SBD to USDT (TRC-20)](https://steemyy.com/steem2usdt.php)
