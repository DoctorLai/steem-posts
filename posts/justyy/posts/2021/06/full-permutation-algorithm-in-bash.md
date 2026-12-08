---
type: post
author: justyy
permlink: full-permutation-algorithm-in-bash
title: Full Permutation Algorithm in BASH
category: programming
tags: [programming, sct, blog, whalepower, bash, algorithms, upmefund, zzan]
created: '2021-06-24T07:41:51Z'
updated: '2021-06-24T07:41:51Z'
url: /programming/@justyy/full-permutation-algorithm-in-bash
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 197
payout: 25.518
---

<h3>Swap Two Characters in BASH</h3>
In BASH, we can use "${#string}" to get the length of a string. And in a function, we use "local" keyword to declare local variables. And strings are immuntable in BASH, and thus we can use the following function to swap two characters in a string:

```
function swap() {
    local string=$1
    local len=${#string}
    local from=$2
    local to=$3
    local i=0
    local s=""
    while [[ $i -lt $len ]]; do
        if [[ $i -eq $from ]]; then
            s=$s${string:$to:1}
        elif [[ $i -eq $to ]]; then
            s=$s${string:$from:1}
        else
            s=$s${string:$i:1}
        fi
        i=$(($i+1))
    done
    echo $s
}
```

<h3>Full Permutation Algorithm in BASH</h3>
And then, with the perm function, we can recursively "swap" two letters and get the full permutation:

```
#!/bin/bash

function swap() {
    local string=$1
    local len=${#string}
    local from=$2
    local to=$3
    local i=0
    local s=""
    while [[ $i -lt $len ]]; do
        if [[ $i -eq $from ]]; then
            s=$s${string:$to:1}
        elif [[ $i -eq $to ]]; then
            s=$s${string:$from:1}
        else
            s=$s${string:$i:1}
        fi
        i=$(($i+1))
    done
    echo $s
}

function perm() {
    local string=$1
    local len=${#string}
    local idx=$2
    if [[ $idx -ge $len ]]; then
        echo $string
    else
        local i=$idx
        while [[ $i -lt $len ]]; do
            perm $(swap $string $i $idx) $((idx+1))
            i=$((i+1))
        done
    fi
}

perm $1
```

```
# ./perm.sh 123
123
132
213
231
321
312
```

Full Permutation Algorithms:
<ul>
<li><a href="https://helloacm.com/a-recursive-full-permutation-in-python/" title="A Recursive Full Permutation Algorithm in Python">A Recursive Full Permutation Algorithm in Python</a></li>
<li><a href="https://helloacm.com/teaching-kids-programming-recursive-permutation-algorithm/" title="Teaching Kids Programming – Recursive Permutation Algorithm">Teaching Kids Programming – Recursive Permutation Algorithm</a></li>
<li><a href="https://helloacm.com/the-permutation-iterator-in-python/" title="The Permutation Iterator in Python">The Permutation Iterator in Python</a></li>
<li><a href="https://helloacm.com/golang-full-permutation-command-line-tool/" title="GoLang: Full Permutation Command Line Tool">GoLang: Full Permutation Command Line Tool</a></li>
<li><a href="https://helloacm.com/teaching-kids-programming-introduction-to-permutation-and-combination/">Teaching Kids Programming - Introduction to Permutation and Combination</a></li>
<li><a href="https://helloacm.com/c-coding-exercise-permutations/">The Permutation Algorithm for Arrays using Recursion</a></li>
<li><a href="https://helloacm.com/full-permutation-algorithm-implementation-in-bash/" title="Full Permutation Algorithm Implementation in BASH">Full Permutation Algorithm Implementation in BASH</a></li>
</ul>

Reposted to [Blog](https://helloacm.com/full-permutation-algorithm-implementation-in-bash/)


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
