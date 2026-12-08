---
type: comment
author: justyy
permlink: re-steemitdev-last-chance-to-update-steemd-steemit-com-will-be-retired-on-january-6-20180103t104716810z
parent_author: steemitdev
parent_permlink: last-chance-to-update-steemd-steemit-com-will-be-retired-on-january-6
root_author: steemitdev
root_permlink: last-chance-to-update-steemd-steemit-com-will-be-retired-on-january-6
root_title: Last chance to update - steemd.steemit.com will be retired on January 6
depth: 1
category: steemitdev
tags: [steemitdev]
created: '2018-01-03T10:47:18Z'
updated: '2018-01-03T10:47:18Z'
url: /steemitdev/@steemitdev/last-chance-to-update-steemd-steemit-com-will-be-retired-on-january-6#@justyy/re-steemitdev-last-chance-to-update-steemd-steemit-com-will-be-retired-on-january-6-20180103t104716810z
app: steemit/0.1
children: 0
votes: 6
payout: 1.042
---

Currently, the Steem Python library likes this:
```
11 eof_exception: End Of File
stringstream
    {}
    th_a  sstream.cpp:109 peek

    {"str":""}
    th_a  json.cpp:478 from_string
```
<Br/>
but not this format:

```
{"status":"OK","datetime":"2018-01-03T10:45:43.043347","source_commit":"6e4e4ed9dbd40e0bfac9cb2722c7f13d714542f1","docker_tag":"latest"}
```

So, could you tell me the difference (in terms of usage scenarios?) thanks.
