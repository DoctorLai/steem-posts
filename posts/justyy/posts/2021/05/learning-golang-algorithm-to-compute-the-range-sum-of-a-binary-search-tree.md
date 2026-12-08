---
type: post
author: justyy
permlink: learning-golang-algorithm-to-compute-the-range-sum-of-a-binary-search-tree
title: 'Learning GoLang: Algorithm to Compute the Range Sum of a Binary Search Tree'
category: programming
tags: [programming, sct, golang, coding, algorithms, blog, whalepower, upmefund]
created: '2021-05-25T11:33:15Z'
updated: '2021-05-25T11:33:15Z'
url: /programming/@justyy/learning-golang-algorithm-to-compute-the-range-sum-of-a-binary-search-tree
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2021/04/range-sum-of-bst.jpg
children: 6
votes: 260
payout: 35.518
---

<blockquote>
Given the root node of a binary search tree, return the sum of values of all nodes with a value in the range [low, high].

<a href="https://helloacm.com/wp-content/uploads/2021/04/range-sum-of-bst.jpg"><img src="https://helloacm.com/wp-content/uploads/2021/04/range-sum-of-bst.jpg" alt="" width="494" height="959" class="alignnone size-full wp-image-118281" /></a>
</blockquote>

<h3>GoLang Implementation: Range Sum of a BST via Stack</h3>
In Go, we use an list to implement the stack. And we can push the left and/or right branches if it is still falling within the current range.

<pre lang=c>
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func rangeSumBST(root *TreeNode, low int, high int) int {
    if root == nil {
        return 0
    }
    var st = make([]*TreeNode, 0)
    var ans = 0
    st = append(st, root)
    for len(st) &gt; 0 {
        var sz = len(st)
        var cur = st[sz - 1] 
        st = st[:sz - 1]        
        if cur == nil {
            continue
        }
        if cur.Val &gt;= low && cur.Val &lt;= high {
            ans += cur.Val
        }        
        if cur.Val &gt; low {
            st = append(st, cur.Left)
        }
        if cur.Val &lt; high {
            st = append(st, cur.Right)
        }
    }
    return ans
}
</pre>

<h3>GoLang Implementation: Range Sum of a BST via Recursion</h3>
With Recursion, we can recursively sum up the nodes in the left and right tree respectively that are within the range [low, high]. The time complexity is also O(N). Space complexity is O(N) where N is the number of the nodes in the <a href="https://helloacm.com/breadth-first-search-algorithm-to-convert-level-order-binary-search-tree-to-linked-list/" title="Breadth First Search Algorithm to Convert Level Order Binary Search Tree to Linked List">Binary Search Tree</a> - each node is visited once.

<pre lang=c>
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func rangeSumBST(root *TreeNode, low int, high int) int {
    if root == nil {
        return 0
    }
    var ans = 0
    if low &lt;= root.Val && root.Val &lt;= high {
        ans += root.Val
    }
    if root.Val &gt;= low {
        ans += rangeSumBST(root.Left, low, high)
    } 
    if root.Val &lt;= high {
        ans += rangeSumBST(root.Right, low, high)
    }
    return ans
}
</pre>

See also other implementations of the Range Sum of BST in other programming languages:
- <a href="https://helloacm.com/teaching-kids-programming-algorithms-to-compute-the-range-sum-of-a-binary-search-tree/">Teaching Kids Programming - Algorithms to Compute the Range Sum of a Binary Search Tree</a>
- <a href="https://helloacm.com/how-to-sum-range-binary-search-tree/">How to Sum within A Range in a Binary Search Tree?</a>
- <a href="https://helloacm.com/golang-algorithm-to-compute-the-range-sum-of-a-binary-search-tree/">GoLang: Algorithm to Compute the Range Sum of a Binary Search Tree</a>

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
