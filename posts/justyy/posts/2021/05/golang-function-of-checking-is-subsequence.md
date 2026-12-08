---
type: post
author: justyy
permlink: golang-function-of-checking-is-subsequence
title: GoLang Function of Checking Is Subsequence
category: golang
tags: [golang, programming, sct, whalepower, coding, blog, upmefund, palnet]
created: '2021-05-26T10:37:12Z'
updated: '2021-05-26T10:37:12Z'
url: /golang/@justyy/golang-function-of-checking-is-subsequence
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 4
votes: 218
payout: 36.56
---

<blockquote>
Given two strings s and t, return true if s is a subsequence of t, or false otherwise.

A subsequence of a string is a new string that is formed from the original string by deleting some (can be none) of the characters without disturbing the relative positions of the remaining characters. (i.e., "ace" is a subsequence of "abcde" while "aec" is not).

Example 1:
Input: s = "abc", t = "ahbgdc"
Output: true

Example 2:

Input: s = "axc", t = "ahbgdc"
Output: false
</blockquote>

<h3>Is Subsequence Algorithm in GoLang</h3>
<a href="https://helloacm.com/two-pointer-algorithm-to-count-the-sum-of-three-numbers-less-than-target/" title="Two Pointer Algorithm to Count the Sum of Three Numbers Less than Target">Two Pointers</a>, moving both pointers i and j if the s[i] is equal to t[j]. Otherwise, only move pointer j until j reaches the end.

<pre lang=c>
func isSubsequence(s string, t string) bool {
    var ls, lt = len(s), len(t)
    if ls &gt; lt {
        return false
    }
    var i, j = 0, 0
    for i &lt; ls && j &lt; lt {
        if s[i] == t[j] {
            i += 1
        }
        j += 1
    }
    return i == ls
}
</pre>

Assuming length of s is smaller than t - the time complexity is O(N) where N is the number of strings in t. The space complexity is O(1).

Subsequence Algorithms in Other Programming Languages:
<ul>
<li><a href="https://helloacm.com/teaching-kids-programming-is-subsequence-algorithm-via-two-pointer/" title="Teaching Kids Programming – Is Subsequence Algorithm via Two Pointer">Teaching Kids Programming – Is Subsequence Algorithm via Two Pointer</a></li>
<li><a href="https://helloacm.com/the-subsequence-algorithm-for-two-strings-how-to-check-if-a-string-is-subsequence-of-another/" title="The Subsequence Algorithm for Two Strings – How to Check if a String is Subsequence of Another?">The Subsequence Algorithm for Two Strings – How to Check if a String is Subsequence of Another?</a></li>
<li><a href="https://helloacm.com/golang-function-of-checking-is-subsequence/" title="GoLang Function of Checking Is Subsequence">GoLang Function of Checking Is Subsequence</a></li>
<li><a href="https://helloacm.com/algorithms-to-check-if-a-string-is-a-subsequence-string-of-another-string/">Algorithms to Check if a String is a Subsequence String of Another String</a>
</li></ul>

Hey, in Python, you can do this in Pythonic way: <a href="https://helloacm.com/python-function-to-check-subsequence/" title="Python Function to Check Subsequence">Python Function to Check Subsequence</a>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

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
