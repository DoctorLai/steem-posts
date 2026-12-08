---
type: post
author: justyy
permlink: learning-golang-check-same-binary-trees-via-dfs-or-bfs-algorithms
title: 'Learning GoLang: Check Same Binary Trees via DFS or BFS Algorithms'
category: programming
tags: [programming, sct, blog, whalepower, golang, algorithms, upmefund, zzan]
created: '2021-06-25T00:17:03Z'
updated: '2021-06-25T00:17:03Z'
url: /programming/@justyy/learning-golang-check-same-binary-trees-via-dfs-or-bfs-algorithms
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 4
votes: 115
payout: 30.365
---

<blockquote>
Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.
</blockquote>

<h3>GoLang: Same Tree Algorithm via Recursive Depth First Search Algorithm</h3>
Checking two binary trees for equality - we need to check two things: root values and their structures. The root values checking is easy - and we can do the <a href="https://helloacm.com/how-to-trim-a-binary-search-tree-using-dfs-recursion/" title="How to Trim a Binary Search Tree using Depth First Search Algorithm (Recursion)?">recursion</a> to check their structures - left and right trees.

The following is the Recursive Depth First Search Algorithm to check two binary trees for equality.

```
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isSameTree(p *TreeNode, q *TreeNode) bool {
    if p == nil && q == nil {
        return true
    }
    if p == nil || q == nil {
        return false
    }
    if p.Val != q.Val {
        return false
    }
    return isSameTree(p.Left, q.Left) && isSameTree(p.Right, q.Right)
}
```

The time and space complexity is O(N) where N is the less number of the nodes in two binary trees i.e. O(Min(P, Q)). Using a Recursion implies the usage of Stack.

<h3>GoLang: Same Tree Algorithm via Breadth First Search Algorithm</h3>
We can also perform a Breadth First Search Algorithm via a queue - level-by-level order traversal.

```
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func isSameTree(p *TreeNode, q *TreeNode) bool {
    var Q = make([][]*TreeNode, 0)
    Q = append(Q, []*TreeNode{p, q})
    for len(Q) &gt; 0 {
        a, b := Q[0][0], Q[0][1]
        Q = Q[1:]
        if a == nil && b == nil {
            continue
        }
        if a == nil || b == nil {
            return false
        }
        if a.Val != b.Val {
            return false
        }
        Q = append(Q, []*TreeNode{a.Left, b.Left})
        Q = append(Q, []*TreeNode{a.Right, b.Right})
    }
    return true
}
```

We store a pair of nodes in the queue - and check them for equality. If they are equal - we continue push their corresponding children into the queue. If non-equality are found, we return false, otherwise, when the BFS exits, we return the true.

Same Binary Tree Check Algorithm:
<ul>
<li><a href="https://helloacm.com/coding-exercise-check-same-tree-c-online-judge/" title="How to Check If Two Binary Trees are the Same?">How to Check If Two Binary Trees are the Same?</a></li>
<li><a href="https://helloacm.com/teaching-kids-programming-recursive-depth-first-search-algorithm-to-check-if-two-binary-trees-are-same/" title="Teaching Kids Programming – Recursive Depth First Search Algorithm to Check If Two Binary Trees are Same">Teaching Kids Programming – Recursive Depth First Search Algorithm to Check If Two Binary Trees are Same</a></li>
<li><a href="https://helloacm.com/golang-check-same-binary-trees-via-dfs-or-bfs-algorithms/" title="GoLang: Check Same Binary Trees via DFS or BFS Algorithms">GoLang: Check Same Binary Trees via DFS or BFS Algorithms</a></li>
<li><a href="https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-check-if-two-binary-trees-are-same/" title="Teaching Kids Programming – Breadth First Search Algorithm to Check If Two Binary Trees are Same">Teaching Kids Programming – Breadth First Search Algorithm to Check If Two Binary Trees are Same</a></li>
</ul>


Reposted to [Blog](https://helloacm.com/golang-check-same-binary-trees-via-dfs-or-bfs-algorithms/)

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
[Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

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
