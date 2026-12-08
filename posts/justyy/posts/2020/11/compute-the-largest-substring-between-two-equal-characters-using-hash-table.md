---
type: post
author: justyy
permlink: compute-the-largest-substring-between-two-equal-characters-using-hash-table
title: Compute the Largest Substring Between Two Equal Characters using Hash Table
category: programming
tags: [programming, whalepower, wherein, wherein-daka, codeonsteem, coding, blog, algorithms]
created: '2020-11-04T15:12:33Z'
updated: '2020-11-04T15:12:33Z'
url: /programming/@justyy/compute-the-largest-substring-between-two-equal-characters-using-hash-table
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 7
votes: 150
payout: 11.813
---

<blockquote>
Given a string s, return the length of the longest substring between two equal characters, excluding the two characters. If there is no such substring return -1.

A substring is a contiguous sequence of characters within a string. 

Example 1:
Input: s = "aa"
Output: 0
Explanation: The optimal substring here is an empty substring between the two 'a's.

Example 2:
Input: s = "abca"
Output: 2
Explanation: The optimal substring here is "bc".

Example 3:
Input: s = "cbzxy"
Output: -1
Explanation: There are no characters that appear twice in s.

Example 4:
Input: s = "cabbac"
Output: 4
Explanation: The optimal substring here is "abba". Other non-optimal substrings include "bb" and "".

Constraints:
1 &lt;= s.length &lt;= 300
s contains only lowercase English letters.

Hints:
Try saving the first and last position of each character
Try finding every pair of indexes with equal characters
</blockquote>

<h3>Using Hash Table to Compute the Largest SubString between Two Same Characters in a String</h3>
We can use a <a href="https://helloacm.com/how-to-iterate-over-the-items-in-javas-map-hashmap-hashtable-and-treemap/" title="How to Iterate over the Items in Java’s Map (HashMap, HashTable and TreeMap)?">hash table</a> to store the first seen position of a character. Then, if we see the same character we know the substring length. And sure we can compute the maximum substring.

<pre lang=c>
class Solution {
public:
    int maxLengthBetweenEqualCharacters(string s) {
        unordered_map&lt;char, int&gt; data;
        int ans = -1;
        for (auto i = 0; i &lt; s.size(); ++ i) {
            if (data.count(s[i])) {
                ans = max(ans, i - data[s[i]] - 1);
            } else {
                data[s[i]] = i;
            }
        }
        return ans;
    }
};
</pre>

The time complexity is O(N) and the space complexity is also O(N) as we are using a <a href="https://helloacm.com/using-hash-set-to-determine-if-a-string-is-the-permutation-of-another-string/" title="Using Hash Set to Determine if a String is the Permutation of Another String">hash set</a>.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Algorithms, Blockchain, and Cloud](https://helloacm.com/compute-the-largest-substring-between-two-equal-characters-using-hash-table/)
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
