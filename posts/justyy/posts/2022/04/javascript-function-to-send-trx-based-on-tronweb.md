---
type: post
author: justyy
permlink: javascript-function-to-send-trx-based-on-tronweb
title: Javascript Function to Send Trx based on TronWeb
category: tron
tags: [tron, javascript, tronweb, tutorials, blog]
created: '2022-04-02T22:11:54Z'
updated: '2022-04-02T22:11:54Z'
url: /tron/@justyy/javascript-function-to-send-trx-based-on-tronweb
app: steemit/0.2
format: markdown
children: 0
votes: 116
payout: 30.167
---

Sending TRX coin on <a href="https://helloacm.com/how-to-claim-the-witness-super-representative-voting-rewards-on-tron-blockchain-using-node-js-javascript/" title="How to Claim the Witness (Super Representative) Voting Rewards on Tron Blockchain using Node Js (Javascript)?">TRON blockchain</a> is easy. We can use the TronWeb library and here is the Javascript function to send Trx to a Tron wallet address:

<pre lang=js>
async function sendTrx(fromAddress, toAddress, amount, privateKey, AppKey) {
  let headers = null;
  if (AppKey) {
      headers = { "TRON-PRO-API-KEY": AppKey };
  }
  const tronWeb = new TronWeb({
      fullHost: 'https://api.shasta.trongrid.io',
      headers: headers,   
      privateKey: privateKey,
  });
  const tradeobj = await tronWeb.transactionBuilder.sendTrx(
        tronWeb.address.toHex(toAddress),
        amount * 1000 * 1000,
        tronWeb.address.toHex(fromAddress)
  );
  const signedtxn = await tronWeb.trx.sign(
        tradeobj,
        privateKey
  );
  const receipt = await tronWeb.trx.sendRawTransaction(
        signedtxn
  );
  return receipt;
}
</pre>

Example usage:

<pre lang=js>
(async function() {
    const fromAddress = "TL.....";
    const toAddress = "TN.....";
    const amount = 1.2;
    const privateKey = "key";
    const AppKey = "Tron Pro API Key - Optional";
    await sendTrx(fromAddress, toAddress, amount, privateKey, AppKey);
})();
</pre>

You can sign up on TronGrid and get 3 free api key if you need more quota of API usage. For testnets such as Shasta or Nile, you don't need the Tron Pro API key.

Reposted to [blog](https://helloacm.com/javascript-function-to-send-trx-on-tron-blockchain-based-on-tronweb/)
