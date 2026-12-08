---
type: post
author: justyy
permlink: how-to-rotate-a-matrix-clockwise-and-anti-clockwise-in-place
title: How to Rotate a Matrix (Clockwise and Anti-clockwise) in place?
category: codeonsteem
tags: [codeonsteem, wherein, wherein-daka, whalepower, programming, coding, blog, algorithms]
created: '2020-09-24T19:09:06Z'
updated: '2020-09-24T19:09:06Z'
url: /codeonsteem/@justyy/how-to-rotate-a-matrix-clockwise-and-anti-clockwise-in-place
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 0
votes: 62
payout: 14.148
---

Given a matrix with dimension NxN, <a href="https://helloacm.com/the-binary-search-algorithm-for-rotated-sorted-array/" title="The Binary Search Algorithm for Rotated Sorted Array">rotate the matrix</a> in place the 90 degrees clockwise and anti-clockwise.

For example, original Matrix 3x3:

```
vector<vector<int>> matrix({
  {1, 2, 3},
  {4, 5, 6},
  {7, 8, 9}
});
```

Rotating it 90 degree clockwise would make it:

```
vector<vector<int>> matrix({
  {7, 4, 1},
  {8, 5, 2},
  {9, 6, 3}
});
```

To solve this problem, the tricks is to use two-step process: First Transpose the matrix (which mirrors by diagonal) Then swap rows or columns by the middle row or middle column.

<h3>Transpose a Matrix in-place</h3>
Transposing a matrix, we want to swap the matrix[i][j] by matrix[j][i] once. So we can iterate the bottom half or the top half of the matrix.

```
void transposeMatrix(vector<vector<int>> &matrix) {
   int N = matrix.size();
   if (N == 0) return;
   assert(matrix[0].size() == N); // make sure it is NxN
   for (int r = 0; r < N; ++ r) {
      for (int c = 0; c < r; ++ c) { // bottom half
         swap(matrix[r][c], matrix[c][r]);
      }
   }
}
```

We don't need to do anything to the elements in the matrix <a href="https://helloacm.com/compute-the-number-spiral-diagonals/" title="Compute the Number Spiral Diagonals">diagonal</a> since it won't make a difference.

<h3>Rotate a Matrix in Place 90 degree clockwise</h3>
With the transposed matrix we have the following:

```
vector<vector<int>> matrix({
  {1, 4, 7},
  {2, 5, 8},
  {3, 6, 9}
});
```

Now, we can observe that we simply need to swap the colums by the centeral column:

```
void rotateClockwise(vector<vector<int>> &matrix) {
   int N = matrix.size();
   if (N == 0) return;
   assert(matrix[0].size() == N); // make sure it is NxN
 
   transposeMatrix(matrix);
   for (int r = 0; r < N; ++ r) {
      for (int c = 0; c < N / 2; ++ c) {
         swap(matrix[r][c], matrix[r][N - c - 1]);
      }
   }
}
```

<h3>Rotate a Matrix in Place 90 degree Anti-clockwise</h3>
Similarly, we can swap the rows in order to make:

```
vector<vector<int>> matrix({
  {3, 6, 9},
  {2, 5, 8},
  {1, 4, 7}
});
```

```
void rotateAntiClockwise(vector<vector<int>> &matrix) {
   int N = matrix.size();
   if (N == 0) return;
   assert(matrix[0].size() == N); // make sure it is NxN
 
   transposeMatrix(matrix);
   for (int r = 0; r < N / 2; ++ r) {
      for (int c = 0; c < M; ++ c) {
         swap(matrix[r][c], matrix[N - r - 1][c]);
      }
   }
}
```

<h3>Test Cases for Rotating Matrix</h3>
<ul>
<li>Empty {{}}</li>
<li>Single Element</li>
<li>Identity Matrics</li>
<li><a href="https://helloacm.com/algorithms-to-compute-the-dot-product-of-two-sparse-vectors/" title="Algorithms to Compute the Dot Product of Two Sparse Vectors">Sparse Matrics</a></li>
<li>Elements in one half (bottom or top)</li>
</ul>

The time complexity for all above implementations are O(N^2) and the space requirement is O(1) constant since we are doing it in-place without allocating new space.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Computing Technology](https://helloacm.com/how-to-rotate-a-matrix-clockwise-and-anti-clockwise-in-place/)

---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
