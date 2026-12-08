---
type: post
author: justyy
permlink: adding-the-api-readme-for-steem-apps
title: Adding the API Readme for steem-apps
category: witness-category
tags: [witness-category, sct, api, whalepower, steemit, steem, steemdev, blog]
created: '2021-05-15T16:08:42Z'
updated: '2021-05-15T16:08:42Z'
url: /witness-category/@justyy/adding-the-api-readme-for-steem-apps
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 242
payout: 45.975
---

Previously, I have developed the steem-apps plugin, and i am now adding the Read Me when you do a GET request to it:

<pre>
$ curl -s "https://steem-apps.justyy.workers.dev/"
API for Steem Blockchain, developed/maintained by @justyy
Please visit https://steemyy.com for more details

        Endpoint:
            /plugins
                Check RPC Node Plugins
                Requires POST Body set to RPC Node
                For example: 
                    curl -s --data "https://api.steemit.com" https://steem-apps.justyy.workers.dev/plugins
                Result:
                    {
                        "node":"https://api.steemit.com",
                        "time":"2021-05-15T10:05:43.790Z",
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
</pre>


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
