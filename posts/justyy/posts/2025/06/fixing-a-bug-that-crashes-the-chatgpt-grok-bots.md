---
type: post
author: justyy
permlink: fixing-a-bug-that-crashes-the-chatgpt-grok-bots
title: Fixing a Bug that Crashes the ChatGPT/Grok Bots
category: steem
tags: [steem, steemit, blockchain, emjoi, javascript, bugfix, steemitdev, blog]
created: '2025-06-14T09:21:45Z'
updated: '2025-06-14T09:21:45Z'
url: /steem/@justyy/fixing-a-bug-that-crashes-the-chatgpt-grok-bots
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmRsub6FxUZ5dMJXh9XvtgUiXcVrCcHJSSSjkJxD6vfDod/image.png
children: 0
votes: 209
payout: 20.927
---

Previously, there was a bug - if you have emjois in the text, it will not be accepted thus causing bot to crash.

<blockquote>
sqlState: 'HY000',
0|blockcha |   sqlMessage: "Incorrect string value: '\\xF0\\x9F\\x8D\\x80\\xE2\\x99...' for column 'original_command' at row 1",
0|blockcha |   sql: 'INSERT INTO blockchain (steemid, command, original_command, permlink, parent_author, parent_permlink, ok) VALUES (\'wakeupkitty\', \'!ask\', \'I find this a super cool entry! You forgot that red bot the greeter at the newcomers! All the AI generated text (posts + commemts)\\n\\nAnd the @justyy \\n!ask changed into: \\n\\n!ask Grok \\nand \\n!ask ChatGPT \\n\\nBoth don\\\'t give the same answer I tried it out. The layout differs too. \\n\\nWe also have the bitbots! \\nThe AI text checkers \\nPlagiarism checkers \\nThe smart keyboards \\nThe word and character counters \\nThe interest over your SP calculator \\nThe bingo card numbers generator\\nAnd many more we find so normal. \\n\\nA typo in @solperez her name is hereby corrected and @greatketty might find this interesting too. \\n\\nMOuSE squad time, you are hired. \\nI wonder if you had the right pucture after the first try. I noticed with the cats if I generate many with \\n\\n!bing \\n\\nIt seems to remember a certain style I looked at though that \\"memory\\" is wiped out as soon as I search for something else or don\\\'t use Bing for a longer time. \\n\\n!thumbup \\n\\nA great weekend \\n🍀♥️\', \'sxu5mm\', \'aneukpineung78\', \'artificial-intelligence-brief-history-its-existence-on-steem-and-case-example-image-creation-on-bing\', 0)'
</blockquote>

Easy fix is to alter the tables to support by changing the schema:

```
ALTER TABLE blockchain MODIFY COLUMN original_command TEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
ALTER TABLE blockchain CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

I've also made it safe by removing them:

```js
const sanitizeText = (text) => {
  // Remove emojis and 4-byte UTF-8 characters
  return text.replace(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu, '');
};
```


![image.png](https://cdn.steemitimages.com/DQmRsub6FxUZ5dMJXh9XvtgUiXcVrCcHJSSSjkJxD6vfDod/image.png)



![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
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
