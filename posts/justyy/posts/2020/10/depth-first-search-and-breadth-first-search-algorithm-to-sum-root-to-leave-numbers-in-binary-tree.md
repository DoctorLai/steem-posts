---
type: post
author: justyy
permlink: depth-first-search-and-breadth-first-search-algorithm-to-sum-root-to-leave-numbers-in-binary-tree
title: Depth First Search and Breadth First Search Algorithm to Sum Root to Leave Numbers in Binary Tree
category: programming
tags: [programming, wherein, wherein-daka, whalepower, codeonsteem, algorithms, blog, coding]
created: '2020-10-28T18:43:21Z'
updated: '2020-10-28T18:43:21Z'
url: /programming/@justyy/depth-first-search-and-breadth-first-search-algorithm-to-sum-root-to-leave-numbers-in-binary-tree
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 9
votes: 162
payout: 12.9
---

<blockquote>
Given a binary tree containing digits from 0-9 only, each root-to-leaf path could represent a number. An example is the root-to-leaf path 1-&gt;2-&gt;3 which represents the number 123.

Find the total sum of all root-to-leaf numbers.

For example,

<pre>
    1
   / \
  2   3
</pre>

The root-to-leaf path 1-&gt;2 represents the number 12.
The root-to-leaf path 1-&gt;3 represents the number 13.

Return the sum = 12 + 13 = 25.
</blockquote>

This is also a <a href="https://helloacm.com/coding-exercise-check-same-tree-c-online-judge/">tree-related puzzle</a>, so similarly to <a href="https://helloacm.com/how-to-check-symmetric-tree-in-c-iterative-and-recursion/">this</a>, we use a <a href="https://helloacm.com/understanding-tail-recursion-visual-studio-c-assembly-view/">recursion</a> and a <a href="https://helloacm.com/newton-iterative-sqrt-method/">iterative approach</a>.

<h3>Recursion</h3>
The key thing to solve here is how to get the value from the root to one leaf. We need a helper function which takes a Node and a previous sum. So when recursively calling the function in the next level, we multiple the previous sum by ten and add the node value.

<pre lang='c'>
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */
class Solution {
public:
    int getValue(TreeNode* node, int x) {
        if (node == NULL) {
            return 0;
        }
        int prev = x * 10 + node-&gt;val;
        if ((node-&gt;left == NULL) && (node-&gt;right == NULL)) {
            return prev;
        }
        return getValue(node-&gt;left, prev) + getValue(node-&gt;right, prev);
    }
    int sumNumbers(TreeNode* root) {
        return getValue(root, 0);
    }
};
</pre>

The terminal conditions: if the node is NULL, the value is zero; if the node is a leaf node, we return the previous sum. Otherwise, simply add the sums of both sub trees, left and right. Recursion implements the DFS (<a href="https://helloacm.com/depth-first-search-algorithm-preorder-traversal-to-compute-the-kth-smallest-in-a-binary-search-tree/" title="Depth First Search Algorithm (Preorder Traversal) to Compute the Kth Smallest in a Binary Search Tree">Depth First Search</a>).

Here is another DFS implementation that utilities the function (<a href="https://helloacm.com/how-to-define-lambda-functions-in-c11/" title="How to Define Lambda Functions in C++11?">lambda</a>) from functional header. 

<pre lang=c>
/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */
class Solution {
public:
    int sumNumbers(TreeNode* root) {
        int res = 0;
        function&lt;void(TreeNode*, int)&gt; dfs = [&](TreeNode* root, int cur) {
            if (!root) {
                return;
            }
            if (root-&gt;left == root-&gt;right) {
                res += cur * 10 + root-&gt;val;
                return;
            }
            dfs(root-&gt;left, cur * 10 + root-&gt;val);
            dfs(root-&gt;right, cur * 10 + root-&gt;val);
        };
        dfs(root, 0);
        return res;
    }
};
</pre>

We also can use simple comparion root-&gt;left == root-&gt;right to check for NULL - this is not absolutely true but it is ok to pass all test cases.

<h3>Iterative</h3>
This puzzle can be solved using BFS (<a href="https://helloacm.com/common-algorithms-and-their-complexity/">Breadth First Search</a>). For example, we first explore the tree at level 1 and then explore the nodes at level 2 .. until we get to the point of leaves. When we are visiting a node, we add the node value to the previous sum and add the node-value pair to the queue. At the leaves, we need to add all the values.

<pre lang='c'>
class Solution {
public:
    int sumNumbers(TreeNode* root) {
        if (root == NULL) {
            return 0;
        }
        queue&lt;pair&lt;TreeNode*, int&gt;&gt; q;
        q.push(make_pair(root, root-&gt;val));
        int r = 0;
        while (!q.empty()) {
            pair&lt;TreeNode*, int&gt; p = q.front();
            q.pop();
            TreeNode* cur = p.first;
            if ((cur-&gt;left == NULL) && (cur-&gt;right == NULL)) {
                r += p.second;
                continue;
            }
            if (cur-&gt;left != NULL) {
                q.push(make_pair(cur-&gt;left, p.second * 10 + cur-&gt;left-&gt;val));
            }
            if (cur-&gt;right != NULL) {
                q.push(make_pair(cur-&gt;right, p.second * 10 + cur-&gt;right-&gt;val));
            }
        }
        return r;
    }
};
</pre>

Similar <a href="https://helloacm.com/knight-tour-in-python/">BFS code</a> can be used to solve similar tree problems such <a href="https://helloacm.com/how-to-check-symmetric-tree-in-c-iterative-and-recursion/">as this</a>.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Algorithms, Blockchain and Cloud](https://helloacm.com/how-to-sum-root-to-leaf-numbers-c-coding-exercise/)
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
