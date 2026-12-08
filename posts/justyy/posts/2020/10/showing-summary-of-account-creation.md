---
type: post
author: justyy
permlink: showing-summary-of-account-creation
title: Showing Summary of Account Creation
category: witness-category
tags: [witness-category, wherein, wherein-daka, whalepower, codeonsteem, steem, steemtools, blog]
created: '2020-10-03T12:23:45Z'
updated: '2020-10-03T12:25:09Z'
url: /witness-category/@justyy/showing-summary-of-account-creation
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNhXtb4Ghme95XXuRnPcwvenA2pTre4xfB6jCzHerXXYG/image.png
children: 3
votes: 121
payout: 30.454
---

Now adding a new summary table to [Account Registration List](https://steemyy.com/new_accounts.php) page.


![image.png](https://cdn.steemitimages.com/DQmNhXtb4Ghme95XXuRnPcwvenA2pTre4xfB6jCzHerXXYG/image.png)


We can see, on the steem blockchain, the @steem account is still dominating the account creation. Maybe this is due to the fact that when you register via @steem you get temporarly Steem Power (e.g. 15 SP) delegation for a short period of time e.g. 30 days.

You can register via [this tool](https://steemyy.com/reg.php) provided by me as well. Currently, 10397 Account Tickets may be used to claim Accounts by @justyy on the Steem Blockchain.

The summary is obtained in [PHP code](https://helloacm.com/steem-reputation-format-function-in-php/) rather than querying the SQLite database:

```
$arr = array();
for ($i = 0; $i < count($data); ++ $i) {
    $creator = $data[$i]['creator'];
    if (isset($arr[$creator])) {
        $arr[$creator] ++;
    } else {
        $arr[$creator] = 1;
    }                      
}
arsort($arr);
```

@steemcurator01
@steemcurator02

---------------

Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
