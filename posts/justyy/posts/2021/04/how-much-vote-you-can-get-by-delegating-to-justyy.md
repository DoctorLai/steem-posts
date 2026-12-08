---
type: post
author: justyy
permlink: how-much-vote-you-can-get-by-delegating-to-justyy
title: How much vote you can get by delegating to @justyy?
category: wherein
tags: [wherein, wherein-daka, whalepower, cn, voting, steemit, steemian, blog]
created: '2021-04-05T05:43:48Z'
updated: '2021-04-06T16:09:06Z'
url: /wherein/@justyy/how-much-vote-you-can-get-by-delegating-to-justyy
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPLScsAMUQeBo4SAheci5eeJLTVeSbQNrzLC9M4i48Uoh/image.png
children: 15
votes: 134
payout: 82.558
---

# ***Important Update
**[Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)**
^^^^^^^^^^

![image.png](https://cdn.steemitimages.com/DQmPLScsAMUQeBo4SAheci5eeJLTVeSbQNrzLC9M4i48Uoh/image.png)


I decide to change the voting algorithm because lots of steemians try to drain the voting power:
1. no minimal SP now, you can delegate 1 SP
2. the voting weight not dynamically changed due to voting power - for example, if you delegate 1 SP you will get fixed voting weight 0.001%. If you delegate 10 SP you will get 0.01% and so on (up to 100%)
3. if you delegate more than 1000 SP (subject to change), you will get additional bonus by either setting me as a [proxy](https://steemyy.com/witness-voting/?witness=justyy&action=proxy) or [witness vote](https://steemyy.com/witness-voting/?witness=justyy)
4. one post per day only.
5. if you post rubbish, i'll blacklist you.
6. I am not expecting to Power Down in the coming months (in fact, I have not powered down for more than a year)
7. the voting trail voting percentage will be increased (you will get addition voting due to a large trail of mine)
8. **Service Level Agreement** if you believe your post is missing an upvote you can contact me for upvote 

The code is:
```
function getScore(user, totalDelegated, curVP, bonus, reputation, bodyLen, userSelfSp) {
    const sp = user['sp'];
    let score = sp * 0.001;
    if (sp >= 1000) {
        score += bonus; // proxy vote +5 and witness vote + 1
    }
    score = Math.min(score, config.max_value); // max 100%
    return score;
}
```

## This is to support the steemians and new comers! don't spam it!
*The terms and conditions are subject to change*


## How to enroll?
1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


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
- [Online File/Video Merger](https://slowapi.com/merge-videos/)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!** and you can also vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
-------------
