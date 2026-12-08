---
type: post
author: justyy
permlink: the-experience-of-on-call-paging-for-amazon-software-engineers
title: The Experience of On-call (Paging) for Amazon Software Engineers
category: blog
tags: [blog, amazon, oncall, sde, softwareengineer]
created: '2024-06-30T08:16:51Z'
updated: '2024-06-30T08:16:51Z'
url: /blog/@justyy/the-experience-of-on-call-paging-for-amazon-software-engineers
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2024/06/amazon.jpg
children: 0
votes: 138
payout: 54.212
---

From 2020 to 2021, I worked as a Software Development Engineer (SDE) at <a href="https://helloacm.com/how-to-prepare-for-an-amazon-interview-my-amazon-interview-experience/" title="How to Prepare for an Amazon Interview? My Amazon Interview Experience">Amazon</a> (AWS = Amazon Web Services). Some say SDE stands for "Someone Does Everything," and that’s quite accurate. Every SDE at Amazon is responsible for their code from design to testing and must also handle on-call duties periodically. Most Amazon teams consist of 6-8 engineers and a Software Development Manager (SDM), adhering to the "Two Pizza Team" principle.

Each <a href="https://helloacm.com/explaining-to-my-son-what-does-a-software-engineer-do-what-is-it-like-to-be-a-software-engineer/" title="Explaining to My Son: What Does a Software Engineer Do? What is it like to be a Software Engineer">Software Engineer</a> (SDE) typically takes an on-call shift every 6-7 weeks, covering a 24/7 schedule for an entire week. During this period, you're responsible for mitigating and fixing any operational issues. This requires installing pager software (Pong) on your phone to receive alarms related to your team's products. When an alarm goes off, you must acknowledge the ticket within 15 minutes. Failure to do so escalates the issue up the management chain, potentially reaching the CEO (Jeff Bezos), which could negatively impact your performance review.

https://helloacm.com/wp-content/uploads/2024/06/amazon.jpg

The team I was at runs a 2-week sprint (Agile Development). The engineer who is on call should prioritize on the oncall devops (as a task with points), if no or little devops is needed, then he/she can pick up other development tasks. The oncall engineers need to complete a oncall report and present it at the weekly deveop meetings to many engineers and stake holders on the week after the oncall. This was the most stressing bit as every engineer needs to investigate each issue and finds the root causes and applies the fix.

Amazon's philosophy is that you own your <a href="https://helloacm.com/chatgpt-gives-a-correct-leetcode-solution-rust-binary-search-algorithm-after-several-attempts/" title="ChatGPT Gives a Correct Leetcode Solution (Rust: Binary Search Algorithm) after Several Attempts">code</a>. This means you must address issues even in the middle of the night. Your priority is to mitigate the problem first, then investigate and resolve the root cause later. For instance, if an issue arises at 3 AM, a temporary fix like rebooting the server is acceptable, and a detailed investigation can follow later. If you're paged at night, you can rest more the next day and skip the morning standups if necessary.

While on-call duties can be stressful and depressing, they effectively train Software Engineers in DevOps skills. New products often generate more alarms due to higher sensitivity settings. Amazon is proud to provide a 99.99% SLA (Service Level Agreement) thanks to the SDE on-call culture.

Below is an example of a page I received during my last shift at Amazon in 2021. The alarm sound can be quite jarring, reminiscent of air raid sirens, though there are options to choose less intrusive or even happier ringtones.

https://youtu.be/poFSNHSoSTo

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Blog: <a href="https://helloacm.com/the-experience-of-on-call-paging-for-amazon-software-engineers/">The Experience of On-call (Paging) for Amazon Software Engineers</a>


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to SOL Solana via [steem2sol](https://steemyy.com/steem2sol.php)!
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
