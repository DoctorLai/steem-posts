---
type: comment
author: justyy
permlink: re-ace108-re-justyy-steemsql-isjson-jsonvalue-steemsql-tutorial-how-to-fix-json-text-is-not-properly-formated-unexpected-character-is-found-at-20171116t153338148z
parent_author: ace108
parent_permlink: re-justyy-steemsql-isjson-jsonvalue-steemsql-tutorial-how-to-fix-json-text-is-not-properly-formated-unexpected-character-is-found-at-20171116t153108692z
root_author: justyy
root_permlink: steemsql-isjson-jsonvalue-steemsql-tutorial-how-to-fix-json-text-is-not-properly-formated-unexpected-character-is-found-at
root_title: SteemSQL 教程 - 如何使用 ISJSON 和 JSON_VALUE 函数？SteemSQL Tutorial - How to Fix "JSON text is not properly formated. Unexpected character '.' is found at position 0."?
depth: 2
category: cn
tags: [cn]
created: '2017-11-16T15:33:39Z'
updated: '2017-11-16T15:33:39Z'
url: /cn/@justyy/steemsql-isjson-jsonvalue-steemsql-tutorial-how-to-fix-json-text-is-not-properly-formated-unexpected-character-is-found-at#@justyy/re-ace108-re-justyy-steemsql-isjson-jsonvalue-steemsql-tutorial-how-to-fix-json-text-is-not-properly-formated-unexpected-character-is-found-at-20171116t153338148z
app: steemit/0.1
children: 1
votes: 0
payout: 0
---

I found out it is caused by comments only, which is depth > 0, if I add depth = 0, the error disappears.
