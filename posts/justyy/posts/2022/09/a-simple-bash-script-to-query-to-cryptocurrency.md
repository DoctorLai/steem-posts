---
type: post
author: justyy
permlink: a-simple-bash-script-to-query-to-cryptocurrency
title: A Simple BASH Script to Query to Cryptocurrency
category: witness-category
tags: [witness-category, witness, bash, ticker, cryptocurrency, blog, programming, upfundme]
created: '2022-09-15T20:31:27Z'
updated: '2022-11-09T22:22:24Z'
url: /witness-category/@justyy/a-simple-bash-script-to-query-to-cryptocurrency
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXWXDAmQg25kirJ6wB8LfL4nvrpZFqTee4eiRuAJu7NTr/image.png
children: 8
votes: 178
payout: 30.566
---

## Improved version: [BASH Script to Query and Monitor the Crypto Prices (Exchange Rate to Fiat)](https://helloacm.com/bash-script-to-query-and-monitor-the-crypto-prices-exchange-rate-to-fiat/)


![image.png](https://cdn.steemitimages.com/DQmXWXDAmQg25kirJ6wB8LfL4nvrpZFqTee4eiRuAJu7NTr/image.png)

Here is a quick BASH script that allows you to do something like this:

./ticker
e.g. ././ticker steem usd
./ticker steem usd
"1 steem = 0.21412699896499998 usd"
./ticker 2 steem gbp
"2 steem = 0.3794 gbp"
./ticker eth 2 btc
"26.331085755738364 eth = 2 btc"

```bash
#!/bin/bash

check_json=$(echo "{ }" | jq)
if [ "$check_json" != "{}" ]; then
        echo "jq not installed"
        exit 1
fi

if [ "$1" == "" ]; then
        echo "e.g. ./$0 steem usd"
fi

API="https://price.justyy.workers.dev/query/"

curl -s -X POST -d "$*" $API | jq .result[0]
```

This requires the [jq to parse the JSON](https://helloacm.com/how-to-read-parameters-from-a-json-file-in-bash-script/) output from the Crypto API made by @justyy (myself) on cloudflare workers serverless technology.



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

#### Steem/Swap to USDT Swap
I also made this [Super Easy/Handy Service to Convert your STEEM or SBD to USDT (TRC-20)](https://steemyy.com/steem2usdt.php)

#### Delegation Service
[Voting Power Considered in Voting Schema](https://steemit.com/blog/@justyy/voting-power-considered-in-voting-schema) and [Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=10000)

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
