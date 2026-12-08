---
type: post
author: justyy
permlink: pushing-f-to-own-branch-may-be-dangerous
title: Pushing -f to Own Branch may be dangerous
category: git
tags: [git, sct, whalepower, programming, upmefund, blog, opensource, steemit]
created: '2021-05-14T09:42:27Z'
updated: '2021-05-14T09:42:27Z'
url: /git/@justyy/pushing-f-to-own-branch-may-be-dangerous
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmVs5q2YPZ3DFyFD1uuGWmRci1BDZJpEqjVQnpPAfVMvWE/image.png
children: 1
votes: 218
payout: 47.361
---

Here is what happened:

1. I forked a repro
2. I made some changes and push to develop branch
3. I created a PR to merge to original repro:develop branch
4. I want to undo the changes in my own develop branch thus `git reset --hard` and `git push -f`
5. the PR i created earlier was closed automatically because of 'undoing the changes'

![image.png](https://cdn.steemitimages.com/DQmVs5q2YPZ3DFyFD1uuGWmRci1BDZJpEqjVQnpPAfVMvWE/image.png)

The correct way is always checkout a feature/bug-fix branch


^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)




Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing &amp; Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap &amp; Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)
- [Online File/Video Merger](https://slowapi.com/merge-videos/)

#### Delegation Service
1. [Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
