---
type: post
author: justyy
permlink: find-the-least-number-sums-of-perfect-squares
title: Find the Least Number Sums of Perfect Squares
category: wherein
tags: [wherein, wherein-daka, whalepower, blog, programming, technology, algorithms, codeonsteem]
created: '2020-09-20T15:12:27Z'
updated: '2020-09-20T15:12:27Z'
url: /wherein/@justyy/find-the-least-number-sums-of-perfect-squares
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/09/python.png
children: 1
votes: 119
payout: 13.203
---

https://helloacm.com/wp-content/uploads/2017/09/python.png

<blockquote>
Given a positive integer n, find the least number of perfect square numbers (for example, 1, 4, 9, 16, ...) which sum to n.

Example 1:
Input: n = 12
Output: 3 
Explanation: 12 = 4 + 4 + 4.
Example 2:

Input: n = 13
Output: 2
Explanation: 13 = 4 + 9.
</blockquote>

Mathematically proven that we need at most up to 4 perfect squares that can be sum up to any positive integers. We also known <a href="https://helloacm.com/dynamic-programming-perfect-squares/" title="Dynamic Programming – Perfect Squares">in this post</a> that we can use Dynamic programming to compute the least number of perfect square numbers that sum up to n.

The DP equation is:

```
f(0) = 0
f(i) = min(f(i), f(i - j * j); // for j * j <= i
```

To print which perfect square numbers are summing up to N, we can use another array to record the last perfect square and then keep tracking back last perfect squares until nothing remained. This works because of the inherent <a href="https://helloacm.com/dynamic-programming-algorithm-to-compute-the-max-dot-product-of-two-subsequences/" title="Dynamic Programming Algorithm to Compute the Max Dot Product of Two Subsequences">Dynamic Programming</a> characteristics - the sub problems are also optimial.

The following Python solution prints the solution to the least number of perfect square sums, for example: 1234 = sqr(3) + sqr(35).

```
def computeMinSquare(N):
    M = 100000 # marks as not-visited
    ans = [M] * (N+1)
    last = [0]* (N+1)
    ans[0] = -1
    for i in range(1, N+1):    
        for j in range(i):
            if (i &gt;= j * j) and ans[i - j*j] != M and (ans[i] > ans[i-j*j]+1):
                last[i] = j  # remember the perfect square
                ans[i] = min(ans[i], ans[i - j * j] + 1) # DP Equation
    s = []
    j = N
    while (j > 0) and (last[j] > 0):
        a = last[j]
        s.append("sqr("+str(a) + ")")
        j = j - last[j]*last[j]
    print(str(N) + " = " + " + ".join(s))

# prints 1234 = sqr(3) + sqr(35)
computeMinSquare(1234)
```

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Computing Technology](https://helloacm.com/find-the-least-number-sums-of-perfect-squares/)

---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database/)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
