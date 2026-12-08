---
type: post
author: justyy
permlink: using-postman-with-collections-runner-to-test-api-to-steem-rpc-node
title: Using Postman (with Collections Runner) to Test API to Steem RPC Node
category: wherein
tags: [wherein, wherein-daka, whalepower, postman, blog, technology, steem, steemdev]
created: '2020-10-07T18:41:27Z'
updated: '2020-10-07T18:41:27Z'
url: /wherein/@justyy/using-postman-with-collections-runner-to-test-api-to-steem-rpc-node
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmfYkMdEALHjJCgdoegJgdn8hZB4KzMjWaFk9tF8Vvp7Vf/image.png
children: 2
votes: 167
payout: 13.471
---

[PostMan](https://app.getpostman.com/join-team?invite_code=55a99bcde43ea8c427c111a99d08f321&ws=70ef59e5-f2fc-4cb3-aa6d-814e7b1e3ecc) is a powerful tool in development to test the API. Also it allows you to [mock API server](https://helloacm.com/how-to-create-a-mock-echo-soap-rest-api-using-soapui/).

## GetVersion
URL (Steem Load Balancer RPC Node): https://steem.justyy.workers.dev
Method: POST
Body (Raw Text): 
> {"id":0,"jsonrpc":"2.0","method":"call","params":["login_api","get_version",[]]}

![image.png](https://cdn.steemitimages.com/DQmfYkMdEALHjJCgdoegJgdn8hZB4KzMjWaFk9tF8Vvp7Vf/image.png)

## Collections Runner
We can schedule API calls continuously:

![image.png](https://cdn.steemitimages.com/DQmY3aYtnG31Zm529aVUZ244egCAGog8CchY938XLdhcr9C/image.png)

Results:

![image.png](https://cdn.steemitimages.com/DQmPh28aUDSDcMsoTwLvZEhkpgR8Phs5qgat3emKietjVC5/image.png)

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
