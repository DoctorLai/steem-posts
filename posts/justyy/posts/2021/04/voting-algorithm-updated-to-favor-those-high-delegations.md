---
type: post
author: justyy
permlink: voting-algorithm-updated-to-favor-those-high-delegations
title: Voting Algorithm Updated to Favor those High Delegations!
category: wherein
tags: [wherein, wherein-daka, whalepower, cn, voting, steemit, steemian, blog]
created: '2021-04-06T16:07:27Z'
updated: '2021-06-19T11:58:33Z'
url: /wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdscrriZnEMwjRkovzjQ17f8czYjwxJUjdzRj2xZM3N5m/image.png
children: 39
votes: 149
payout: 101.017
---

# Update: [Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)


![image.png](https://cdn.steemitimages.com/DQmdscrriZnEMwjRkovzjQ17f8czYjwxJUjdzRj2xZM3N5m/image.png)

代理1万给我的话， 你能拿到 10%+5%（见证人代理）+2%+3%（浮动）+3%（浮动） 大概25%，按80% VP来算， 大概就是 110万*0.8*0.25=22万。 也就是22倍
If you delegate 10K SP, you will get 10% + 5% (proxy vote) + 2% + 6%(max), which is at least 220K SP assuming 80% voting weight of 1.1million SP.


- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=10000)


Yesterday, i published this algorithm:
https://steemit.com/wherein/@justyy/how-much-vote-you-can-get-by-delegating-to-justyy

I realized it is not so good for delegations more than 1K SP and more may become angry at me and it seems they all undelegate and unapprove me...  :(

Now my VP is restored.. I can give more rewards to those who believe/support me:


![image.png](https://cdn.steemitimages.com/DQmNQ3wBsPPwDR22nMu5tATCXuuRN612nemANre7tN9QUns/image.png)



here is the new algorithms for those who delegate more than 5000 SP and either vote or proxy me:

>   let score = sp * 0.001;
    if (sp >= 1000) {
        score += bonus;
    }

    // NEW here
    if (bonus > 0) && (delegateAtLeast1000) { // voting witness or proxy and delegate at least 1000 SP
      // more text, more weight
      if (bodyLen > 0) {
          score += Math.min(3, bodyLen / 1000);
      }    
          
      // if you have 100 SP, and you delegate 100 SP, you will get 3% more
      if (userSelfSp > 0) {
          score += 3 * sp / userSelfSp; 
      }
      
      // if you delegate more than 5000, you have unlocked extra addition rewards
      // for example, delegate 6000, you will have addition 0.4%
      // delegate 7000, you will have additonal 0.8% 
      // and so on... 
      if (sp >= 5000) {
          score += (sp - 5000) / 2500;
      }
    }
</pre>

So to sum up the changes:

### If you delegate less than 1000 SP:
you will still get SP*0.001 % fixed weight

### If you delegate more than 1000 SP but less than 5000 SP:
you will still get SP*0.001% plus bonus (5% if you proxy me or 1% if you vote me proxy)
but:
if vote or proxy:
1. post per 1000 words you get 1% maximum 3%
2. if you delegate 100% to me, you will get 3% more (linear proprotion)


### if you delegate more than 5000 SP:
you will get SP*0.001% plus  bonus (5% if you proxy me or 1% if you vote me proxy)
and if you proxy/vote me, you will be given the following exclusive rewards:
1. and the extra 2500 SP, you will get additional 1% for example, if you delegate 6000 SP you will have (6000-5000)/2500 = 0.4% more
and 
if vote or proxy:
1. post per 1000 words you get 1% maximum 3%
2. if you delegate 100% to me, you will get 3% more (linear proprotion)



# # This is to support the steemians and new comers! don't spam it!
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
