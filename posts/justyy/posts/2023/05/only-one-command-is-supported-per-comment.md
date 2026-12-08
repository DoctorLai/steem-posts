---
type: post
author: justyy
permlink: only-one-command-is-supported-per-comment
title: Only One Command Is Supported Per Comment
category: witness-category
tags: [witness-category, witness, chatgpt, blog, botcommands]
created: '2023-05-25T22:52:06Z'
updated: '2023-05-25T22:59:09Z'
url: /witness-category/@justyy/only-one-command-is-supported-per-comment
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmWWH8GctdJXoCDZJRmmku2UYJgiJQtt8daRdccttFiMV5/image.png
children: 4
votes: 265
payout: 29.558
---

The [Bot Commands](https://steemyy.com/bots.php) currently supports the following commands in priority order:

```json
commands = ["!ask", "!thumbup", "!thumbsup", "!info", "!bing", "!price"]
```
Note that !thumbup and !thumbsup are basically the same command.

### Only One Command Supported.
If you have more than one commands in one comment, only one command will be invoked (this is currently limited due to [database](https://helloacm.com/ms-sql-server-database-is-it-possible-to-identify-the-corruption/) constraint - only one command per permanent link). 

For example, the !ask ([ChatGPT](https://helloacm.com/the-system-design-of-steem-blockchain-bots/)) takes priority and other commands are ignored.
![image.png](https://cdn.steemitimages.com/DQmWWH8GctdJXoCDZJRmmku2UYJgiJQtt8daRdccttFiMV5/image.png)

Another example:

![image.png](https://cdn.steemitimages.com/DQmZnQtTQUP1t9MbrmNUqos2x4fAnNXfvsTS4toQ3GV8H7f/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
