---
type: post
author: justyy
permlink: supporting-the-format-raw-output-for-the-str-api
title: Supporting the format=raw output for the Str API
category: witness-category
tags: [witness-category, sct, whalepower, api, steem, steemit, upfundme, zzan]
created: '2021-08-10T13:22:51Z'
updated: '2021-08-10T13:22:51Z'
url: /witness-category/@justyy/supporting-the-format-raw-output-for-the-str-api
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 3
votes: 123
payout: 40.505
---

Now, you can specify '?format=raw" to enforce a text/plain output.

For example:
```
curl -s -X POST "https://str.justyy.workers.dev/sudoku/?format=raw" -d "000002000
> 000030016
> 000947300
> 002400800
> 061000007
> 405000000
> 009200074
> 020000103
> 030010960"
843162795
297835416
156947328
372496851
961358247
485721639
619283574
524679183
738514962
```

For all APIs you can send a GET to API endpoint: 

String APIs provided by @justyy
  
    Add Query parameter ?format=raw to format output as RAW text


  - sudoku solver
curl -s -X POST "https://str.justyy.workers.dev/sudoku/" -d "000002000
000030016
000947300
002400800
061000007
405000000
009200074
020000103
030010960"
[["8","4","3","1","6","2","7","9","5"],["2","9","7","8","3","5","4","1","6"],["1","5","6","9","4","7","3","2","8"],["3","7","2","4","9","6","8","5","1"],["9","6","1","3","5","8","2","4","7"],["4","8","5","7","2","1","6","3","9"],["6","1","9","2","8","3","5","7","4"],["5","2","4","6","7","9","1","8","3"],["7","3","8","5","1","4","9","6","2"]]  

  - rot13 cipher
  GET: https://str.justyy.workers.dev/rot13/?s=Hello
  POST: curl -s -X POST -d "Hello" "https://str.justyy.workers.dev/rot13/"

  - rot47 cipher
  GET: https://str.justyy.workers.dev/rot47/?s=Hello
  POST: curl -s -X POST -d "Hello" "https://str.justyy.workers.dev/rot47/"

  - atob (Base64 Decode)
  GET: https://str.justyy.workers.dev/atob/?s=SGVsbG8sIFdvcmxkIQ==
  POST: curl -s -X POST -d "SGVsbG8sIFdvcmxkIQ==" "https://str.justyy.workers.dev/atob/"

  - btoa (Base64 Encode)
  GET: https://str.justyy.workers.dev/btoa/?s=Hello
  POST: curl -s -X POST -d "Hello" "https://str.justyy.workers.dev/btoa/"

  - md5 hashing
  GET: https://str.justyy.workers.dev/md5/?s=Hello
  POST: curl -s -X POST -d "Hello" "https://str.justyy.workers.dev/md5/"  

  - echo
  GET: https://str.justyy.workers.dev/echo/?s=Hello
  POST: curl -s -X POST -d "Hello" "https://str.justyy.workers.dev/echo/"    

  Please contact me justyy@zoho.com to report bugs or provide suggestions!
   
  To support @justyy, please vote him as a steem witness, thank you!
    https://steemyy.com/witness-voting/?witness=justyy&action=approve
  
  Buy Me a Coffee: https://www.buymeacoffee.com/y0BtG5R    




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
