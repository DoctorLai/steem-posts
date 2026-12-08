---
type: post
author: justyy
permlink: fix-the-ngn-sbd-pair-in-cryptocurrency-discord-bot
title: Fix the NGN-SBD pair in Cryptocurrency Discord Bot
category: wherein
tags: [wherein, witness-category, crypto, whalepower, wherein-daka, steem, discord, witness]
created: '2020-08-16T21:40:54Z'
updated: '2020-08-16T21:42:18Z'
url: /wherein/@justyy/fix-the-ngn-sbd-pair-in-cryptocurrency-discord-bot
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmbhGEQmBYnf435N99MgGFNiPbP5hoz5PcKEryHeSJVCMG/image.png
children: 5
votes: 120
payout: 25.583
---

[A few days ago](https://steemit.com/wherein/@justyy/fix-discord-cryptocurrency-bot-ngn) I mentioned that I fixed the NGN issue, however, it turns out it was not completedly tested, as there are still issues with NGN-SBD pair.


![image.png](https://cdn.steemitimages.com/DQmbhGEQmBYnf435N99MgGFNiPbP5hoz5PcKEryHeSJVCMG/image.png)


![image.png](https://cdn.steemitimages.com/DQmUGdGNfsAGcBQwGm9sxdwcieSkedLfRZs3KBxoE8wKw23/image.png)

The problem is that at there is no direct pair using exchange API to convert between NGN/SBD pair, and previous calculations was made via BTC, which NGN-BTC is closed and rounded to zero:


![image.png](https://cdn.steemitimages.com/DQmdEH2JaVCuB9TnuAgQwApLvRpckXYVzaVa2YYu3kG6fz5/image.png)

Therefore, a workaround is to first get the pair NGN-USD, then USD to SBD to do the calculation.


![image.png](https://cdn.steemitimages.com/DQmcTwonqdZg8j6T1jFVchcFh6KYhbVeCpkGa3H4wMwXJhU/image.png)


![image.png](https://cdn.steemitimages.com/DQmUkFxMuspBd4iRzSFkW6mT8NdmFwjGySpmwU3zQQy6d7N/image.png)


You can add to your discord channel via the following link:

https://discord.com/login?redirect_to=%2Foauth2%2Fauthorize%3Fclient_id%3D417847038697406467%26permissions%3D522304%26scope%3Dbot

Currently added to 127 servers:

![image.png](https://cdn.steemitimages.com/DQmWoyaQKiwRQnyjbKMomaLdoNYrsC5ZfdYPCWUQS3B1vtd/image.png)



<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
