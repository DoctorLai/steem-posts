---
type: post
author: justyy
permlink: bash-function-to-compute-the-greatest-common-divisor-and-least-common-multiples
title: BASH Function to Compute the Greatest Common Divisor and Least Common Multiples
category: programming
tags: [programming, bash, blog, whalepower, sct, upfundme, zzan, palnet]
created: '2021-07-26T09:37:39Z'
updated: '2021-07-26T09:37:39Z'
url: /programming/@justyy/bash-function-to-compute-the-greatest-common-divisor-and-least-common-multiples
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 5
votes: 96
payout: 37.299
---

We can compute the <a href="https://helloacm.com/how-to-compute-the-greatest-common-divisor-of-strings/" title="How to Compute the Greatest Common Divisor of Strings?">Greatest Common Divisor</a> (GCD) using Iterative Divide/Remainder Method. The following is the GCD implementation in BASH Programming:

```
#!/bin/bash

function gcd() {
    local x=$1
    local y=$2
    while [ $y -gt 0 ]; do
        local t=$x
        x=$y
        y=$((t%y))
    done
    echo $x
}
```

And the Least Common Multiples can be computed as the multipication of two integers divided by their GCD:

```
#!/bin/bash

function lcm() {
    local x=$1
    local y=$2
    local g=$(gcd $x $y)
    echo $((x*y/g))    
}
```

See also: <a href="https://helloacm.com/smallest-multiple-algorithm-using-bruteforce-or-gcd-lcm/" title="Smallest Multiple Algorithm using Bruteforce or GCD/LCM">Smallest Multiple Algorithm using Bruteforce or GCD/LCM</a>

The GCD Program in BASH: <a href="https://helloacm.com/the-bash-programming-tutorial-compute-the-gcd-greatest-common-divisor/" title="The Bash Programming Tutorial: Compute the GCD (Greatest Common Divisor)">BASH Function to Compute the Greatest Common Divisor and Least Common Multiples</a>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 


Reposted to [Blog](https://helloacm.com/bash-function-to-compute-the-greatest-common-divisor-and-least-common-multiples/)

^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
- [Steem Blockchain Tools](https://steemyy.com)
- [Free Cryptos API](https://steemit.com/witness-category/@justyy/serverless-api-to-query-the-cryptos-and-fiat)
- [VPS Database](https://anothervps.com/vps-database/)
- [Computing Technology Blog](https://helloacm.com)
- [A few useless tools](https://helloacm.com/tools/)
- [And some other online software/tools](https://steakovercooked.com/Software.Home)
- [Merge Files/Videos](https://slowapi.com/merge-videos/)
- [LOGO Turtle Programming Chrome Extension](https://chrome.google.com/webstore/detail/logo-turtle-graphics/dcoeaobaokbccdcnadncifmconllpihp)
- [Teaching Kids Programming - Youtube Channel](https://www.youtube.com/channel/UCK2ugmUOoYne1qQfSAph4nQ?view_as=subscriber) and [All Contents](https://github.com/DoctorLai/Teaching-Kids-Programming/blob/main/README.md)

#### Delegation Service
[Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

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
