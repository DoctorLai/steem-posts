---
type: post
author: justyy
permlink: delayed-swap-due-to-numeric-underflow-bug-by-using-tron-s-triggersmartcontract-method
title: Delayed Swap due to Numeric Underflow Bug by using Tron's triggerSmartContract Method
category: witness-category
tags: [witness-category, witness, steem, tron, steemitdev, steemit, steem2usdt, usdt]
created: '2023-04-29T08:56:21Z'
updated: '2023-04-29T09:00:00Z'
url: /witness-category/@justyy/delayed-swap-due-to-numeric-underflow-bug-by-using-tron-s-triggersmartcontract-method
app: steemit/0.2
format: markdown
children: 9
votes: 169
payout: 30.817
---

Yesterday, @steemit-market sent 20 STEEM to <a href="https://steemit.com/@steem2usdt" rel="noopener nofollow" target="_blank">@steem2usdt</a> because he/she wants to swap to USDT on Tron Blockchain (TRC-20), the status was showing "Pending Sent" in the <a href="https://steemyy.com/steem2usdt.php" title="Steem to USDT Swap Tool" rel="noopener nofollow" target="_blank">Steem to USDT Swap Tool</a>.

This isn't normal - I took a look and investigated, and found out the invoke of API <a href="https://helloacm.com/how-to-send-transfer-usdt-on-tron-blockchain-using-tronweb/" title="How to Send/Transfer USDT/USDD/USDC Tokens on Tron Blockchain using Tronweb (Javascript)?">triggerSmartContract</a> fails and says "Numeric Underflow" (Exception) see below

<pre lang=js>
const tx = await tronWeb.transactionBuilder.triggerSmartContract(
    CONTRACT, 'transfer(address,uint256)', options,
    [{
        type: 'address',
        value: toAddress
    }, {
        type: 'uint256',
        value: parseFloat(amount * 1000000)
    }],
    tronWeb.address.toHex(fromAddress)
);
</pre>

The triggerSmartContract method is used to trigger a smart contract on Tron Blockchain e.g. TRC-20. The TRC-20 USDT is a smart contract aka token, and we need to trigger the contract's method transfer in order to <a href="https://helloacm.com/function-to-return-the-usdt-usdd-contract-address-on-tron-blockchain-main-net-nile-shasta/" title="Function to Return the USDT/USDD/USDC Contract Address on Tron Blockchain (Main Net, Nile, Shasta)">send USDT tokens</a> from one address to another.

The USDT transaction was not showing on the tronscan (which is a <a href="https://helloacm.com/javascript-function-to-send-trx-on-tron-blockchain-based-on-tronweb/" title="Javascript Function to Send Trx on Tron Blockchain based on TronWeb">Tron Blockchain</a> Explorer) so it means the transaction fails locally and not yet pushed to the chain. 

The problem is that the amount due to floating precision cannot be safely represented in the current type. The "parseFloat" function is causing the problem (Numeric Underflow Exception) here. After changing it to <strong>parseInt</strong>, the fund was safely sent out to the destination wallet address (Tron). 

<strong>parseFloat</strong> method returns a float and <strong>parseInt</strong> returns a whole of integer. This is absolutely fine here because for example: 4.184999999 times 1000000 to convert to the SUN unit is 4184999.9999 which causes the underflow issue - but if we use <strong>parseInt</strong>, it will be 4184999 - or we can use the <strong>Math.round</strong> which rounds up to 41185000 and that is acceptable as well.

<h3>Robustness of the Swap Tool</h3>
This incident shows the correctness of the tool - only mark the status to "Sent" when the fund has been sent. The transactions on the <a href="https://helloacm.com/the-system-design-of-steem-blockchain-bots/" title="The System Design of Steem Blockchain Bots">steem blockchain</a> are immutable database records which we can easily scan or lookup, so are the ones on the Tron Blockchain.


--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Blog: [Delayed Swap due to Numeric Underflow Bug by using Tron's triggerSmartContract Method](https://helloacm.com/delayed-swap-due-to-numeric-underflow-bug-by-using-trons-triggersmartcontract-method/)

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
