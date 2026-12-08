---
type: post
author: justyy
permlink: learning-golang-programming-search-in-a-2d-sorted-matrix
title: 'Learning GoLang Programming: Search in a 2D Sorted Matrix'
category: programming
tags: [programming, sct, golang, tutorial, whalepower, coding, upmefund, zzan]
created: '2021-06-05T11:14:30Z'
updated: '2021-06-05T11:14:30Z'
url: /programming/@justyy/learning-golang-programming-search-in-a-2d-sorted-matrix
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2018/09/sorted-matrix.jpg
children: 1
votes: 212
payout: 32.915
---

<blockquote>
Write an efficient algorithm that searches for a value in an m x n matrix. This matrix has the following properties: Integers in each row are sorted from left to right.
The first integer of each row is greater than the last integer of the previous row. 

<a href="https://helloacm.com/wp-content/uploads/2018/09/sorted-matrix.jpg"><img src="https://helloacm.com/wp-content/uploads/2018/09/sorted-matrix.jpg" alt="" width="699" height="955" class="alignnone size-full wp-image-144429" /></a>
</blockquote>

<h3>Search a 2D sorted Matrix via GoLang</h3>
Since the rows and cols are already <a href="https://helloacm.com/merge-two-sorted-linked-list-using-golang/" title="Merge Two Sorted Linked List using GoLang">sorted</a>, we can start from the top-right or lower-left corner, and move accordingly by comparing the numbers. The time complexity is O(N+M) where N and M are the number of rows or columns in the matrix resepctively.

Start search from the top-right corner:

<pre lang=c>
func searchMatrix(matrix [][]int, target int) bool {
    var rows, cols = len(matrix), len(matrix[0])
    var r, c = 0, cols - 1
    for r &lt; rows && c &gt;= 0 {
        if matrix[r][c] == target {
            return true
        }
        if target &gt; matrix[r][c] {
            r ++
        } else {
            c --
        }
    }
    return false
}
</pre>

And start from the lower-left corner:

<pre lang=c>
func searchMatrix(matrix [][]int, target int) bool {
    var rows, cols = len(matrix), len(matrix[0])
    var r, c = rows - 1, 0
    for r &gt;= 0 && c &lt; cols {
        if matrix[r][c] == target {
            return true
        }
        if target &gt; matrix[r][c] {
            c ++
        } else {
            r --
        }
    }
    return false
}
</pre>

We can also binary search each rows in O(NLogM) time.

See other searching the element in the sorted 2D matrix:
<ul>
<li><a href="https://helloacm.com/how-to-search-in-2d-sorted-matrix/">How to Search in 2D Sorted Matrix?</a></li>
<li><a href="https://helloacm.com/teaching-kids-programming-search-in-a-2d-sorted-matrix/">https://helloacm.com/teaching-kids-programming-search-in-a-2d-sorted-matrix/</a></li>
<li><a href="https://helloacm.com/golang-search-a-2d-matrix/" title="GoLang:  Search a 2D Matrix">GoLang:  Search a 2D Matrix</a></li>
</ul>

Reposted from [Blog](https://helloacm.com/golang-search-a-2d-matrix/)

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
