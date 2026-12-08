---
type: post
author: justyy
permlink: sexy-one-liner-of-python-to-solve-the-fizzbuzz
title: Sexy One-liner of Python to Solve the FizzBuzz
category: wherein
tags: [wherein, wherein-daka, whalepower, programming, coding, codeonsteem, blog, tech]
created: '2020-11-17T19:10:24Z'
updated: '2020-11-17T19:10:24Z'
url: /wherein/@justyy/sexy-one-liner-of-python-to-solve-the-fizzbuzz
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 174
payout: 18.687
---

The <a href="https://helloacm.com/how-to-for-loop-and-do-math-arithmetic-operations-in-windows-nt-batch-the-fizzbuzz-programming-example/" title="How to For-Loop and do Math/Arithmetic Operations in Windows/NT Batch – the FizzBuzz Programming Example">FizzBuzz</a> is a famous beginner problem that is often used to start learning a new programming language. Compared to Simple Hello World, the FizzBuzz requires the usage of Loop and If check. The usual text-book solution to FizzBuzz is (in Python) as follows:

<pre lang=py>
class Solution:
    def solve(self, n):
        ans = []
        for i in range(1, n + 1):
            if i % 3 == i % 5 == 0:
                ans.append("FizzBuzz")
            elif i % 3 == 0:
                ans.append("Fizz")
            elif i % 5 == 0:
                ans.append("Buzz")
            else:
                ans.append(str(i))
        return ans
</pre>

This isn't Pythonic at all, with Python, you can do this in one-liner using the list comprehension:

<pre lang=py>
class Solution:
    def solve(self, n):
        return ["Fizz" * (i % 3 == 0) + 
                "Buzz" * (i % 5 == 0) or str(i) for i in range(1, n + 1)]
</pre>

Here you can use the multiply operator to repeat a string pattern n times in Python. This well serves the purpose of concatenating the <a href="https://helloacm.com/the-fizzbuzz-example-in-magik-programming-language/" title="The FizzBuzz Example in Magik Programming Language">Fizz</a> and Buzz when it is mod by both 3 and 5 (which is 15).

The OR operator defines the other cases when the number is not a multiple of 3, 5 or 15.

Related: <a href="https://helloacm.com/the-fizzbuzz-example-in-magik-programming-language/" title="The FizzBuzz Example in Magik Programming Language">The FizzBuzz Example in Magik Programming Language</a>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Algorithms, Blockchain and Cloud](https://helloacm.com/sexy-one-liner-of-python-to-solve-the-fizzbuzz/)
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
