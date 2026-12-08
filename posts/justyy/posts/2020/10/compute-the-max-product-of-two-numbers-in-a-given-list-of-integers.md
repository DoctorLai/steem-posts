---
type: post
author: justyy
permlink: compute-the-max-product-of-two-numbers-in-a-given-list-of-integers
title: Compute the Max Product of Two Numbers in a Given List of Integers
category: programming
tags: [programming, codeonsteem, wherein, whalepower, wherein-daka, coding, blog, algorithms]
created: '2020-10-30T22:03:15Z'
updated: '2020-10-30T22:03:15Z'
url: /programming/@justyy/compute-the-max-product-of-two-numbers-in-a-given-list-of-integers
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 138
payout: 15.217
---

<blockquote>
Given a list of integers, find the largest product of two distinct elements.

Example 1
Input
nums = [5, 1, 7]
Output
35
Explanation
35 is the largest product that can be made from 5 * 7

Example 2
Input
nums = [7, 1, 7]
Output
49
Explanation
49 is the largest product that can be made from 7 * 7. The values can be the same but they must be separate elements.

Example 3
Input
nums = [-5, 1, -7]
Output
35
Explanation
35 is the largest product that can be made from -5 * -7.

Hints:
We can do it in O(N) by calculating the smallest two numbers and the largest two numbers and calculating the maximum products.
</blockquote>

<h3>Sort and Compute the Max Product</h3>
We can sort the list of numbers in O(NLogN) time. Then we just need to compare the <a href="https://helloacm.com/algorithm-to-compute-the-largest-triple-products-from-array/" title="Algorithm to Compute the Largest Triple Products from Array">product</a> of the biggest two numbers and the one computed from the smallest two numbers (could be negative).

<pre lang=c>
int solve(vector&lt;int&gt;& nums) {
    sort(begin(nums), end(nums));
    return max(nums[0] * nums[1], 
               nums.back() * nums[nums.size() - 2]);
}
</pre>

<h3>Linear Algorithm to Compute the Max Product</h3>
We can find the minimum and maximum two numbers in Linear time. And the max product would be the maximum of product from the <a href="https://helloacm.com/smallest-multiple-algorithm-using-bruteforce-or-gcd-lcm/" title="Smallest Multiple Algorithm using Bruteforce or GCD/LCM">smallest two numbers</a> and the ones from the largest two numbers. 

<pre lang=c>
int solve(vector&lt;int&gt;& nums) {
    int c = INT_MAX, d = c;
    int a = -INT_MAX - 1, b = a;
    for (const auto &n: nums) {
        if (n &gt;= a) {
            b = a;
            a = n;
        } else if (n &gt;= b) {
            b = n;
        }
        if (n &lt;= d) {
            c = d;
            d = n;
        } else if (n &lt;= c) {
            c = n;
        }
    }
    return max(a * b, c * d);
}
</pre>

The space complexity is O(1) constant.


--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Computing and Technology](https://helloacm.com/compute-the-max-product-of-two-numbers-in-a-given-list-of-integers/)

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
