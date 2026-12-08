---
type: post
author: justyy
permlink: automate-freeze-balance-on-tron-blockchain-using-nodejs-with-tronweb-trongrid
title: Automate Freeze Balance on Tron Blockchain using NodeJs with TronWeb/TronGrid
category: programming
tags: [programming, tron, sct, whalepower, js, coding, upmefund, zzan]
created: '2021-06-13T01:06:30Z'
updated: '2021-06-13T10:36:33Z'
url: /programming/@justyy/automate-freeze-balance-on-tron-blockchain-using-nodejs-with-tronweb-trongrid
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 3
votes: 107
payout: 26.218
---

We want to freeze the available balance on <a href="https://helloacm.com/how-to-generate-an-account-on-tron-blockchain-using-python-sdk/" title="How to Generate an Account on Tron Blockchain using Python SDK?">Tron</a> Blockchain account: this involves first getting available balance using TronWeb NodeJs Library, and then build a transaction using the Transaction Builder, sign the Transaction, and finally broadcast it.

You can get a Free API Key on TronGrid. And you can install the tronweb library using npm. 

See following NodeJs code that freeze available balance on the given Tron wallet - you can do this every 24 hours. 

```
const TrxAccount = "TL3SEY2dn4VfXXXXXXXXXXXXXXXXXXXXX5nte";
const AppKey = 'Tron-Grid-App-Key' 
const privateKey = 'Private Key';

const TronWeb = require('tronweb');

const tronWeb = new TronWeb({
    fullHost: 'https://api.trongrid.io',
    headers: { "TRON-PRO-API-KEY": AppKey },
    privateKey: privateKey,
});

function getBalance(acc) {
    return new Promise((resolve, reject) =&gt; {
        tronWeb.trx.getBalance(acc).then(result =&gt; {
            resolve(result);
        })
    });
}

(async function() {
    const sun = await(getBalance(TrxAccount));
    const trx = tronWeb.fromSun(sun);
    console.log("Balance of SUN = " + sun + " or " + trx + " TRX");
    if (trx &gt;= 1) {
        const trans = await tronWeb.transactionBuilder.freezeBalance(sun, 3, "ENERGY", TrxAccount, TrxAccount, 1);
        const signedtxn = await tronWeb.trx.sign(trans, privateKey);        
        const receipt = await tronWeb.trx.sendRawTransaction(signedtxn);
        console.log(receipt);
        console.log(trx + " TRX frozon!");
    } else {
        console.log("Not enough to Freeze!")
    } 
})();
```

The balance is in the unit of SUN - which you can convert to TRX using tronWeb.fromSun. And the amount needs to be at last 1 TRX to freeze.

Example output:

```
Balance of SUN = 12301995 or 12.301995 TRX
{ result: true,
  txid:
   '77c74b7e76c12a61f10XXXXXXXXXXXXXXXXXXXXXXXXXX0f6829b74ed',
  transaction:
   { visible: false,
     txID:
      '77c74b7e76c12a61f10XXXXXXXXXXXXX5d0656e0f6829b74ed',
     raw_data:
      { contract: [Array],
        ref_block_bytes: '356b',
        ref_block_hash: '5aad1c587783fe84',
        expiration: 1623501405000,
        timestamp: 1623501348040 },
     raw_data_hex:
      '0a023XXXXXXXXXXXXXXXXXXXXXXXXXXXX1a02f',
     signature:
      [ '5316c2f09XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXda4c01' ] } }
12.301995 TRX frozon!
```

Reposted to [Blog](https://helloacm.com/automate-freeze-balance-on-tron-blockchain-using-nodejs-with-tronweb-trongrid/)


^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
- [Steem Blockchain Tools](https://steemyy.com)
- [Free Cryptos API](https://steemit.com/witness-category/@justyy/serverless-api-to-query-the-cryptos-and-fiat)
- [VPS Database](https://anothervps.com/vps-database/)
- [Computing Technology Blog](https://helloacm.com)
- [A few useless tools](https://helloacm.com/tools/)
- [And some other online software/tools](https://steakovercooked.com/Software.Home)
- [Merge Files/Videos](https://slowapi.com/merge-videos/)
- [LOGO Turtle Programming Chrome Extension](https://chrome.google.com/webstore/detail/logo-turtle-graphics/dcoeaobaokbccdcnadncifmconllpihp)
- [Teaching Kids Programming - Youtube Channel](https://www.youtube.com/channel/UCK2ugmUOoYne1qQfSAph4nQ?view_as=subscriber) and [All Contents](https://github.com/DoctorLai/Teaching-Kids-Programming/blob/main/README.md)

#### Delegation Service
1. [Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
