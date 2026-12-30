---
type: post
author: turtlegraphics
permlink: turtle-random-walks
title: Turtle Random Walks
category: programming
tags: [programming, busy, tutorial, graphics, logo]
created: '2018-05-28T11:34:30Z'
updated: '2018-05-28T11:34:30Z'
url: /programming/@turtlegraphics/turtle-random-walks
app: busy/2.4.0
format: markdown
children: 0
votes: 52
payout: 5.729
---

@turtlegraphics aims to provide a set of simple-to-follow-and-fun-to-learn examples for [Logo Programming](https://steakovercooked.com/Software.Logo), which is known as Turtle Graphics for both parents and kids!.

## Logo Programming Source
```
cs to randomwalk
  repeat 100 [
    make "r parseInt(:random*3)
    if :r==0 [fd 20]
    if :r==1 [rt 90 fd 20]
    if :r==2 [lt 90 fd 20]
  ]   
end
randomwalk
```

`:random` returns a float number between 0 (inclusive) and 1. `parseInt`is a Javascript function that converts to integer. Please note that the expression in this LOGO version must not have spaces.

## Screenshot
![image.png](https://ipfs.busy.org/ipfs/QmYNeYEFmCYcwDWJdxrmKUhwTLV7n98RpACH5RjUM5YCxV)

## Logo Software
https://chrome.google.com/webstore/detail/logo-turtle/dcoeaobaokbccdcnadncifmconllpihp

## If you like this idea and update...
@turtlegraphics and the [LogoTurtle](https://chrome.google.com/webstore/detail/logo-turtle/dcoeaobaokbccdcnadncifmconllpihp) is maintained by @justyy 

Support him and his work as a [witness](https://steemit.com/witness-category/@justyy/justyy-just-another-witness) by

1. voting [him](https://steemconnect.com/sign/account_witness_vote?approve=1&witness=justyy) here, or
2. voting [him](https://v2.steemconnect.com/sign/account-witness-proxy?proxy=justyy&approve=1) as a proxy

Some of his contributions: **[SteemIt Tools, Bots, APIs and Tutorial](https://helloacm.com/tools/steemit/)** Thank you!
