---
type: post
author: justyy
permlink: how-to-claim-the-witness-super-representative-voting-rewards-on-tron-blockchain-using-node-js-javascript
title: How to Claim the Witness (Super Representative) Voting Rewards on Tron Blockchain using Node Js (Javascript)?
category: sct
tags: [sct, programming, tron, javascript, blog, whalepower, upmefund, palnet]
created: '2021-06-15T08:50:27Z'
updated: '2021-06-15T08:50:27Z'
url: /sct/@justyy/how-to-claim-the-witness-super-representative-voting-rewards-on-tron-blockchain-using-node-js-javascript
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 4
votes: 222
payout: 22.947
---

In Tron Blockchain, you can <a href="https://helloacm.com/automate-freeze-balance-on-tron-blockchain-using-nodejs-with-tronweb-trongrid/" title="Automate Freeze Balance on Tron Blockchain using NodeJs with TronWeb/TronGrid">freeze</a> your TRX assets as either energy or bandwidth, and then vote for your preferred witnesses (or called SR = Super Representative). 

Each SR has a different ratio of voting distribution, and you can claim the rewards for your witness votes.

With the following Javascript code - you can run it at NodeJs e.g. node or nodejs.

It will first make a API call to trongrid to withdraw-balance, and it will return a JSON - which needs to be properly signed with your private key, and then final step is to broadcast the signed transaction.

```
const TrxAccount = "Tron Account";
const AppKey = 'Your APP Key at Tron Grid' 
const privateKey = 'Your Private Key (Active Key)';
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

Please note that you can only claim (withdraw) balance/rewards once every 24 hours. For example:

```
$ node claim-witness-voting-rewards.js 
{ visible: true,
  txID:
   'd0d64fbdc5bbXXXXXXXXXXXXXXXXXXXXXXXX2d6d8afa2d7c4e366ea',
  raw_data:
   { contract: [ [Object] ],
     ref_block_bytes: '37e4',
     ref_block_hash: '94da0dbee6007793',
     expiration: 1623503307000,
     timestamp: 1623503250641 },
  raw_data_hex:
   '0a0237e4220894daXXXXXXXXXXXXXXXXXXXXXXXXXXXXXa15416e7df7ae2caadc4d984697cf6dd3d483dc9fcce370d1c9d682a02f' }
{ result: true,
  txid:
   'd0d64fbdc5bbfd009674490e101a5XXXXXXXXXXXXXd7c4e366ea',
  transaction:
   { visible: true,
     txID:
      'd0d64fbdc5bbfXXXXXXXXXXXXXXXXXXXXXXXXX7c4e366ea',
     raw_data:
      { contract: [Array],
        ref_block_bytes: '37e4',
        ref_block_hash: '94da0dbee6007793',
        expiration: 1623503307000,
        timestamp: 1623503250641 },
     raw_data_hex:
      '0a0237e42208XXXXXXXXXXXXXXXXXXXXXXX416e7df7ae2caadc4d984697cf6dd3d483dc9fcce370d1c9d682a02f',
     signature:
      [ '19e22bbcf0caeXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX0755ba72c49cf1d8b594e01' ] } }

$ node claim-witness-voting-rewards.js 
{ Error:
   'class org.tron.core.exception.ContractValidateException : The last withdraw time is 1623503250000, less than 24 hours' }
```

Reposted to [Blog](https://helloacm.com/how-to-claim-the-witness-super-representative-voting-rewards-on-tron-blockchain-using-node-js-javascript/)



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
