---
type: post
author: justyy
permlink: chrome-thinks-the-api-is-dangerous
title: Chrome Thinks the API is Dangerous
category: hive-102132
tags: [hive-102132, chrome, blog, api, steem, steemit]
created: '2022-10-21T22:05:21Z'
updated: '2022-10-21T22:05:21Z'
url: /hive-102132/@justyy/chrome-thinks-the-api-is-dangerous
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXbUfSKmYWPDkWCawWEvGCgnLpcYNAoQzb28sKGDpW6Ne/image.png
children: 0
votes: 150
payout: 28.756
---

I was planning to add plugins detection in the [Node Status Tool](https://steemyy.com/node-status.php).

Apparently, if you type in the API (https://steem-apps.justyy.workers.dev/) which is used to detect the plugins of a Steem RPC Node in Chrome, you will see a big RED warning saying this is dangerous.

![image.png](https://cdn.steemitimages.com/DQmXbUfSKmYWPDkWCawWEvGCgnLpcYNAoQzb28sKGDpW6Ne/image.png)

![image.png](https://cdn.steemitimages.com/DQmSvi5YfCaxFPqQde26J1ddCrPbuxw4bKJxK9utExnA3Ac/image.png)

If you  are using other browsers, it won't show this warning, as this is specific to Google's Chrome browser. Also, if you type in on command line e.g. using curl:

> $ curl -s --data "https://api.steemit.com" https://steem-apps.justyy.workers.dev/plugins
```json
{
  "node": "https://api.steemit.com",
  "time": "2022-10-21T21:52:28.254Z",
  "enabled_plugins": [
    "account_by_key_api",
    "account_history_api",
    "block_api",
    "database_api",
    "condenser_api",
    "follow_api",
    "market_history_api",
    "rc_api",
    "reputation_api",
    "tags_api",
    "network_broadcast_api"
  ],
  "disabled_plugins": [
    "debug_node_api",
    "rewards_api",
    "transaction_status_api"
  ]
}
```

Anyway, I've filed a report, and it might help if you could do the same.

![image.png](https://cdn.steemitimages.com/DQmbtQR54xg1VLYX6inQWVwaZNVjV2Q3oRiBzJPYfC17HYb/image.png)


https://justyy.com/png/whale.png

<hr/>

^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
- [Steem Blockchain Tools, Services and API](https://steemyy.com)
- [Free Cryptos API](https://steemit.com/witness-category/@justyy/serverless-api-to-query-the-cryptos-and-fiat)
- [VPS Database](https://anothervps.com/vps-database/)
- [Computing Technology Blog](https://helloacm.com)
- [A few useless tools](https://helloacm.com/tools/)
- [And some other online software/tools](https://steakovercooked.com/Software.Home)
- [Merge Files/Videos](https://slowapi.com/merge-videos/)
- [Teaching Kids Programming - Youtube Channel](https://www.youtube.com/c/DoctorLai?view_as=subscriber) and [All Contents](https://zhihua-lai.com/teaching/)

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
- [Become my Patreon](https://www.patreon.com/doctorlai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg

1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses

Follow me at [https://steemyy.com](https://steemyy.com)
And, don't forget, you can swap your STEEM to USDT (TRC-20) via [Super Easy/Handy Service to Convert your STEEM or SBD to USDT (TRC-20)](https://steemyy.com/steem2usdt.php)
