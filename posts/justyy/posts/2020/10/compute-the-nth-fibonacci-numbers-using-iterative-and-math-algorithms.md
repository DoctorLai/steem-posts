---
type: post
author: justyy
permlink: compute-the-nth-fibonacci-numbers-using-iterative-and-math-algorithms
title: Compute the Nth Fibonacci Numbers using Iterative and Math Algorithms
category: wherein
tags: [wherein, programming, whalepower, wherein-daka, blog, math, coding, codeonsteem]
created: '2020-10-25T17:12:18Z'
updated: '2020-10-25T17:12:18Z'
url: /wherein/@justyy/compute-the-nth-fibonacci-numbers-using-iterative-and-math-algorithms
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmS17DfBPNuFuQ7wkhZdABz2ZZ7ziSvL4pqafRYuJt9gdS/image.png
children: 2
votes: 150
payout: 12.589
---

<blockquote>
The Fibonacci sequence goes like this: 1, 1, 2, 3, 5, 8, 13, 21, 34, ... The next number can be found by adding up the two numbers before it, and the first two numbers are always 1. Write a function that takes an integer n and returns the nth Fibonacci number in the sequence.

Note: n will be less than or equal to 30.

Example 1
Input
n = 1
Output
1
Explanation
This is the base case and the first fibonacci number is defined as 1.

Example 2
Input
n = 6
Output
8
Explanation
Since 8 is the 6th fibonacci number: 1, 1, 2, 3, 5, 8.

Example 3
Input
n = 7
Output
13
Explanation
Since 13 is the seventh number: 1, 1, 2, 3, 5, 8, 13
</blockquote>

<h3>Iterative Algorithm to Compute the Nth Fibonacci Number</h3>
Iteratively, we can compute the next item in the Fibonacci sequences.

<pre lang=c>
int solve(int n) {
    int a = 1, b = 1;
    if (n &lt;= 2) return 1;
    for (int i = 1; i &lt; n; ++ i) {
        int c = a + b;
        a = b;
        b = c;
    }
    return a;
}
</pre>

The complexity is O(N) as we are iterating N times to find the Nth <a href="https://helloacm.com/algorithm-to-sum-the-fibonacci-numbers/" title="Algorithm to Sum The Fibonacci Numbers">Fibonacci</a> number. The space complexity is O(1) constant.

<h3>Using Binet's Formula to Compute the Nth Fibonacci Number</h3>
According to Binet's Formula, we can compute the Nth Fibonacci Number by the followign equation:


![image.png](https://cdn.steemitimages.com/DQmS17DfBPNuFuQ7wkhZdABz2ZZ7ziSvL4pqafRYuJt9gdS/image.png)

[math] \frac{(1+\sqrt(5))^n - (1-\sqrt(5))^n}{2^n\sqrt(5)} [/math]

Thus, the following C++ computes the Nth <a href="https://helloacm.com/sum-of-even-fibonacci-numbers/" title="Sum of Even Fibonacci Numbers">Fibonacci</a> Number using this equation which runs O(1) time and O(1) space (assuming the equation computation is O(1) constant))

<pre lang=c>
int solve(int n) {
   return (pow(1 + sqrt(5), n) - pow(1 - sqrt(5), n)) / (pow(2, n) * sqrt(5));
}
</pre>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Algorithm Blockchain and Cloud](https://helloacm.com/compute-the-nth-fibonacci-numbers-using-iterative-and-math-algorithms/)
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
