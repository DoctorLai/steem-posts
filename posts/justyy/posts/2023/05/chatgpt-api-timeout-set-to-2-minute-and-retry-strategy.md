---
type: post
author: justyy
permlink: chatgpt-api-timeout-set-to-2-minute-and-retry-strategy
title: ChatGPT API Timeout Set to 2 Minute and Retry Strategy
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, chatgpt, steemitdev, blog, dapps]
created: '2023-05-02T09:15:51Z'
updated: '2023-05-02T09:15:51Z'
url: /hive-102132/@justyy/chatgpt-api-timeout-set-to-2-minute-and-retry-strategy
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcqvhUCBMUsXDWg49LEgee4SwsYbNQpkx8kgS6nv3vsbQ/image.png
children: 12
votes: 386
payout: 31.029
---

Sometimes, the [ChatGPT API](https://helloacm.com/the-system-design-of-steem-blockchain-bots/) takes a while to return specifically on the busy times. And previously, there was a timeout of 60 seconds, which if ChatGPT does not return response, the process will be aborted, and you will see this message:


![image.png](https://cdn.steemitimages.com/DQmcqvhUCBMUsXDWg49LEgee4SwsYbNQpkx8kgS6nv3vsbQ/image.png)

So, here are two changes/improvments done:

1. Setting timeout to 120 seconds (2 minute)
2. [Retry](https://helloacm.com/simple-exponential-backoff-retry-class-in-c/) later if the API returns malform data

So this will largely improve the robustness and availability of the [Steem+ChatGPT DApp](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)!

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
