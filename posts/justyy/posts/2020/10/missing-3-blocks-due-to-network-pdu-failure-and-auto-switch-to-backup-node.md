---
type: post
author: justyy
permlink: missing-3-blocks-due-to-network-pdu-failure-and-auto-switch-to-backup-node
title: Missing 3 Blocks due to Network PDU Failure and Auto Switch to Backup Node
category: witness-category
tags: [witness-category, wherein, witness, whalepower, wherein-daka, steem, tech, blog]
created: '2020-10-09T12:04:24Z'
updated: '2020-10-09T12:04:24Z'
url: /witness-category/@justyy/missing-3-blocks-due-to-network-pdu-failure-and-auto-switch-to-backup-node
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUP1g7xs7N7jaP4iyRzhfmUMJGTgGcJQHuAaJjpajEH5m/image.png
children: 0
votes: 112
payout: 11.971
---

Last night, about 2:00AM (BST) in the morning of 9-Oct-2020, the node that was producing the blocks started to miss 3 blocks in a row 

![image.png](https://cdn.steemitimages.com/DQmUP1g7xs7N7jaP4iyRzhfmUMJGTgGcJQHuAaJjpajEH5m/image.png)

and then have triggered the [auto-switch to one of the backup node](https://helloacm.com/how-to-set-up-your-on-call-duty-when-your-steem-witness-is-missing-a-block/) - and I got a call via [IFTTT](https://helloacm.com/adding-ifttt-to-steemit/) as a on-call notification shortly afterwards.

![image.png](https://cdn.steemitimages.com/DQmb4vkGQUBSVbqCNa7bTBmGQKZmzVbhJ4GBqFvekDJdhpq/image.png)

Checking in the morning on the node to find out what happened but seems cannot SSH:

![image.png](https://cdn.steemitimages.com/DQma2czsrSvkJAyVK7a59KAU3H8DCDeN2mHq1PqWRXu1bsP/image.png)

Cut a ticket to support and got:

> Upon further investigation, the server was powered off which was an issue due the the PDU port it was connected to. We have now moved the server to another PDU. We are showing that the server is powering on. Please allow some time for the server to boot.

Then, when the server is rebooted, the steemd were broken:

![image.png](https://cdn.steemitimages.com/DQmPkTcw5scGxtiLDycVNJLF8mzVUhie6Cxmdob9QyNCcv9/image.png)

And from the log, it showed the incident happened at block [#47560386](https://steemyy.com/block.php?b=47560386)

Then, I have to recovered it by a backup that was made 10 days ago:

![image.png](https://cdn.steemitimages.com/DQmQNjmousoPawnkyXJJGjC7NqokXTfe4dE6cDg6AHY6xvs/image.png)

And re-synced within an hour or two:

![image.png](https://cdn.steemitimages.com/DQmSD496pjNHPcdAiKp5AQE6vXJ5drJ444Xup6rgxYVBJM2/image.png)

Lessons learned: always have a backup witness node!

Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*

---------------

Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!** and you can also vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
