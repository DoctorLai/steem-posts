---
type: post
author: justyy
permlink: learning-golang-binary-search-algorithm
title: 'Learning GoLang: Binary Search Algorithm'
category: programming
tags: [programming, golang, sct, whalepower, coding, blog, upmefund, tutorial]
created: '2021-06-07T08:48:51Z'
updated: '2021-06-07T08:48:51Z'
url: /programming/@justyy/learning-golang-binary-search-algorithm
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 0
votes: 105
payout: 28.396
---

<blockquote>
Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1. You must write an algorithm with O(log n) runtime complexity.

Example 1:
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
Explanation: 9 exists in nums and its index is 4

Example 2:
Input: nums = [-1,0,3,5,9,12], target = 2
Output: -1
Explanation: 2 does not exist in nums so return -1
</blockquote>

<h3>Binary Search Algorithm Implementation in GoLang</h3>
Using GoLang to search a number in an array of sorted numbers using <a href="https://helloacm.com/golang-insert-into-a-binary-search-tree-via-recursion/" title="GoLang: Insert into a Binary Search Tree via Recursion">Binary Search</a>. The time complexity is O(LogN).

<pre lang=c>
func search(nums []int, target int) int {
    var i, j = 0, len(nums) - 1
    for i &lt;= j {
        var mid = i + (j - i) / 2
        if nums[mid] == target {
            return mid
        }
        if target &gt; nums[mid] {
            i = mid + 1
        } else {
            j = mid - 1
        }
    }    
    return -1
}
</pre>

See other Binary Search algorithms:
<ul>
<li><a href="https://helloacm.com/the-binary-search-in-java/" title="The Binary Search in Java">The Binary Search in Java</a></li>
<li><a href="https://helloacm.com/golang-binary-search-algorithm/" title="GoLang: Binary Search Algorithm">GoLang: Binary Search Algorithm</a></li>
</ul>

Reposted from [Blog](https://helloacm.com/golang-binary-search-algorithm/)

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
