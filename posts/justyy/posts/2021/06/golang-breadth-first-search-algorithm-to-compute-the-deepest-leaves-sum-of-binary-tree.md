---
type: post
author: justyy
permlink: golang-breadth-first-search-algorithm-to-compute-the-deepest-leaves-sum-of-binary-tree
title: 'GoLang: Breadth First Search Algorithm to Compute the Deepest Leaves Sum of Binary Tree'
category: programming
tags: [programming, golang, sct, blog, whalepower, coding, upmefund, palnet]
created: '2021-06-10T09:29:18Z'
updated: '2021-06-10T09:29:18Z'
url: /programming/@justyy/golang-breadth-first-search-algorithm-to-compute-the-deepest-leaves-sum-of-binary-tree
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2021/02/sum-of-deepest-nodes-binary-tree.jpg
children: 0
votes: 225
payout: 28.434
---

<blockquote>
Given a binary tree root, find the sum of the deepest node values.

Constraints
n ≤ 100,000 where n is the number of nodes in root

<a href="https://helloacm.com/wp-content/uploads/2021/02/sum-of-deepest-nodes-binary-tree.jpg"><img src="https://helloacm.com/wp-content/uploads/2021/02/sum-of-deepest-nodes-binary-tree.jpg" alt="" width="259" height="803" class="alignnone size-full wp-image-116033" /></a>

Hint:
You need to get the sum of all the nodes at the last level of the tree. How do you traverse level by level?
</blockquote>

<h3>GoLang: Deepest Leaves Sum via Breadth First Search</h3>
There is no inbuilt <a href="https://helloacm.com/teaching-kids-programming-using-heap-priority-queue-to-generate-nth-ugly-number/" title="Teaching Kids Programming – Using Heap (Priority Queue) to Generate Nth Ugly Number">Queue</a> object in GoLang, but we can use array/list to achieve the same task. To enque, we just need to use append method. To deque, we can use the array slicing e.g. arr[1:]. To peek the front of the queue, we can just get the value of the first element e.g. arr[0].

To compute the sum of the deepest leaves, we can use the Breadth First Search Algorithm. Let's keep updating the sum of the current level when we expand the nodes during BFS.

<pre lang=py>
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func deepestLeavesSum(root *TreeNode) int {
    if root == nil {
        return 0
    }
    var Q = make([]*TreeNode, 0)
    Q = append(Q, root)
    var curSum int
    for len(Q) &gt; 0 {
        var sz = len(Q)
        curSum = 0
        for i := 0; i &lt; sz; i ++ {
            curSum += Q[i].Val
            if Q[i].Left != nil {
                Q = append(Q, Q[i].Left)
            }
            if Q[i].Right != nil {
                Q = append(Q, Q[i].Right)
            }
        }
        Q = Q[sz:]
    }
    return curSum
}
</pre>

The time complexity is O(N) and so is space complexity where N is the number of the nodes in the given binary tree as we need to visit each node exactly once.

See posts of computing the sum of the deepest leaves for a given binary tree:
<ul>
<li><a href="https://helloacm.com/compute-the-deepest-leaves-sum-of-a-binary-tree-using-bfs-or-dfs-algorithms/" title="Compute the Deepest Leaves Sum of a Binary Tree using BFS or DFS Algorithms">Compute the Deepest Leaves Sum of a Binary Tree using BFS or DFS Algorithms</a></li>
<li><a href="https://helloacm.com/breadth-first-search-algorithm-to-compute-the-sum-of-the-deepest-nodes/" title="Breadth First Search Algorithm to Compute the Sum of the Deepest Nodes">Breadth First Search Algorithm to Compute the Sum of a Binary Tree</a></li>
<li><a href="https://helloacm.com/golang-breadth-first-search-algorithm-to-compute-the-deepest-leaves-sum-of-binary-tree/" title="GoLang: Breadth First Search Algorithm to Compute the Deepest Leaves Sum of Binary Tree">GoLang: Breadth First Search Algorithm to Compute the Deepest Leaves Sum of Binary Tree</a></li>
</ul>

Reposted to [Blog](https://helloacm.com/golang-breadth-first-search-algorithm-to-compute-the-deepest-leaves-sum-of-binary-tree/)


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
