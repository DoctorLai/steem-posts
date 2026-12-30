---
type: post
author: turtlegraphics
permlink: how-to-draw-a-chessboard-in-logo
title: How to Draw a Chessboard in LOGO?
category: busy
tags: [busy, programming, tutorial, turtle-graphics, graphics]
created: '2018-05-22T19:44:48Z'
updated: '2018-05-22T19:44:48Z'
url: /busy/@turtlegraphics/how-to-draw-a-chessboard-in-logo
app: busy/2.4.0
format: markdown
children: 1
votes: 50
payout: 7.665
---

@turtlegraphics aims to provide a set of simple-to-follow-and-fun-to-learn examples for [Logo Programming](https://steakovercooked.com/Software.Logo), which is known as Turtle Graphics for both parents and kids!.

## Logo Programming Source
```
TO FK :B
  HT # hide the turtle
  IF :B>15 [STOP]
  REPEAT 4 [FD :B RT 90]
  FK :B+1 # draw a bigger square to fill
END

TO QP :Y
  IF :Y>4 [STOP]
  REPEAT 4 [FK 15 FD 15 FK 1 FD 15]
  RT 90 FD 30 RT 90
  REPEAT 4 [FK 15 FD 15 FK 1 FD 15]
  RT 180
  QP :Y+1
END

QP 1
```

Procedure `FK` draws a solid square by recursively drawing a smaller square in it.  The Chessboard is then drawn by recursively drawing interleaving squares.

## Screenshot
![image.png](https://ipfs.busy.org/ipfs/QmPgq5AmwpxZCbxgb3tYy8fWk3oPYUSrPSVgiGNLNH1vu2)

## Logo Software
https://chrome.google.com/webstore/detail/logo-turtle/dcoeaobaokbccdcnadncifmconllpihp

## If you like this idea and update...
@turtlegraphics and the [LogoTurtle](https://chrome.google.com/webstore/detail/logo-turtle/dcoeaobaokbccdcnadncifmconllpihp) is maintained by @justyy 

Support him and his work as a [witness](https://steemit.com/witness-category/@justyy/justyy-just-another-witness) by

1. voting [him](https://steemconnect.com/sign/account_witness_vote?approve=1&witness=justyy) here, or
2. voting [him](https://v2.steemconnect.com/sign/account-witness-proxy?proxy=justyy&approve=1) as a proxy

Some of his contributions: **[SteemIt Tools, Bots, APIs and Tutorial](https://helloacm.com/tools/steemit/)** Thank you!
