---
type: post
author: justyy
permlink: finding-the-root-cause-of-registration-problem-and-fix-it
title: Finding the Root Cause of Registration Problem and Fix it!
category: witness-category
tags: [witness-category, witness, wherein, wherein-daka, whalepower, steem, steemit, steemdev]
created: '2020-10-29T11:57:33Z'
updated: '2020-10-29T12:09:51Z'
url: /witness-category/@justyy/finding-the-root-cause-of-registration-problem-and-fix-it
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdfLxNyU62bwnFL4okVEkMCFrZYgwXaBQiLkrvggEWS87/image.png
children: 1
votes: 130
payout: 11.956
---

This problem is not new - I got the same report weeks ago, but I was not able to find the cause and I suspected it was a client-side problem e.g. due to google translate.

Today, I got a report again for the same problem when trying to register a steem account via [https://steemyy.com/reg.php](https://steemyy.com/reg.php)

> Dear Justyy !
I try to creat account but error: Data too long for column 'addr' at row 1 - **Please contact justyy@zoho.com if this problem still occurs.
Please help me!


![image.png](https://cdn.steemitimages.com/DQmdfLxNyU62bwnFL4okVEkMCFrZYgwXaBQiLkrvggEWS87/image.png)


I then suddently realise that this is a Server problem when data isn't inserted into the MySQL database correctly. Looking at the field of 'addr' which is a VARCHAR(15) to store the [IP address](https://helloacm.com/what-is-my-ip/), I then realised this will be a problem for IPv6 address which will be longer than 15 chars.

Thus, the fix is easy - changing the size of the field to VARCHAR(255) to accomodate for [IPv6 addresses](https://helloacm.com/ipv6-is-dominant-but-has-the-world-actually-moved-on/).


![image.png](https://cdn.steemitimages.com/DQmUni3cZaEJ6K3xMAijkASiPANxfapvZBwsgUsx2hMcT8y/image.png)


Problem solved, and the user is happy!

![image.png](https://cdn.steemitimages.com/DQmPcrmqGGP7kGHAAvedV4xYspB7hWthtUzTcUYkJHji9J6/image.png)

Verifying that now the IPv6 is written to database:

![image.png](https://cdn.steemitimages.com/DQmZ5SkmMsLC9RhwVW9N7EhLiUEVg5VqmHA3oNy8pvthioR/image.png)

and account created successfully!


![image.png](https://cdn.steemitimages.com/DQmb3bQwcAuiTWaqWegAksZH8hsSjbbUh4jYVeokjzX6KKu/image.png)


PS: the IP addresses are stored temporarily to avoid service abuse from the same IP address.


@steemcurator01
@steemcurator02
@steemcurator03
@steemcurator04
@steemcurator05
@steemcurator06
@steemcurator07
@steemcurator08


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
