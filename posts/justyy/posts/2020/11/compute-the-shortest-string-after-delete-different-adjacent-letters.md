---
type: post
author: justyy
permlink: compute-the-shortest-string-after-delete-different-adjacent-letters
title: Compute the Shortest String After Delete Different Adjacent Letters
category: programming
tags: [programming, whalepower, wherein, wherein-daka, codeonsteem, coding, blog, algorithms]
created: '2020-11-05T17:50:15Z'
updated: '2020-11-05T17:50:15Z'
url: /programming/@justyy/compute-the-shortest-string-after-delete-different-adjacent-letters
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 184
payout: 12.15
---

<blockquote>
Given a string s consisting only of 1s and 0s, you can delete any two adjacent letters if they are different. Return the length of the smallest string that you can make if you're able to perform this operation as many times as you want.

Example 1
Input
s = "11000"
Output
1
Explanation
After deleting "10" we get "100" and we can delete another "10" to get "0" which has a length of 1.
</blockquote>

<h3>Intuitive Bruteforce Simulation Algorithm to Obtain Shortest String After Deletion</h3>
As always, we can simulate the process by deleting as many "10" and "01" <a href="https://helloacm.com/two-pointer-with-sliding-window-algorithm-to-compute-the-longest-substring-with-at-most-k-distinct-characters/" title="Two Pointer with Sliding Window Algorithm to Compute the Longest Substring with At Most K Distinct Characters">substring</a> from the original string until we can't.

<pre lang=c>
int solve(string s) {
    while (true) {
        auto a = s.find("10");
        int res = s.size();
        if (a != string::npos) {
            s.erase(a, 2);
        }
        auto b = s.find("01");
        if (b != string::npos) {
            s.erase(b, 2);
        }
        if (res == s.size()) break;
    }
    return s.size();
}
</pre>

However, this is not efficient as finding the substring and removing it repeatedly takes O(N^2) time.

<h3>Math Algorithm to Compute the Diffence</h3>
In fact, every 1 will cancel out the 0, and vice versa. Thus, we just have to compute the difference by the number of 1's and 0's. This <a href="https://helloacm.com/algorithm-to-count-the-number-of-substrings-with-only-1s/" title="Algorithm to Count the Number of Substrings With Only 1s">math algorithm</a> takes O(N) time and O(1) constant space.

<pre lang=c>
int solve(string s) {
    int a = 0;
    for (const auto &n: s) {
        a += n == '1';
    }
    return abs(a - ((int)s.size() - a));
}
</pre>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 


Reposted to [Algorithms, Blockchain, and Cloud](https://helloacm.com/compute-the-shortest-string-after-delete-different-adjacent-letters/)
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
