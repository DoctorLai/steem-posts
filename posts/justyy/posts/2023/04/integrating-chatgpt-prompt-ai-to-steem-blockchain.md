---
type: post
author: justyy
permlink: integrating-chatgpt-prompt-ai-to-steem-blockchain
title: Integrating ChatGPT Prompt AI to STEEM blockchain
category: steem
tags: [steem, chatgpt, prompt, blog, steemit, steemitdev, steemdev, ai]
created: '2023-04-21T13:40:09Z'
updated: '2023-09-23T08:56:36Z'
url: /steem/@justyy/integrating-chatgpt-prompt-ai-to-steem-blockchain
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/04/chatgpt-on-steem-blockchain.jpg
children: 66
votes: 180
payout: 34.112
---

https://helloacm.com/wp-content/uploads/2023/04/chatgpt-on-steem-blockchain.jpg

Type "!ask" following a space + the question on the STEEM blockchain. Currently the <a href="https://helloacm.com/openai-text-classifier-fails-to-detect-chatgpt-text/" title="OpenAI Text Classifier Fails to Detect ChatGPT Text">ChatGPT</a> will listen to the comments (but not the posts). It takes roughly 30 to 60 seconds for a Reply to appear on the blockchain.

<h3>How does this work? The Design</h3>
One process (or application) is listening to the comments posted on the <a href="https://helloacm.com/illustrating-the-blockchain-via-steemjs-blocks-are-chained/" title="Illustrating the Blockchain via SteemJs – Blocks are Chained">steem blockchain</a>, and enqueue those that appear to be containing "!ask". Then the question is stored in the MySQL database.

Another process periodically retrieves the new comments in the time order (oldest first), and then invoke the ChatGPT (currently 3.5) API. When the API returns, the text is posted to Steem Blockchain.

<strong>The New Design is HERE!</strong> <a href="https://helloacm.com/the-system-design-of-steem-blockchain-bots/" title="The System Design of Steem Blockchain Bots">The System Design of Steem Blockchain Bots</a>

<strong>The Improved Design to Tackle Single Point of Failure: </strong> <a href="https://helloacm.com/avoid-single-point-of-failures-by-introducing-multiple-master-backup-reader-node-on-steem-bot-applications/" title="Avoid Single Point of Failures by Introducing Multiple Master Backup Reader Node on Steem Bot Applications">Avoid Single Point of Failures by Introducing Multiple Master Backup Reader Node on Steem Bot Applications</a>

<h3>Limitation</h3>
The comments are monitored real time, meaning that the "messages" captured will be dealt, but when the bots are down, it will certainly miss the "old" messages and will not attempt to scan and process them.

I hope this brings some fun and joys, and most importantly, the activity (interaction) on the <a href="https://helloacm.com/steemtools-the-most-delegated-accounts-on-the-steem-blockchain/" title="SteemTools – the Most Delegated Accounts on the Steem Blockchain">steem blockchain</a>!

Short <a href="https://helloacm.com/the-young-prompt-engineers/" title="The Young Prompt Engineers">prompts</a> may be ignored - try to ask as specific questions as possible.

Currently, this is still BETA - don't panic when it does not work. Tag @justyy to report problems.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

中文: [整合 ChatGPT Prompt AI到 STEEM 区块链上!](https://justyy.com/archives/61749)

Blog: [Integrating ChatGPT Prompt AI to STEEM blockchain](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
