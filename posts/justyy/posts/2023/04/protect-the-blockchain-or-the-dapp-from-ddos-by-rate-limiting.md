---
type: post
author: justyy
permlink: protect-the-blockchain-or-the-dapp-from-ddos-by-rate-limiting
title: Protect the Blockchain or the DApp from DDOS by Rate Limiting?
category: steem
tags: [steem, blockchain, ddos, rate-limit, dapp, steemdev, steemit, steemitdev]
created: '2023-04-25T19:45:18Z'
updated: '2023-04-25T19:45:18Z'
url: /steem/@justyy/protect-the-blockchain-or-the-dapp-from-ddos-by-rate-limiting
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/04/asking-chatgpt-what-is-rate-limiting-on-steem-blockchain.jpg
children: 12
votes: 314
payout: 29.87
---

The  Steem Blockchain is Ideal for DAPP (Distributed Application) - 3 seconds a block.  And it means that we don't need to "<a href="https://helloacm.com/easy-rate-limit-in-php-using-simple-strategy-an-api-example/" title="Easy Rate Limit in PHP using Simple Strategy – An API Example">Rate Limit</a>" the DAPP in most cases as the chain enforces the 3 second rule.

Take the <a href="https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/" title="Integrating ChatGPT Prompt AI to STEEM blockchain">ChatGPT App</a> on the Steem blockchain as an example, any steem account can only post 1 comment <a href="https://helloacm.com/awk-tutorial-how-often-do-you-generate-a-witness-block-steemit/" title="AWK Tutorial: How often do you generate a Witness Block? (SteemIt)">every 3 seconds</a>, so there is no need to protect the DApp being abused by a single account.

<h3>How about DDOS the Blockchain?</h3>
DDOS (<a href="https://helloacm.com/what-is-ddos-and-how-do-you-cope-with-ddos-attacks/" title="What is DDOS and How do you Cope with DDOS Attacks?">distributed denial-of-service</a>) could be a problem here. An example of DDOS - the server has been attacked by many many distributed node (PCs, servers) from different physical locations at the same time. DDOS can be quite tricky to mitigate as the "attacks" or "visits" usually look legit traffic.

On STEEM blockchain, DDOS can mean a large number of different steem accounts interacts with the chain simutanenously. One could be controlling several (tens or hundreds) alternative accounts, and he/she could write a script to post to <a href="https://helloacm.com/steem-blockchain-incident-of-negative-vesting-and-witness-node-updated-to-0-19-5/" title="Steem Blockchain Incident of Negative Vesting and Witness Node updated to 0.19.5!">STEEM blockchain</a> at the same time.

There is no good way to avoid this - but the STEEM blockchain is resistant to such large scale attacks by design. The <a href="https://helloacm.com/the-system-design-of-steem-blockchain-bots/" title="The System Design of Steem Blockchain Bots">design of the [Steem Blockchain Bots]</a> is not affected directly, but as the account from @witnesstools can post 1 reply every 3 seconds, if multiple ChatGPT queries are enqueued, it will take longer for responses to appear on the chain. But at least, the ChatGPT DApp on Steem Blockchain won't crash or be stuck due to this.

And that is why we need to continue counter spam registration on the <a href="https://helloacm.com/steemjs-programming-what-happens-on-the-steem-blockchain-in-the-last-24-hours/" title="SteemJs Programming: What Happens on the Steem Blockchain in the Last 24 Hours?">steem blockchain</a>. It (the diffculty and/or cost) is a balance between the efforts needed to register a legit account or a spam account.

<a href="https://helloacm.com/wp-content/uploads/2023/04/asking-chatgpt-what-is-rate-limiting-on-steem-blockchain.jpg"><img src="https://helloacm.com/wp-content/uploads/2023/04/asking-chatgpt-what-is-rate-limiting-on-steem-blockchain.jpg" alt="ChatGPT replied &quot;What is Rate Limit&quot; on Steem Blockchain" width="846" height="403" class="size-full wp-image-153017" /></a> ChatGPT replied "What is Rate Limit" on Steem Blockchain

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Blog: [Protect the Blockchain or the DApp from DDOS by Rate Limiting?](https://helloacm.com/protect-the-blockchain-or-the-dapp-from-ddos-by-rate-limiting/)

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
