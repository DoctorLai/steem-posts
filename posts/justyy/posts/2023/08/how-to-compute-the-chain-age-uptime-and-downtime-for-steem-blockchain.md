---
type: post
author: justyy
permlink: how-to-compute-the-chain-age-uptime-and-downtime-for-steem-blockchain
title: How to Compute the Chain Age, Uptime and Downtime for Steem Blockchain?
category: witness-category
tags: [witness-category, witness, programming, steem, steemjs, js, steemitdev, steemit]
created: '2023-08-09T12:09:21Z'
updated: '2023-08-10T17:33:42Z'
url: /witness-category/@justyy/how-to-compute-the-chain-age-uptime-and-downtime-for-steem-blockchain
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/07/steem-blockchain-uptime-and-downtime.jpg
children: 11
votes: 2357
payout: 26.716
---

<a href="https://helloacm.com/london-cryptocurrency-show-steem-is-the-no-1-blockchain-in-the-world/" title="London CryptoCurrency Show – Steem is the NO.1 Blockchain in the world!">Steem Blockchain</a> has been running for a while, and how to compute the Chain Age, Uptime and Downtime? It is similar to compute the Uptime, Downtime or Fault Rate for a server/service.

There were a couple of times that Steem Chain was halted due to a bug on the chain. I remember that once it was due to a hard-fork when the New Resource Model was introduced to the Chain, and at that time, the Steem Chain halted for about 2-3 times within a couple days. Steem Inc was organizing the <a href="https://helloacm.com/are-top-20-witnesses-voting-each-other-introducing-witness-voting-factor/" title="Are Top 20 Witnesses Voting Each Other? Introducing Witness-voting Factor">witnesses</a>/developers to fix the bugs, and then restarted the chain several times during that few days.

The Blockchain halted (stop) twice in the past.

<h3>Steem Genesis Block and Time</h3>
This is known, and we should remember this: The Genesis Block (<a href="https://steemyy.com/block.php?b=1" rel="noopener" target="_blank">Block Number One</a>) for Steem Blockchain is at 2016-03-24 16:05:00.

<h3>Time Needed Per Block Generated or Produced</h3>
We know on Steem Blockchain, it takes 3 seconds for a block to be produced by a elected witness (block producer). The Steem Blockchain utilizes the <a href="https://helloacm.com/blockchain-consensus-algorithm-what-is-delegated-proof-of-stake-dpos/" title="Blockchain Consensus Algorithm: What is Delegated Proof of Stake (DPoS) ?">DPOS (Delegated Proof of Stakes)</a> Consensus algorithm.

<h3>Latest Head Block and Time</h3>
We can use the <a href="https://steemyy.com/steemjs/" rel="noopener" target="_blank">Steem JS</a> Library to query the latest head block on the steem blockchain, also we can get the timestamp of the block:

<pre lang=js>
steem.api.getDynamicGlobalProperties(function(err, result) {
    var latestBlock = result.head_block_number;
    var latestBlockTime = result.time;
    console.log(`Latest Head Block on Steem Blockchain is ${latestBlock}.`);
    console.log(`Latest Head Block Timestamp on Steem Blockchain is ${latestBlockTime}.`);
}
</pre>

<h3>Steem Blockchain Age</h3>
This is simple to compute, we can just calculate the seconds between two dates/timestamps: Genesis Block Time, and the Latest Block Time. 

[math] A = T - T' [/math]

Where A is age (length in seconds), T is the timestamp for the head block, and T' is the Genesis Block Time.

<h4>Javascript Function to Compute Seconds Between Two Date Strings</h4>
Here is the <a href="https://helloacm.com/javascript-function-to-send-trx-on-tron-blockchain-based-on-tronweb/" title="Javascript Function to Send Trx on Tron Blockchain based on TronWeb">Javascript Function</a> to Compute the Seconds Between Two Timestamps, in the format of "YYYY-MM-DD HH:MM:SS" UTC. For example: "2016-03-24 16:05:00"

<pre lang=js>
function secondsBetweenDates(dateStr1, dateStr2) {
  const date1 = new Date(dateStr1);
  const date2 = new Date(dateStr2);
  // Get difference in milliseconds
  const diffMilliseconds = Math.abs(date2 - date1);
  // Convert to seconds
  const diffSeconds = diffMilliseconds / 1000;
  return diffSeconds;
}
</pre>

With the seconds, we can easily convert to minutes, hours, days, months or even years!

<h3>Down Time of the Steem Blockchain</h3>
With the latest Block Number and the Time Needed Per Block (which is 3 seconds), we can compute the total number of time taken to generate all the blocks (head block number) - let it be t. 

[math] t = B*3 [/math] where B is the Latest Head Block.

Then we can compute the uptime easily by: [math] \frac{t}{T} [/math] where T is the Steem Blockchain Age.

The downtime equals [math] T - t [/math]. And the Fault Rate can be computed as percentage: [math] \frac{T-t}{T} [/math].

Here is the Javascript to compute the downtime for the steem blockchain:

<pre lang=js>
function compute_down_time_for_steem_blockchain(latestBlock, latestBlockTime) {
  latestBlockTime = latestBlockTime.replace("T", " ");
  const genesisBlockTime = "2016-03-24 16:05:00";
  const timePerBlock = 3;
  const secondsBetween = secondsBetweenDates(genesisBlockTime, latestBlockTime);
  const downTime = secondsBetween - (latestBlock * timePerBlock);
  return downTime;
}
</pre>

<h3>Steem Blockchain Tool Update</h3>
I have now added these information based on the above methods in this post to the <a href="https://steemyy.com/overview.php" rel="noopener" target="_blank">Steem Blockchain Overview and Statistics</a>, so now you can view these realtime information (Uptime, Downtime, Chain Age) regarding the Steem Blockchain in this tool.

[caption id="attachment_154396" align="alignnone" width="796"]<a href="https://helloacm.com/wp-content/uploads/2023/07/steem-blockchain-uptime-and-downtime.jpg"><img src="https://helloacm.com/wp-content/uploads/2023/07/steem-blockchain-uptime-and-downtime.jpg" alt="Steem Blockchain Facts: Uptime, Downtime and Chain Age." width="796" height="314" class="size-full wp-image-154396" /></a> Steem Blockchain Facts: Uptime, Downtime and Chain Age.[/caption]

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Blog Post: <a href="https://helloacm.com/how-to-compute-the-chain-age-uptime-and-downtime-for-steem-blockchain/">How to Compute the Chain Age, Uptime and Downtime for Steem Blockchain?</a>

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

@hungry-griffin @steemcurator01  @steemcurator02 @steemcurator03 @steemcurator04 @steemcurator05 @steemcurator06 @steemcurator07 @steemcurator08 @steemcurator09 @steemcurator10 @booming01 @booming02 @booming03 @booming04 @rme @cryptopie @trafalgar @thevpnboss

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
