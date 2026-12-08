---
type: comment
author: justyy
permlink: re-rileyge-bug-hunting-wrong-result-of-the-function-getrepliesbylastupdate-in-steem-js-20180210t194100070z
parent_author: rileyge
parent_permlink: bug-hunting-wrong-result-of-the-function-getrepliesbylastupdate-in-steem-js
root_author: rileyge
root_permlink: bug-hunting-wrong-result-of-the-function-getrepliesbylastupdate-in-steem-js
root_title: Bug Hunting:Wrong result of the function getRepliesByLastUpdate in steem-js
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-02-10T19:41:00Z'
updated: '2018-02-10T19:41:00Z'
url: /utopian-io/@rileyge/bug-hunting-wrong-result-of-the-function-getrepliesbylastupdate-in-steem-js#@justyy/re-rileyge-bug-hunting-wrong-result-of-the-function-getrepliesbylastupdate-in-steem-js-20180210t194100070z
app: utopian/1.0.0
children: 1
votes: 1
payout: 2.121
---

Your contribution cannot be approved because it does not follow the [Utopian Rules](https://utopian.io/rules).

Hello, this is not a bug. The function you're looking for is:

```
steem.api.getContentReplies(author, permlink, function(err, result) {
  console.log(err, result);
});
```


You can contact us on [Discord](https://discord.gg/uTyJkNm).
**[[utopian-moderator]](https://utopian.io/moderators)**
