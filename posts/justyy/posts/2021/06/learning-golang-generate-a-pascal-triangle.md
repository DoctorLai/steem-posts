---
type: post
author: justyy
permlink: learning-golang-generate-a-pascal-triangle
title: 'Learning GoLang: Generate a Pascal Triangle'
category: bash
tags: [bash, programming, sct, blog, tutorial, whalepower, upmefund, zzan]
created: '2021-06-22T09:51:18Z'
updated: '2021-06-22T09:51:18Z'
url: /bash/@justyy/learning-golang-generate-a-pascal-triangle
app: steemit/0.2
format: markdown
image: https://helloacm.com/images/pascal-triangle.gif
children: 5
votes: 78
payout: 18.896
---

<blockquote>
Given an integer numRows, return the first numRows of Pascal's triangle. In Pascal's triangle, each number is the sum of the two numbers directly above it as shown:

Example 1:
Input: numRows = 5
Output: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]

Example 2:
Input: numRows = 1
Output: [[1]]

<img src="https://helloacm.com/images/pascal-triangle.gif" />
</blockquote>

<h3>Generate a Pascal Triangle using GoLang</h3>
First declare a 2-dimension array with N rows, then fill each row, both ends are 1 and the internal value is equal to the sum of both numbers on its shoulder (<a href="https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithms-to-obtain-max-non-neighbour-values/" title="Teaching Kids Programming – Dynamic Programming Algorithms to Obtain Max Non-Neighbour Values">Dynamic Programming</a> Algorithm).

```
func generate(numRows int) [][]int {
    var res = make([][]int, numRows)
    for i := 0; i &lt; numRows; i ++ {
        res[i] = make([]int, i + 1)
        res[i][0], res[i][i] = 1, 1
        for j := 1; j &lt; i; j ++ {
            res[i][j] = res[i - 1][j] + res[i - 1][j - 1]
        }
    }
    return res
}
```

Another GoLang Implementation that appends row by row (beware that we need to deepcopy each row):

```
func generate(numRows int) [][]int {
    var res [][]int
    var cur []int    
    cur = append(cur, 1)
    for i := 0; i < numRows; i ++ {
        res = append(res, append([]int(nil), cur...))
        for j := i; j &gt; 0; j -- {
            cur[j] += cur[j - 1]
        }
        cur = append(cur, 1)
    }
    return res
}
```

Pascal Triangle Implementations:
<ul>
<li><a href="https://helloacm.com/teaching-kids-programming-pascal-triangle-algorithms-and-applications/" title="Teaching Kids Programming – Pascal Triangle Algorithms and Applications">Teaching Kids Programming – Pascal Triangle Algorithms and Applications</a></li>
<li><a href="https://helloacm.com/coding-exercise-pascal-triangle-ii-c-and-python-solution/" title="Coding Exercise – Pascal Triangle II – C++ and Python Solution">Coding Exercise – Pascal Triangle II – C++ and Python Solution</a></li>
<li><a href="https://helloacm.com/how-to-print-pascal-triangle-in-c-with-source-code/" title="How to Print Pascal Triangle in C++ (with Source Code)">How to Print Pascal Triangle in C++ (with Source Code)</a></li>
<li><a href="https://helloacm.com/compute-the-nth-row-of-a-pascals-triangle-using-dynamic-programming-algorithm/" title="Compute the Nth Row of a Pascal's Triangle using Dynamic Programming Algorithm">Compute the Nth Row of a Pascal's Triangle using Dynamic Programming Algorithm</a></li>
<li><a href="https://helloacm.com/golang-generate-a-pascal-triangle/" title="GoLang: Generate a Pascal Triangle">GoLang: Generate a Pascal Triangle</a></li>
</ul>


Reposted to [Blog](https://helloacm.com/golang-generate-a-pascal-triangle/)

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
