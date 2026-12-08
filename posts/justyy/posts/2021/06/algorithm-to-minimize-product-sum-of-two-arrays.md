---
type: post
author: justyy
permlink: algorithm-to-minimize-product-sum-of-two-arrays
title: Algorithm to Minimize Product Sum of Two Arrays
category: programming
tags: [programming, coding, sct, whalepower, blog, algorithms, upmefund, zzan]
created: '2021-06-08T08:10:42Z'
updated: '2021-06-08T08:10:42Z'
url: /programming/@justyy/algorithm-to-minimize-product-sum-of-two-arrays
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 0
votes: 247
payout: 28.081
---

<blockquote>
The product sum of two equal-length arrays a and b is equal to the sum of a[i] * b[i] for all 0 &lt;= i &lt; a.length (0-indexed).

For example, if a = [1,2,3,4] and b = [5,2,3,1], the product sum would be 1*5 + 2*2 + 3*3 + 4*1 = 22.
Given two arrays nums1 and nums2 of length n, return the minimum product sum if you are allowed to rearrange the order of the elements in nums1. 

Example 1:
Input: nums1 = [5,3,4,2], nums2 = [4,2,2,5]
Output: 40
Explanation: We can rearrange nums1 to become [3,5,4,2]. The product sum of [3,5,4,2] and [4,2,2,5] is 3*4 + 5*2 + 4*2 + 2*5 = 40.

Example 2:
Input: nums1 = [2,1,4,5,7], nums2 = [3,2,4,8,6]
Output: 65
Explanation: We can rearrange nums1 to become [5,7,4,1,2]. The product sum of [5,7,4,1,2] and [3,2,4,8,6] is 5*3 + 7*2 + 4*4 + 1*8 + 2*6 = 65.
 
Constraints:
n == nums1.length == nums2.length
1 &lt;= n &lt;= 10^5
1 &lt;= nums1[i], nums2[i] &lt;= 100
</blockquote>

We want to minimize the sum of products, and as each number is non-negative, we want to pair the largest with the smallest. Thus, we can sort the arrays one in ascending and another in reversed order, then compute the <a href="https://helloacm.com/algorithms-to-compute-the-dot-product-of-two-sparse-vectors/" title="Algorithms to Compute the Dot Product of Two Sparse Vectors">dot product</a> - which is the sum of the product.

<h3>GoLang: Minimize Product Sum of Two Arrays</h3>
Sorting in GoLang in reversed is a bit verbose - we need to sort.Reverse as the following.

<pre lang=c>
func minProductSum(nums1 []int, nums2 []int) int {
    sort.Ints(nums1)
    sort.Sort(sort.Reverse(sort.IntSlice(nums2)))
    var ans = 0
    for i := 0; i &lt; len(nums1); i ++ {
        ans += nums1[i] * nums2[i]
    }
    return ans
}
</pre>

<h3>Python: Minimize Product Sum of Two Arrays</h3>
Python implementation of computing the min product sum. 

<pre lang=py>
class Solution:
    def minProductSum(self, nums1: List[int], nums2: List[int]) -&gt; int:
        nums1.sort()
        nums2.sort(reverse=True)
        ans = 0
        for i in range(len(nums1)):
            ans += nums1[i] * nums2[i]
        return ans
</pre>

Alternatively, we can use the python one liner:

<pre lang=py>
class Solution:
    def minProductSum(self, nums1: List[int], nums2: List[int]) -&gt; int:
        return sum([p*q for (p,q) in list(zip(sorted(nums1),sorted(nums2)[::-1]))])
</pre>

All implementations take O(NLogN) time (where N is the total size length for two arrays) and O(1) space.

Reposted from [Blog](https://helloacm.com/algorithm-to-minimize-product-sum-of-two-arrays/)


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
