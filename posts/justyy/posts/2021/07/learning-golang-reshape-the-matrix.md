---
type: post
author: justyy
permlink: learning-golang-reshape-the-matrix
title: 'Learning GoLang: Reshape the Matrix'
category: golang
tags: [golang, programming, sct, whalepower, blog, upfundme, math]
created: '2021-07-08T10:18:21Z'
updated: '2021-07-08T10:18:21Z'
url: /golang/@justyy/learning-golang-reshape-the-matrix
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2021/07/reshape-matrix.jpg
children: 0
votes: 134
payout: 33.407
---

<blockquote>
In MATLAB, there is a handy function called reshape which can reshape an m x n matrix into a new one with a different size r x c keeping its original data.

You are given an m x n matrix mat and two integers r and c representing the row number and column number of the wanted reshaped matrix.

The reshaped matrix should be filled with all the elements of the original matrix in the same row-traversing order as they were.

If the reshape operation with given parameters is possible and legal, output the new reshaped matrix; Otherwise, output the original matrix.

<a href="https://helloacm.com/wp-content/uploads/2021/07/reshape-matrix.jpg"><img src="https://helloacm.com/wp-content/uploads/2021/07/reshape-matrix.jpg" alt="" width="603" height="499" class="alignnone size-full wp-image-145477" /></a>

Hints:
Do you know how 2d matrix is stored in 1d memory? Try to map 2-dimensions into one.
M[i][j]=M[n*i+j] , where n is the number of cols. This is the one way of converting 2-d indices into one 1-d index. Now, how will you convert 1-d index into 2-d indices?
Try to use division and modulus to convert 1-d index into 2-d indices.
M[i] =&gt; M[i/n][n%i] Will it result in right mapping? Take some example and check this formula.
</blockquote>

<h3>GoLang Matrix Reshape Function</h3>
The following is a GoLang Implementation of <a href="https://helloacm.com/teaching-kids-programming-rotate-a-2d-matrix-image-90-degree-anti-clockwise/" title="Teaching Kids Programming – Rotate a 2D Matrix/Image 90 Degree Anti-Clockwise">Matrix</a> Reshape Function. First, we iterate over the original matrix and push all those elements into a list/queue/array. And then, we create the new matrix with the new dimensions and go through elements row by row and column by column, and fill them with the elements in the array/queue (first in first out order).

```
func matrixReshape(mat [][]int, r int, c int) [][]int {
    var rows, cols = len(mat), len(mat[0])
    if rows * cols != r * c {
        return mat
    }
    var q = make([]int, 0)
    for _, i := range(mat) {
        for _, j := range(i) {
            q = append(q, j)
        }
    }
    var idx = 0
    var ans = make([][]int, r)
    for i := 0; i < r; i ++ {
        ans[i] = make([]int, c)
        for j := 0; j < c; j ++ {
            ans[i][j] = q[idx]
            idx ++
        }
    }
    return ans
}
```

The time and space complexity is O(N) where N is the number of the elements in the matrix. If the number of elements do not match in the old/new matrix, we simply return the input matrix.

See also: <a href="https://helloacm.com/c-function-to-reshape-the-matrix/" title="C++ Function to Reshape the Matrix">C++ Function to Reshape the Matrix</a>

Reposted to [Blog](https://helloacm.com/golang-reshape-the-matrix/)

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
