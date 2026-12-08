---
type: post
author: justyy
permlink: python-function-to-solve-the-chicken-and-rabbit-math-problem
title: Python Function to Solve the Chicken and Rabbit Math Problem
category: programming
tags: [programming, codeonsteem, wherein, wherein-daka, whalepower, coding, algorithms, blog]
created: '2020-11-03T12:06:18Z'
updated: '2020-11-03T12:07:00Z'
url: /programming/@justyy/python-function-to-solve-the-chicken-and-rabbit-math-problem
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/11/python3-solve-rabbit-and-chicken-768x1024.jpg
children: 8
votes: 143
payout: 12.063
---

Problem statement: Given a cage that has R rabbits and C chicken, and we know there are H heads and L legs. So find out the value of R and C (how many rabbits and how many chicken)

<h3>Math Equation to solve chicken and rabbit problem</h3>
We can express the problem using Math equations:

R + C = H 
4\*R + 2\*C = L 

We know a rabbit has four legs and a chicken has two legs. Both rabbit and chicken have only 1 head (of course!). In the above <a href="https://helloacm.com/simple-method-to-insert-math-equations-in-steemit-markdown-editor/" title="Simple Method to Insert Math Equations in SteemIt MarkDown Editor">equation</a>, we have 2 unknowns R and C, and the H and L are given, and thus we can solve the equation for the unknowns.

<h3>Bruteforce Algorithm to solve Chicken and Rabbit</h3>
We can <a href="https://helloacm.com/bruteforce-and-rolling-hash-algorithm-to-compute-the-longest-happy-prefix-string-equal-prefix-and-suffix/" title="Bruteforce and Rolling Hash Algorithm to Compute the Longest Happy Prefix String (Equal Prefix and Suffix)">bruteforce</a> R or C from 0 to the maximum H value, and then check if the legs are the same as L.

<pre lang=py>
def solve(heads, legs):
  r = 0
  while r &lt;= heads:
    c = heads - r
    if 4 * 4 + 2 * c == legs:
      return [r, c]
    r += 1
  return None # can't find any valid solution
</pre>

<a href="https://helloacm.com/wp-content/uploads/2020/11/python3-solve-rabbit-and-chicken.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/11/python3-solve-rabbit-and-chicken-768x1024.jpg" alt="" width="680" height="907" class="alignnone size-large wp-image-113085" /></a>

<a href="https://helloacm.com/wp-content/uploads/2020/11/whiteboard-rabbit-chicken.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/11/whiteboard-rabbit-chicken-1024x768.jpg" alt="" width="680" height="510" class="alignnone size-large wp-image-113086" /></a>

There are only H possibilities and sure this can be solved by computer in no time.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Algorithms, Blockchain, and Cloud](https://helloacm.com/python-function-to-solve-the-chicken-and-rabbit-math-problem/)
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
