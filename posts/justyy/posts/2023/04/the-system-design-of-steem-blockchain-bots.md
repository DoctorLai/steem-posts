---
type: post
author: justyy
permlink: the-system-design-of-steem-blockchain-bots
title: The System Design of Steem Blockchain (ChatGPT DApps) Bots
category: hive-102132
tags: [hive-102132, witness-category, refactor, blog, system-design, steem, steemit, steemitdev]
created: '2023-04-22T12:50:30Z'
updated: '2023-05-03T21:15:03Z'
url: /hive-102132/@justyy/the-system-design-of-steem-blockchain-bots
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/04/the-system-design-of-steem-blockchain-bots-with-logs.jpg
children: 18
votes: 160
payout: 74.339
---

Yesterday, the <a href="https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/" title="Integrating ChatGPT Prompt AI to STEEM blockchain">ChatGPT has been integrated to Steem Blockchain</a>, but the initial design has problems and so other bot commands e.g. <a href="https://steemyy.com/bots.php" rel="noopener" target="_blank">!bing, !price, !info and !thumbup</a>. The applications are written in NodeJs and run by `pm2` manager on a single <a href="https://anothervps.com/vps-database/" title="VPS (Virtual Private Server)" rel="noopener" target="_blank">VPS (Virtual Private Server)</a>.

<h3>The Design Flaws</h3>
Previously:

<ol>
<li>process `blockchain` listens the comments posted to steem blockchain on real time - and push the known commands to <a href="https://helloacm.com/a-simple-php-command-line-tool-to-convert-mysql-tables-from-myisam-to-innodb-in-specified-database/" title="A Simple PHP Command Line Tool to Convert MySQL Tables from MyISAM to InnoDB in Specified Database">MySQL database</a>.</li>
<li>process `ask` or other commands take the corresponding record from MySQL and process them immediately - and post to steem blockchain (synchronously) in the same process.</li>
</ol>

There is a fault (problem) - there could be multiple bots dealing with the message and posting to <a href="https://helloacm.com/javascript-nodejs-function-to-check-the-plugins-on-steem-blockchain-rpc-nodes/" title="Javascript/NodeJS Function to Check the Plugins on Steem Blockchain RPC Nodes">steem blockchain</a> at the same time under the same account aka @witnesstools. As you may know, a STEEM account can post a comment every 3 seconds, and thus, there is going to be a problem for a large scale simultaneous processing.

We can have a retry at each process when the final comment posting fails - but this increases overhead and complexity. And also, this can cause code duplication for each bot.

<h3>The New Design</h3>
Thus, with a refactor and redesign - I have added a `comments` process which does one thing: read comments from MySQL, post them and mark them done, every 3 seconds.

Here is the overall <a href="https://helloacm.com/facebook-onsite-interview-preparation-part-3-how-to-ace-a-design-interview/" title="Facebook Onsite Interview Preparation Part 3: How to Ace a Design Interview?">design for the components</a>:

[caption id="attachment_152976" align="alignnone" width="1581"]<a href="https://helloacm.com/wp-content/uploads/2023/04/the-system-design-of-steem-blockchain-bots-with-logs.jpg"><img src="https://helloacm.com/wp-content/uploads/2023/04/the-system-design-of-steem-blockchain-bots-with-logs.jpg" alt="The System Design Diagram of the Steem Blockchain Bots" width="1581" height="916" class="size-full wp-image-152976" /></a> The System Design Diagram of the Steem Blockchain Bots[/caption]

The comments are pushed to the <a href="https://helloacm.com/the-mysql-if-and-case-statement-exercise-how-to-swap-elements-in-mysql/" title="The MySQL If and Case Statement Exercise: How to Swap Elements in MySQL?">MySQL</a> for each bot when they finish processing, for example, when ChatGPT API returns the answer, instead of posting it directly to the steem blockchain, it will be stored in the MySQL, and be picked up by `comments` process. All the processed comments (successfully posted onto the blockchain) will be logged in Table `logs`.

This has several advantages:

<ul>
<li>Decouple the components: the `<a href="https://helloacm.com/how-to-get-balance-of-trx-or-usdt-usdd-trc-20-smart-contract-tokens-on-tron-blockchain/" title="How to Get Balance of TRX or USDT/USDD/USDC (TRC-20) Smart Contract Tokens on TRON Blockchain?">blockchain</a>` reads transactions, the `ask` takes messages and calls ChatGPT, pushes the answer to database. The `comments` reads the comments and post them to the chain.</li>
<li>Code reuse: all processing bots share the same code except the process part. e.g. `ask` calls ChatGPT, `thumbup` retrieves a <a href="https://helloacm.com/teaching-kids-programming-algorithm-to-design-a-random-sudoku/" title="Teaching Kids Programming – How to Design a Random Sudoku? Algorithm to Design a Random Sudoku">random</a> thumbup gif, `bing` returns a random wallpaper etc.</li>
<li>Less bugs: previously, the records are marked processed only after the comments are posted, but this has delays which may trigger another round of processing meaning the same message may be processed in <a href="https://helloacm.com/using-parallel-for-in-java-to-compute-pi-using-monte-carlo-algorithm/" title="Using Parallel For in Java to Compute PI using Monte Carlo Algorithm">parallel</a> more than once. </li>
</ul>

With this design, the message taken out will be marked processed immediately, the comments will be posted separately without being affected by this status.

After refactoring and re-design, the ChatGPT Dapp on Steem Blockchain has improved a lot in terms of availability and robustness. The following shows the processes running happily by <a href="https://helloacm.com/three-ways-of-running-a-continuous-nodejs-application-on-your-server/" title="Three ways of Running a continuous NodeJS Application on Your Server">`pm2` manager</a>.

[caption id="attachment_152962" align="alignnone" width="722"]<a href="https://helloacm.com/wp-content/uploads/2023/04/pm2-manager-steem-blockchain-bots-process.jpg"><img src="https://helloacm.com/wp-content/uploads/2023/04/pm2-manager-steem-blockchain-bots-process.jpg" alt="PM2 Manager shows running Steem Blockchain Processes" width="722" height="341" class="size-full wp-image-152962" /></a> PM2 Manager shows running Steem Blockchain Processes[/caption]

<h3>Retry Logics/Strategy</h3>
Currently, the system does not have a <a href="https://helloacm.com/simple-exponential-backoff-retry-class-in-c/" title="Simple Exponential Backoff Retry Class in C++">retry strategy</a>. For example, posting on Steem Blockchain may trigger an error - due to Out of Resource Unit, or simply the network issues. When that occurs, we can re-queue the record back to the comments table - or simply update the timestamp so that it can be picked up later (in the order of <a href="https://helloacm.com/how-do-you-design-a-circular-fifo-buffer-queue-in-c/" title="How do you Design a Circular FIFO Buffer (Queue) in C?">First-In-First-Out</a> so that other new messages can be picked before the "retrying" messages).

On peak times, the <a href="https://helloacm.com/how-chatgpt-solves-a-math-puzzle/" title="How ChatGPT Solves a Math Puzzle?">ChatGPT</a> (free plan) may take a while or even minutes to return the response. Currently, the ChatGPT DApp on Steem <a href="https://helloacm.com/how-to-generate-an-account-on-tron-blockchain-using-python-sdk/" title="How to Generate an Account on Tron Blockchain using Python SDK?">Blockchain</a> is set to 120 seconds timeout. In case of failure, a malform JSON may be returned (SyntaxError: Unexpected end of JSON input), then we have to put the request back to database (queue) with a updated timestamp. We may abort the request and fail it completedly after a certain number of retries.

<h3>Conclusion</h3>
This post describes the current system design of the Bots (commands) on steem blockchain. The Database (MySQL) is used for both purposes of persistence and <a href="https://helloacm.com/google-interview-question-print-message/" title="Google Interview Question – Print Message">Message Queue</a>. If the performance is an issue, we may need to consider High Performant Message Queue instead of Database.

The current design overcomes the limitation of posting 1 comment on <a href="https://helloacm.com/compute-the-account-voting-power-mana-for-accounts-on-steem-blockchain-using-javascript-nodejs-function/" title="Compute the Account Voting Power (Mana) for Accounts on Steem Blockchain using Javascript/NodeJs Function">steem blockchain</a> every 3 seconds, and allows multiple bots processing at the same time.

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Post: [The System Design of Steem Blockchain Bots](https://helloacm.com/the-system-design-of-steem-blockchain-bots/)

<hr/>
<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
