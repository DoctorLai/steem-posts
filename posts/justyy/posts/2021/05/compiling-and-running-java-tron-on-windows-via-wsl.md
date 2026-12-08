---
type: post
author: justyy
permlink: compiling-and-running-java-tron-on-windows-via-wsl
title: Compiling and Running java-tron on Windows via WSL
category: witness-category
tags: [witness-category, sct, tron, steemit, dev, steemdev, blog, whalepower]
created: '2021-05-24T08:27:51Z'
updated: '2021-05-25T12:15:27Z'
url: /witness-category/@justyy/compiling-and-running-java-tron-on-windows-via-wsl
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmb8NnqNdh3KdtBQW6TBa6fkRwvcRtLNi5tnfPFmxiNT8b/image.png
children: 3
votes: 301
payout: 34.565
---

The Tron Blockchain Core: https://github.com/tronprotocol/java-tron can actually be compiled under Windows with the help of  WSL (Windows SubSystem for Linux)

# Install WSL
![image.png](https://cdn.steemitimages.com/DQmb8NnqNdh3KdtBQW6TBa6fkRwvcRtLNi5tnfPFmxiNT8b/image.png)

You can follow the steps here to install [WSL](https://helloacm.com/the-ubuntu-sub-system-new-bash-shell-in-windows-10/)

# Install Oracle-JDK-8
1. apt update
2. apt upgrade
3. Add the following line to /etc/apt/sources.list:
> deb https://debian.opennms.org/ stable main
4. Install GPG key of the repository:
> wget -O - http://debian.opennms.org/OPENNMS-GPG-KEY | sudo apt-key add -
5. Update the package index:
> sudo apt-get update
6. Install oracle-java8-installer deb package:
> sudo apt-get install oracle-java8-installer

# Build it using gradlew
$ ./gradlw --warning-mode all clean build

![image.png](https://cdn.steemitimages.com/DQmZHDoY86cMmsYQh2nGDBZzQypRN4ceRZRbiTMK6hM6Z8X/image.png)

# Using VSCode
We can use VSCode + Remote  - WSL Extension (so that you can develop on Windows). You may try using IntelliJ but some dependency may not resolve.

![image.png](https://cdn.steemitimages.com/DQmP35RwPSucBWcvbQvkovkJv567F8SSSBcQJQLonGxSgyW/image.png)

Start the Full Node. The -c specifies the config file and -d specifies the database i.e. output directory.
> nohup java -Xmx24g -XX:+UseConcMarkSweepGC -jar FullNode.jar  -c config.conf -d  database-path

Check the logs `tail -f logs/tron.log` and check for the blocks `tail -f logs/tron.log | grep -i pushblock`


![image.png](https://cdn.steemitimages.com/DQmRmMrD41D8173AEq9uiYUmPvUJmYmMGz2gwSqyKAbxG9c/image.png)

# Tests
However, at the time of writing, one test is failing:

![image.png](https://cdn.steemitimages.com/DQmVYgFjYnBDY3EQRXFg6wqQwFJFwYndWBJGx5yNgTDoeTK/image.png)

![image.png](https://cdn.steemitimages.com/DQmUNs3pTi8ofF5ApiPpGufSmohq5tTkGhAtaJcKxCCy6uk/image.png)

Apart from this, all good.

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
