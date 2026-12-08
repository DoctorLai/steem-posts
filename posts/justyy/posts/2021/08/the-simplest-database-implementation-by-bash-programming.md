---
type: post
author: justyy
permlink: the-simplest-database-implementation-by-bash-programming
title: The Simplest Database Implementation by BASH Programming
category: bash
tags: [bash, programming, sct, whalepower, coding, upfundme, zzan, palnet]
created: '2021-08-17T20:56:24Z'
updated: '2021-08-17T20:56:24Z'
url: /bash/@justyy/the-simplest-database-implementation-by-bash-programming
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2016/03/bash-shellshock.png
children: 0
votes: 117
payout: 38.329
---

https://helloacm.com/wp-content/uploads/2016/03/bash-shellshock.png

The following is probably the simplest Database implementation using <a href="https://helloacm.com/bash-function-to-compute-the-greatest-common-divisor-and-least-common-multiples/" title="BASH Function to Compute the Greatest Common Divisor and Least Common Multiples">BASH</a> programming language. The BASH database provides four basic functions: db_clear() to truncate the database. The db_set() takes two parameters key and value which puts an entry key=value in the database. db_get() takes a parameter "key" that will retrieve the value for the entry "key". And the db_remove to remove an entry from the database.

```
#!/bin/bash

DATABASE_FILE=.database

function db_clear() {
  rm -f "$DATABASE_FILE"
}

function db_set() {
  echo "$1,$2" &gt;&gt; "$DATABASE_FILE"
}

function db_get() {
  grep "^$1," "$DATABASE_FILE" | sed -e "s/^$1,//" | tail -n 1
}

function db_remove() {
  db_set $1 ""
}
```

The underlying storage for the <a href="https://helloacm.com/how-to-restore-sql-database-backup-by-using-sql-server-management-studio/" title="How to restore SQL database backup by using SQL Server Management Studio?">database</a> is a plain text file (namely specified in variable DATABASE_FILE) where each entry is stored per line. The value for same entry key will be searched using the grep, sed and tail command so that only the latest value will be retrieved.

Example usages:

```
db_clear

db_set key key1
# key=key1
echo key=$(db_get key)  

db_set key key2
# key=key2
echo key=$(db_get key)

db_set name helloacm
db_set age 20

# name=helloacm
echo name=$(db_get name)
# age=20
echo age=$(db_get age) 
# 404=
echo 404=$(db_get 404)

echo DATBASE contents
# key,key1
# key,key2
# name,helloacm 
# age,20
cat "$DATABASE_FILE"
```

Removing an entry is the same as appending a "key," to the database file so that the latest value for the key will be NULL.

Reposted to [Blog](https://helloacm.com/the-simplest-database-implementation-by-bash-programming/)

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
