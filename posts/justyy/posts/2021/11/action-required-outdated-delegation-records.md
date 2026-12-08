---
type: post
author: justyy
permlink: action-required-outdated-delegation-records
title: 'Action Required: Outdated Delegation Records'
category: steem
tags: [steem, delegation, justyy, steemit, whalepower, upfundme, zzan, palnet]
created: '2021-11-17T00:52:24Z'
updated: '2021-11-17T00:52:24Z'
url: /steem/@justyy/action-required-outdated-delegation-records
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmZJxEVTHKVJSbihd7HFnDb1i7mQhY198mVqLCGnZxeY6x/image.png
children: 8
votes: 131
payout: 48.526
---

I have noticed that due to some unknown problems, the block sync program may not capture some delegation records. Therefore, if you have not found your latest delegation record or your delegation amount is not correct at this page: https://steemyy.com/delegators/?id=justyy   please  do let me know by commenting below.

Alternatively - you can try to re-delegate with the same amount of SP - which usually fixes the problem. The delegation tool is:  https://steemyy.com/sp-delegate-form/?delegatee=justyy

I have rolled out an emergency service that will reversely check and correct the delegation records by calling the `steem.api.getVestingDelegations` but again, I might have missed some previous delegations.

![image.png](https://cdn.steemitimages.com/DQmZJxEVTHKVJSbihd7HFnDb1i7mQhY198mVqLCGnZxeY6x/image.png)

Running a service to attempt repairing the records....


![image.png](https://cdn.steemitimages.com/DQmPPzF3CMGNv4LxUfx6dbemaG54wPpB2rPP6t7EewNQ8JZ/image.png)
