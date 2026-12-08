---
type: post
author: justyy
permlink: c-currency-number-format-function
title: C++ Currency Number Format Function
category: programming
tags: [programming, codeonsteem, wherein, whalepower, wherein-daka, coding, blog, algorithms]
created: '2020-10-29T22:21:51Z'
updated: '2020-10-29T22:21:51Z'
url: /programming/@justyy/c-currency-number-format-function
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 5
votes: 112
payout: 15.099
---

<blockquote>
Penny for Your Thoughts

Given a positive integer n representing the amount of cents you have, return the formatted currency amount. For example, given n = 123456, return "1,234.56".

Example 1
Input
n = 132
Output
"1.32"

Example 2
Input
n = 2
Output
"0.02"

Example 3
Input
n = 100000000
Output
"1,000,000.00"
</blockquote>

<h3>Format a Currency Number using C++</h3>
Although this task may seem simple with the <a href="https://helloacm.com/replace-wordpress-inbuilt-search-box-with-google-customize-search/" title="Replace WordPress inbuilt Search Box with Google Customize Search">inbuilt</a> function such as <em>printf</em> or the String format (in Python), to implement this number/currency formating it seems not a trival task. First we would need to get the penny part (fraction) by computing the last two digits (remainder by 100). Then we need to group the <a href="https://helloacm.com/power-digit-sum-what-is-the-sum-of-the-digits-of-the-number-21000/" title="Power Digit Sum: What is the sum of the digits of the number 2^1000?">other digits</a> into three.

We need a string pad function to add the leading zeros for the middle groups and also the penny (up to 2 digits such as 0.01). The most significant group should not add <a href="https://helloacm.com/how-to-compute-the-number-complement-for-integers/" title="How to Compute the Number Complement for Integers?">leading zeros.</a> The numbers are separated by comma.

<pre lang=c>
string solve(int n) {
    auto pad = [](int v, int d) {
        string ans = std::to_string(v);
        if (ans.size() &lt; d) {
            ans = string(d - (int)ans.size(), '0') + ans;
        }
        return ans;
    };
    int cents = n % 100;
    n /= 100;
    vector&lt;int&gt; groups;
    while (n &gt; 0) {
        groups.insert(begin(groups), n % 1000);
        n /= 1000;
    }
    string ans = "";
    if (!groups.empty()) {
        ans += std::to_string(groups[0]);
        if (groups.size() &gt; 1) {
            ans += ",";
            for (int i = 1; i + 1 &lt; groups.size(); ++ i) {
                ans += pad(groups[i], 3) + ",";
            }              
            ans += pad(groups.back(), 3);
        }
    } else {
        ans += "0";
    }
    ans += ".";
    ans += pad(cents, 2);
    return ans;
}
</pre>

The above C++ function declares a local <a href="https://helloacm.com/how-to-define-lambda-functions-in-c11/" title="How to Define Lambda Functions in C++11?">lambda</a> function using the functional syntax. Then we group the digits into three and put them in the vector. Then we pad each group including the penny part.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Computing and Technology](https://helloacm.com/c-currency-number-format-function/)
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
