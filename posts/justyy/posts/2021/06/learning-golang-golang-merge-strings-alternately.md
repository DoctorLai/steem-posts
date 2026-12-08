---
type: post
author: justyy
permlink: learning-golang-golang-merge-strings-alternately
title: 'Learning GoLang: GoLang: Merge Strings Alternately'
category: programming
tags: [programming, sct, golang, tutorial, whalepower, coding, upmefund, zzan]
created: '2021-06-02T08:44:51Z'
updated: '2021-06-02T08:44:51Z'
url: /programming/@justyy/learning-golang-golang-merge-strings-alternately
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 0
votes: 130
payout: 36.735
---

<blockquote>
You are given two strings word1 and word2. Merge the strings by adding letters in alternating order, starting with word1. If a string is longer than the other, append the additional letters onto the end of the merged string.

Return the merged string. 

Example 1:
Input: word1 = "abc", word2 = "pqr"
Output: "apbqcr"
Explanation: The merged string will be merged as so:
<pre>
word1:  a   b   c
word2:    p   q   r
merged: a p b q c r
</pre>

Example 2:
Input: word1 = "ab", word2 = "pqrs"
Output: "apbqrs"
Explanation: Notice that as word2 is longer, "rs" is appended to the end.
<pre>
word1:  a   b 
word2:    p   q   r   s
merged: a p b q   r   s
</pre>

Example 3:
Input: word1 = "abcd", word2 = "pq"
Output: "apbqcd"
Explanation: Notice that as word1 is longer, "cd" is appended to the end.
<pre>
word1:  a   b   c   d
word2:    p   q 
merged: a p b q c   d
</pre>

Constraints:
1 &lt;= word1.length, word2.length &lt;= 100
word1 and word2 consist of lowercase English letters.
</blockquote>

<h3>GoLang Algorithm to Merge Strings Alternatively</h3>
Let's keep two pointers, and <a href="https://helloacm.com/algorithm-to-compute-the-concatenation-of-consecutive-binary-numbers/" title="Algorithm to Compute the Concatenation of Consecutive Binary Numbers">concatenate</a> characters one by one alternatively from two strings. 

<pre lang=c>
func mergeAlternately(word1 string, word2 string) string {
    var l1, l2 = len(word1), len(word2)
    var ans = ""
    for i, j := 0, 0; i &lt; l1 || j &lt; l2; i, j = i + 1, j + 1 {
        if i &lt; l1 {
            ans += string(word1[i])
        }
        if j &lt; l2 {
            ans += string(word2[j])
        }
    }
    return ans
}
</pre>

GoLang implementation: O(N+M) time where N and M are the lengths of two strings respectively. The space complexity is also O(N+M) as we are allocating a new string (result).

See also: <a href="https://helloacm.com/string-interleaving-algorithm/" title="String Interleaving Algorithm">String Interleaving Algorithm</a>

Reposted to [Blog](https://helloacm.com/golang-merge-strings-alternately/)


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
