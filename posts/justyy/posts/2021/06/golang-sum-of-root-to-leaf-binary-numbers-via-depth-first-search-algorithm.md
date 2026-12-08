---
type: post
author: justyy
permlink: golang-sum-of-root-to-leaf-binary-numbers-via-depth-first-search-algorithm
title: 'GoLang: Sum of Root To Leaf Binary Numbers via Depth First Search Algorithm'
category: programming
tags: [programming, golang, sct, blog, whalepower, coding, upmefund, palnet]
created: '2021-06-11T09:53:06Z'
updated: '2021-06-11T09:53:06Z'
url: /programming/@justyy/golang-sum-of-root-to-leaf-binary-numbers-via-depth-first-search-algorithm
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2019/04/binary-tree-binary-numbers.jpg
children: 3
votes: 147
payout: 27.519
---

<blockquote>
Given a binary tree, each node has value 0 or 1.  Each root-to-leaf path represents a binary number starting with the most significant bit.  For example, if the path is 0 - 1 - 1 - 0 - 1, then this could represent 01101 in binary, which is 13. For all leaves in the tree, consider the numbers represented by the path from the root to that leaf. Return the sum of these numbers.
 
[caption id="attachment_6888" align="alignnone" width="738"]<a href="https://helloacm.com/wp-content/uploads/2019/04/binary-tree-binary-numbers.jpg"><img src="https://helloacm.com/wp-content/uploads/2019/04/binary-tree-binary-numbers.jpg" alt="binary-tree-binary-numbers" width="738" height="486" class="size-full wp-image-6888" /></a> binary-tree-binary-numbers[/caption]

Example 1:
Input: [1,0,1,0,1,0,1]
Output: 22
Explanation: (100) + (101) + (110) + (111) = 4 + 5 + 6 + 7 = 22

Note:
The number of nodes in the tree is between 1 and 1000.
node.val is 0 or 1.
The answer will not exceed 2^31 - 1.
</blockquote>

<h3>GoLang Depth First Search Algorithm to Compute the Root to Leaves Binary Numbers</h3>
We need a helper <a href="https://helloacm.com/teaching-kids-programming-subtree-with-maximum-value-via-recursive-depth-first-search-algorithm/" title="Teaching Kids Programming – Subtree with Maximum Value via Recursive Depth First Search Algorithm">Depth First Search</a> function to compute the sum from current root to the leaves. Additionally, it needs to pass down a current sum up to now - which can be multiplied by two when passing down to the leaves.
```
/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func sumRootToLeaf(root *TreeNode) int {
    return dfs(root, 0)
}

func dfs(root *TreeNode, cur int) int {
    if root == nil {
        return 0
    }    
    if root.Left == nil && root.Right == nil {
        return cur &lt;&lt; 1 + root.Val
    }
    var a = dfs(root.Left, cur &lt;&lt; 1 + root.Val) 
    var b = dfs(root.Right, cur &lt;&lt; 1 + root.Val)
    return a + b
}
```

Other root to leaves sum:
<ul>
<li><a target="_blank" href="https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-sum-the-root-to-leaf-numbers-in-binary-tree/" rel="noopener">Teaching Kids Programming - Depth First Search Algorithm to Sum the Root to Leaf Numbers in Binary Tree</a></li>
<li><a target="_blank" href="https://helloacm.com/how-to-sum-the-root-to-leaf-in-binary-numbers-in-a-binary-tree-using-breadth-first-search/" rel="noopener">How to Sum the Root To Leaf in Binary Numbers in a Binary Tree using Breadth First Search?</a></li>
<li><a target="_blank" href="https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-sum-root-to-leaf-numbers-in-binary-tree/" rel="noopener">Teaching Kids Programming - Breadth First Search Algorithm to Sum Root to Leaf Numbers in Binary Tree</a></li>
<li><a href="https://helloacm.com/golang-sum-of-root-to-leaf-binary-numbers-via-depth-first-search-algorithm/" title="GoLang: Sum of Root To Leaf Binary Numbers via Depth First Search Algorithm">GoLang: Sum of Root To Leaf Binary Numbers via Depth First Search Algorithm</a></li>
</ul>

Reposted to [Blog](https://helloacm.com/golang-sum-of-root-to-leaf-binary-numbers-via-depth-first-search-algorithm/)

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
