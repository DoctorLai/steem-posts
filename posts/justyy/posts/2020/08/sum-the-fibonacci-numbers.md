---
type: post
author: justyy
permlink: sum-the-fibonacci-numbers
title: Sum The Fibonacci Numbers
category: math
tags: [math, wherein, wherein-daka, whalepower, blog, programming, upmefund, witness-category]
created: '2020-08-15T16:53:51Z'
updated: '2020-08-15T16:53:51Z'
url: /math/@justyy/sum-the-fibonacci-numbers
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/easy-latex-cache/tex_882caded33c9e36a815c7993cab7dd7e.png
children: 4
votes: 174
payout: 20.379
---

The <a href="https://helloacm.com/learning-powershell-recursive-fibonacci-computation/" title="Learning Powershell – Recursive Fibonacci Computation">Fibonacci</a> numbers are defined as the following sequence, with the current item is the sum of the previous two items.

F(1) = 0
F(2) = 1
F(N) = F(N - 1) + F(N - 2) for N &gt;= 3

The first few Fibonacci numbers are: 0, 1, 1, 2, 3, 5, 8, 13, 21...

Of course, it is trivial to write a loop to sum the Fibonacci numbers of first N items.

```
function sumOfFib(n) {
  let a = 0;
  let b = 1;
  let sum = 0;
  for (let i = 1; i &lt; n; ++ i) {
     let c = a + b;
     a = b;
     b = c;
     sum += a;
  }
  return sum;
}
```

Let's define the S function the sum of first few <a href="https://helloacm.com/sum-of-even-fibonacci-numbers/" title="Sum of Even Fibonacci Numbers">Fibonacci</a> numbers:

S(1) = F(1) = 0
S(2) = F(1) + F(2) = 1
S(3) = F(1) + F(2) + F(3) = 2
S(4) = F(1) + F(2) + F(3) + F(4) = 4
S(5) = F(1) + F(2) + F(3) + F(4) + F(5) = 7
...

We notice that 
https://helloacm.com/wp-content/uploads/easy-latex-cache/tex_882caded33c9e36a815c7993cab7dd7e.png

For example:
S(4) = F(6) - 1 = 5 - 1 = 4
S(3) = F(5) - 1 = 3 - 1 = 2

<h3>Using Induction to Prove the Fibonancci Sum Formula</h3>
S(1) = 0
S(2) = 1
Assume S(N) = F(N+2) - 1 stands.
S(N+1) = S(N) + F(N+1)
= F(N+2) + F(N+1) - 1
= F(N+3) - 1
And it also works for N+1!

<h3>Cancel Out the Fibonacci Numbers</h3>
We can rewrite the Fibonacci Formula as F(N) = F(N + 2) - F(N + 1).
Therefore,
https://helloacm.com/wp-content/uploads/easy-latex-cache/tex_5b0d46d6ed6c9aa9118a4410e5e8db3a.png
= F(2) - F(1) + F(3) - F(2) + F(4) - F(3) + .... F(N + 2) - F(N + 1)
Intermediate items are canceled out:
= F(N + 2) - F(1) = F(N + 2) - 1
How cool is that!



*Reposted to [Blog](https://helloacm.com/algorithm-to-sum-the-fibonacci-numbers/)*
<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
