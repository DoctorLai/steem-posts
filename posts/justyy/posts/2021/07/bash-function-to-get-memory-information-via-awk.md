---
type: post
author: justyy
permlink: bash-function-to-get-memory-information-via-awk
title: BASH Function to Get Memory Information via AWK
category: programming
tags: [programming, bash, awk, blog, upfundme, zzan, palnet, whalepower]
created: '2021-07-23T00:16:42Z'
updated: '2021-07-23T00:16:42Z'
url: /programming/@justyy/bash-function-to-get-memory-information-via-awk
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 8
votes: 129
payout: 35.555
---

On Linux, we can cat the file "/proc/meminfo" to display memory related information:

```
$ cat /proc/memoinfo
MemTotal:       32939372 kB
MemFree:        31155452 kB
MemAvailable:   31269760 kB
Buffers:          242964 kB
Cached:           200756 kB
SwapCached:        10472 kB
Active:           853936 kB
Inactive:         630008 kB
Active(anon):     569276 kB
Inactive(anon):   467960 kB
Active(file):     284660 kB
Inactive(file):   162048 kB
Unevictable:           0 kB
Mlocked:               0 kB
SwapTotal:       1048572 kB
SwapFree:         829436 kB
Dirty:                24 kB
Writeback:             0 kB
AnonPages:       1037860 kB
Mapped:            91908 kB
Shmem:               376 kB
Slab:             176904 kB
SReclaimable:      75392 kB
SUnreclaim:       101512 kB
KernelStack:        7360 kB
PageTables:        20676 kB
NFS_Unstable:          0 kB
Bounce:                0 kB
WritebackTmp:          0 kB
CommitLimit:    17518256 kB
Committed_AS:    3736228 kB
VmallocTotal:   34359738367 kB
VmallocUsed:           0 kB
VmallocChunk:          0 kB
HardwareCorrupted:     0 kB
AnonHugePages:         0 kB
ShmemHugePages:        0 kB
ShmemPmdMapped:        0 kB
CmaTotal:              0 kB
CmaFree:               0 kB
HugePages_Total:       0
HugePages_Free:        0
HugePages_Rsvd:        0
HugePages_Surp:        0
Hugepagesize:       2048 kB
DirectMap4k:      812896 kB
DirectMap2M:    32741376 kB
DirectMap1G:     2097152 kB
```

We can grep a keyword and print the value using <a href="https://helloacm.com/a-simple-function-to-perform-integer-float-arithmetic-calculation-via-awk/" title="A Simple Function to Perform Integer/Float Arithmetic Calculation via AWK">awk</a> text filter. For example, the following BASH function allows you to extract the memory information with a key:

```
#!/bin/bash

function get_mem_info () {
    local key="$1"
    local val=$(cat /proc/meminfo | grep "$key" | awk -F ' ' '{ print $2; }')
    echo $val
}

get_mem_info $1
```

For example:

```
$ ./get_mem_info MemTotal
32939372
```

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Blog](https://helloacm.com/bash-function-to-get-memory-information-via-awk/)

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
