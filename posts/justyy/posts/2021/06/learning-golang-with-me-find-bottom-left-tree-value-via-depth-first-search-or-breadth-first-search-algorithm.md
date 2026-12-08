---
type: post
author: justyy
permlink: learning-golang-with-me-find-bottom-left-tree-value-via-depth-first-search-or-breadth-first-search-algorithm
title: 'Learning GoLang with me: Find Bottom Left Tree Value via Depth First Search or Breadth First Search Algorithm'
category: golang
tags: [golang, programming, sct, whalepower, tutorial, blog, upmefund, zzan]
created: '2021-06-14T05:49:00Z'
updated: '2021-06-14T05:49:00Z'
url: /golang/@justyy/learning-golang-with-me-find-bottom-left-tree-value-via-depth-first-search-or-breadth-first-search-algorithm
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2021/06/binary-tree-left-bottom-value.jpg
children: 3
votes: 199
payout: 21.849
---

<blockquote>
Given the root of a binary tree, return the leftmost value in the last row of the tree.

<a href="https://helloacm.com/wp-content/uploads/2021/06/binary-tree-left-bottom-value.jpg"><img src="https://helloacm.com/wp-content/uploads/2021/06/binary-tree-left-bottom-value.jpg" alt="" width="567" height="944" class="alignnone size-full wp-image-144693" /></a>
</blockquote>

<h3>GoLang: Breadth First Search to Find Bottom Left Binary Tree Value</h3>
In GoLang, we make a list and use it as a queue. In Breadth First Search Algorithm, we explore the nodes level by level, and before visiting each nodes on the next level, we save the first node which will the the bottom left tree value when BFS exists.

```
 /**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findBottomLeftValue(root *TreeNode) int {
    if root == nil {
        return 0
    }
    var ans int
    var q = make([]*TreeNode, 0)
    q = append(q, root)
    for len(q) &gt; 0 {
        var sz = len(q)
        ans = q[0].Val
        for i := 0; i &lt; sz; i ++ {
            if q[i].Left != nil {
                q = append(q, q[i].Left)
            }
            if q[i].Right != nil {
                q = append(q, q[i].Right)
            }
        }
        q = q[sz:]
    }
    return ans
}
```

The time and space complexity is both O(N) where N is the number of the nodes in the given binary tree. The usage of a queue to implement the BFS makes O(N) space complexity.

<h3>GoLang: Depth First Search to Find Bottom Left Binary Tree Value</h3>
We can also use the <a href="https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-convert-to-elephant-binary-tree/" title="Teaching Kids Programming – Depth First Search Algorithm to Convert to Elephant Binary Tree">Depth First Search</a> algorithm to traverse the binary tree. We also need to make a map that stores the first node of each level.

```
 /**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func findBottomLeftValue(root *TreeNode) int {
    var data = make(map[int]*TreeNode)
    dfs(root, 0, data)
    var ans int
    var lvl int = -1
    for key, val := range data {
        if key &gt; lvl {
            lvl = key
            ans = val.Val
        }
    }
    return ans
}

func dfs(root *TreeNode, lvl int, data map[int]*TreeNode) {
    if root == nil {
        return
    }
    if _, ok := data[lvl]; !ok {
        data[lvl] = root
    }
    dfs(root.Left, lvl + 1, data)
    dfs(root.Right, lvl + 1, data)
}
```

The Depth First Search algorithm is usually implemented in Recursion. The time and space complexity is O(N) as well. 

The DFS takes the node, the current level and the map to store the key-value (level and TreeNode).

Other implementations of finding bottom left node of a binary tree either in BFS or DFS Algorithms:
<ul>
<li><a href="https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-find-bottom-left-tree-value/" title="Teaching Kids Programming – Breadth First Search Algorithm to Find Bottom Left Tree Value">Teaching Kids Programming – Breadth First Search Algorithm to Find Bottom Left Tree Value</a></li>
<li><a href="https://helloacm.com/golang-find-bottom-left-tree-value-via-depth-first-search-or-breadth-first-search-algorithm/" title="GoLang: Find Bottom Left Tree Value via Depth First Search or Breadth First Search Algorithm">GoLang: Find Bottom Left Tree Value via Depth First Search or Breadth First Search Algorithm</a></li>
<li><a href="https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-find-bottom-left-tree-value/" title="Teaching Kids Programming – Depth First Search Algorithm to Find Bottom Left Tree Value">Teaching Kids Programming – Depth First Search Algorithm to Find Bottom Left Tree Value</a></li>
</ul>

Reposted to [Blog](https://helloacm.com/golang-find-bottom-left-tree-value-via-depth-first-search-or-breadth-first-search-algorithm/)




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
