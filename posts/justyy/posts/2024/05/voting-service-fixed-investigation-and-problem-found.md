---
type: post
author: justyy
permlink: voting-service-fixed-investigation-and-problem-found
title: Voting Service Fixed - Investigation and Problem Found
category: witness-category
tags: [witness-category, witness, steem, steemit, voting, programming, mysql2, nodejs]
created: '2024-05-01T23:23:18Z'
updated: '2024-05-01T23:23:18Z'
url: /witness-category/@justyy/voting-service-fixed-investigation-and-problem-found
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 0
votes: 113
payout: 33.926
---

Despite that I have migrated from Contabo to [Hetzner](https://justyy.com/out/hetzner), the voting service was not fully working.

I tried to run the command - and it worked fine but when it was put in the [crontab](https://helloacm.com/alarming-on-high-disk-usage-using-bash-awk-crontab-job/), it didn't. Luckily I was able to redirect the output to a file and see this:

```
/var/www/steem/node_modules/mysql2/node_modules/lru-cache/dist/cjs/index.js:359
    #initializeTTLTracking() {
                          ^

SyntaxError: Unexpected token '('
    at wrapSafe (internal/modules/cjs/loader.js:915:16)
    at Module._compile (internal/modules/cjs/loader.js:963:27)
    at Object.Module._extensions..js (internal/modules/cjs/loader.js:1027:10)
    at Module.load (internal/modules/cjs/loader.js:863:32)
    at Function.Module._load (internal/modules/cjs/loader.js:708:14)
    at Module.require (internal/modules/cjs/loader.js:887:19)
    at require (internal/modules/cjs/helpers.js:74:18)
    at Object.<anonymous> (/var/www/steem/node_modules/mysql2/node_modules/lru-cache/dist/cjs/index-cjs.js:5:36)
    at Module._compile (internal/modules/cjs/loader.js:999:30)
    at Object.Module._extensions..js (internal/modules/cjs/loader.js:1027:10)
    at Module.load (internal/modules/cjs/loader.js:863:32)
    at Function.Module._load (internal/modules/cjs/loader.js:708:14)
    at Module.require (internal/modules/cjs/loader.js:887:19)
    at require (internal/modules/cjs/helpers.js:74:18)
    at Object.<anonymous> (/var/www/steem/node_modules/mysql2/lib/connection.js:25:13)
    at Module._compile (internal/modules/cjs/loader.js:999:30)
```

Not sure why it has this error when the job is run from crontab. Anyway, I have put the job continuous running in a while loop, and in a screen session.

### So, TLDR:

1. the problem should be fixed.
2. the voting should come quicker as previously, a round of voting occurs every 10 minutes, but now, it is running continuously.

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
