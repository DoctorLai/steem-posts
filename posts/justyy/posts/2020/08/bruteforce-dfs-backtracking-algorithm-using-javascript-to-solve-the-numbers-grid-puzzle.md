---
type: post
author: justyy
permlink: bruteforce-dfs-backtracking-algorithm-using-javascript-to-solve-the-numbers-grid-puzzle
title: Bruteforce/DFS/Backtracking Algorithm using Javascript to Solve the Numbers Grid Puzzle
category: programming
tags: [programming, whalepower, wherein, wherein-daka, codeonsteem, algorithms, palnet, zzan]
created: '2020-08-19T19:29:30Z'
updated: '2020-08-19T19:31:24Z'
url: /programming/@justyy/bruteforce-dfs-backtracking-algorithm-using-javascript-to-solve-the-numbers-grid-puzzle
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/08/digit-grid.jpg
children: 0
votes: 196
payout: 21.512
---

Use digit 1 to 8 only once and fill the below grid:

https://helloacm.com/wp-content/uploads/2020/08/digit-grid.jpg

The arithmetic should proceed exactly from left to right and top to the bottom.

<h3>Bruteforce Algorithm to Solve the Numbers Grid Puzzle</h3>
The <a href="https://helloacm.com/bruteforce-algorithm-to-find-the-next-closet-time-reusing-the-current-digits/" title="Bruteforce Algorithm to Find the Next Closet Time Reusing the Current Digits">bruteforce</a> algorithm should be a very trivial solution. There are 8 numbers to put in the 8 cell. Thus, the total solutions to check is 8! We can use 8 ugly nested loops and skip duplicates. The code nesting isn't looking good, and is not flexible when the puzzle is later extended e.g. to a much bigger dimension 10x10 etc.

```
for (let a = 1; a <= 8; ++ a) {
    let b = 13 - a;
    if (b >= 9) continue;
    if (b == a) continue;
    for (let c = 1; c <= 8; ++ c) {
        if ((c == a) || (c == b)) continue;
        for (let d = 1; d <= 8; ++ d) {
            if ((d == a) || (d == b) || (d == c)) continue;
            for (let e = 1; e <= 8; ++ e) {
                if ((e == a) || (e == b) || (e == c) || (e == d)) continue;
                if ((c - d) * e == 4) {
                    for (let f = 1; f <= 8; ++ f) {
                        if ((f == a) || (f == b) || (f == c) || (f == d) || (f == e)) continue;
                        for (let g = 1; g <= 8; ++ g) {
                            if ((g == a) || (g == b) || (g == c) || (g == d) || (g == e) || (g == f)) continue;
                            for (let h = 1; h <= 8; ++ h) {
                                if ((h == a) || (h == b) || (h == c) || (h == d) || (h == e) || (h == f) || (h == g)) continue;
                                if ((a + c == 4 * f) && ((b - d) * g == 4) && (9 - e - h == 4)) {
                                    console.log(a, "+", b, "-", 9, "=4");
                                    console.log(c, "-", d, "*", e, "=4");
                                    console.log(f, "+", g, "-", h, "=4");
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
```

The only solution found by the above Javascript bruteforce code is:

```
5 + 8 - 9 =4
+   -   -
7 - 6 * 4 =4
/   *   -
3 + 2 - 1 =4
=   =   =
4   4   4
```

Another bruteforce algorithm would be to obtain the 8! permutation and then check the validity of each solution.

<h3>DFS with BackTracking Algorithm to Solve the Number Puzzle</h3>
A better approach would be to use <a href="https://helloacm.com/depth-first-search-algoritm-to-compute-the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/" title="Depth First Search Algoritm to Compute The k-th Lexicographical String of All Happy Strings of Length n">Depth First Search</a> Algorithm to backtracking the search tree - this allows us to abandon the search branches which can't be solutions:

```
(function dfs(sol) {
    if (sol.length == 9) {
        console.log(sol);
        return true;
    }
    if (sol.length == 2) {
        if (sol[0] + sol[1] - 9 != 4) return false;
        sol.push(9); // 9 is given
        //return dfs(sol);
    }
    for (let i = 1; i <= 8; ++ i) {
        if (!sol.includes(i)) { // can only use once
            if (sol.length == 5) {
                // second row
                if ((sol[3] - sol[4]) * i != 4) continue;
            }
            if (sol.length == 6) {
                // first column
                if ((sol[0] + sol[3]) / i != 4) continue;
            }
            if (sol.length == 7) {
                // second column
                if ((sol[1] - sol[4]) * i != 4) continue;
            }
            if (sol.length == 8) {
                // third row
                if (sol[6] + sol[7] - i != 4) continue;
                // third column
                if (sol[2] - sol[5] - i != 4) continue;
            }
            sol.push(i);       
            if (dfs(sol)) {
                return true;
            }
            sol.pop();
        }
    }
    return false;
})([]);
```

Running the above Javascript DFS code prints the 8 numbers that is the correct solution:

```
[
  5, 8, 9, 7, 6,
  4, 3, 2, 1
]
```

The solution is superior to the above bruteforce approach. This can also be solved via <a href="https://helloacm.com/breadth-first-search-algorithm-to-solve-puzzle-rotting-oranges-in-a-grid/" title="Breadth-First Search Algorithm to Solve Puzzle (Rotting Oranges) in a Grid">Breadth First Search</a> Algorithm.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Blog](https://helloacm.com/bruteforce-dfs-backtracking-algorithm-using-javascript-to-solve-the-numbers-grid-puzzle/)
<hr/>

Every little helps! I hope this helps!

**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
