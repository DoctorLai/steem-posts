---
type: post
author: justyy
permlink: the-simple-console-rocket-animation-in-python
title: The Simple Console Rocket Animation in Python
category: wherein
tags: [wherein, wherein-daka, python, whalepower, programming, blog, tech, animation]
created: '2020-11-14T13:10:24Z'
updated: '2020-11-14T13:10:24Z'
url: /wherein/@justyy/the-simple-console-rocket-animation-in-python
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 1
votes: 132
payout: 11.767
---

I have implemented a C/C++ Rocket that launches a rocket in the console in this post: <a href="https://helloacm.com/simple-cc-rocket-animation/" title="Simple C/C++ Rocket Animation">Simple C/C++ Rocket Animation</a>. My sons recently start learning Python programming and I think it would be cool to make a Python rocket version:

Here we go:

```
# save this as rocket.py
from time import sleep

def printRocket():
    print(
"""
           _
          /^\\
          |-|
          | |
          |N|
          |A|
          |S|
          |A|
         /| |\\
        / | | \\
       |  | |  |
       `-\\"\\"\\"-`
""")
    
printRocket()

delay = 300
for i in range(60):
    print()
    sleep(delay/1000)
    delay = delay * 0.9
```

And here is how it looks like when you launch the rocket simulation by <em>python3 rocket.py</em>

https://helloacm.com/wp-content/uploads/2020/11/rocket-simulation-in-python.mp4

It is a very simple rocket launching code ever. We just wait and print empty <a href="https://helloacm.com/two-lines-of-c-code-to-convert-an-array-into-sorted-unique-elements/" title="Two Lines of C++ Code to Convert an Array into Sorted Unique Elements">lines</a> (that pushes the rocket upward). The time interval between two blank line printing is shorter and shorter (multiplier by 0.9 because the rocket is accelerating faster and faster until it is fully into the sky then we can't see it anymore after 60 empty lines)


--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 


Reposted to [ALGORITHMS, BLOCKCHAIN AND CLOUD](https://helloacm.com/the-simple-console-rocket-animation-in-python/)
---------------

Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!** and you can also vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
