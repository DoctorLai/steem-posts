---
type: comment
author: justyy
permlink: re-emrebeyler-drugwars-introducing-mike-real-time-battle-notifications-on-discord-20190312t204849635z
parent_author: emrebeyler
parent_permlink: drugwars-introducing-mike-real-time-battle-notifications-on-discord
root_author: emrebeyler
root_permlink: drugwars-introducing-mike-real-time-battle-notifications-on-discord
root_title: '[Drugwars] Introducing Mike: Real time battle notifications on Discord'
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-12T20:48:51Z'
updated: '2019-03-12T20:48:51Z'
url: /utopian-io/@emrebeyler/drugwars-introducing-mike-real-time-battle-notifications-on-discord#@justyy/re-emrebeyler-drugwars-introducing-mike-real-time-battle-notifications-on-discord-20190312t204849635z
app: steemit/0.1
children: 1
votes: 26
payout: 10.709
---

Thank you for your contribution. I have to admit that I spent quite some time learning how to play this game, and it is fun!

I have some concerns about the performance. If there are quite a number of subscribers, does this Python library have impact on the server or does it have delays on sending notifications?  You might want to have a separate queue for sending notification. The `await` still blocks the function execution. 

Great to see you have tests! You could add some unit tests for historic data, as they are immutable on the steem blockchain which is great to test the `TxListener.handle_operation()` which I think it is important.

Your code looks great and it is a text-book example for learning Python, Steem Blockchain and how to create a discord bot. Thanks for that.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-1-2-1-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
