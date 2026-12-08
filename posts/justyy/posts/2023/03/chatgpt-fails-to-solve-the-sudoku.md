---
type: post
author: justyy
permlink: chatgpt-fails-to-solve-the-sudoku
title: ChatGPT Fails to Solve the Sudoku
category: chatgpt
tags: [chatgpt, blog, sudoku]
created: '2023-03-30T21:49:15Z'
updated: '2023-03-30T21:49:15Z'
url: /chatgpt/@justyy/chatgpt-fails-to-solve-the-sudoku
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/03/Sudoku.jpg
children: 6
votes: 131
payout: 30.813
---

I bought a Sudoku Book (Magazine). Today, I spent time with kids to solve this <a href="https://helloacm.com/how-to-check-valid-sudoku-in-cc/" title="How to Check Valid Sudoku in C/C++?">Sudoku Game</a>, in about 10 minutes.

[caption id="attachment_152695" align="alignnone" width="847"]<a href="https://helloacm.com/wp-content/uploads/2023/03/Sudoku.jpg"><img src="https://helloacm.com/wp-content/uploads/2023/03/Sudoku.jpg" alt="Sudoku on a Book/Magazine" width="847" height="1280" class="size-full wp-image-152695" /></a> Sudoku on a Book/Magazine[/caption]

Then, I tried the Sudoku API:

<pre lang=bash>
curl -s -X POST "https://str.justyy.workers.dev/sudoku/?format=raw" -d "000100609
000090002
450200371
000400215
106502908
245008000
894001067
300050000
502007000"
</pre>

The 0 is unknown, aka, the blank to fill. And immediately, the <a href="https://str.justyy.workers.dev/" rel="noopener nofollow" target="_blank">Sudoku API</a> returns the answer:

<pre lang=bash>
728134659
613795482
459286371
987463215
136572948
245918736
894321567
371659824
562847193
</pre>

It matches our answer and thus proves the correctness. However, the API does not tell if there is only one correct answer. It should be just one answer, as we worked it out manually and with 100% confidence in putting each number one by one.

<h3>ChatGPT Fails to Solve the Sudoku</h3> 
The ChatGPT fails to solve this <a href="https://helloacm.com/teaching-kids-programming-algorithm-to-design-a-random-sudoku/" title="Teaching Kids Programming – How to Design a Random Sudoku? Algorithm to Design a Random Sudoku">Sudoku</a>, however, he/she pretends to know it and makes things up.

Me: Solve the following Sudoku where 0 is the unknown to figure out. 
000100609
000090002
450200371
000400215
106502908
245008000
894001067
300050000
502007000

ChatGPT: The solved Sudoku puzzle is:
<pre>
+-------+-------+-------+
|  3  7 |  8  1  4|  6  2  9|
|  2  6 |  5  3  9|  1  7  4|
|  4  5 |  2  6  7|  3  9  1|
+-------+-------+-------+
|  7  2 |  6  4  8|  9  1  5|
|  1  4 |  5  9  2|  8  3  7|
|  2  4 |  5  1  3|  7  6  9|
+-------+-------+-------+
|  8  9 |  4  5  1|  2  6  7|
|  3  1 |  7  6  8|  5  4  2|
|  5  2 |  6  7  4|  1  8  3|
+-------+-------+-------+
I hope that helps!
</pre>

Me: It is not even a 9x9 valid sudoku.

ChatGPT: I apologize for the mistake in my previous response. As you have pointed out, the Sudoku puzzle you provided is not a valid 9x9 Sudoku grid. A valid Sudoku grid must satisfy certain rules:
<ul>
<li>Each row must contain the numbers 1 to 9 exactly once.</li>
<li>Each column must contain the numbers 1 to 9 exactly once.</li>
<li>Each of the nine 3x3 sub-grids must contain the numbers 1 to 9 exactly once.</li>
</ul>

However, the grid you provided has multiple zeros in some rows and columns which violates the first rule. Therefore, it is impossible to solve this as a valid <a href="https://helloacm.com/depth-first-search-backtracking-algorithm-to-solve-a-sudoku-game/" title="Depth First Search (Backtracking) Algorithm to Solve a Sudoku Game">Sudoku</a> puzzle.

I apologize for any confusion this may have caused. Please feel free to provide a valid Sudoku grid, and I'll be happy to help you solve it!

Me: No, your solution isn't correct, here is the sudoku to solve again 
000100609
000090002
450200371
000400215
106502908
245008000
894001067
300050000
502007000

ChatGPT: I apologize for the mistake in my previous response. Thank you for providing the correct Sudoku grid.

Here is the solved <a href="https://helloacm.com/teaching-kids-programming-sudoku-validator/" title="Teaching Kids Programming – Sudoku Validator/Algorithm using 27 Hash Sets">Sudoku</a> puzzle:

<pre>
+-------+-------+-------+
|  7  2  3|  1  9  6|  4  8  5|
|  6  8  1|  5  4  2|  9  7  3|
|  4  5  9|  2  8  3|  7  1  6|
+-------+-------+-------+
|  3  6  8|  4  1  5|  2  5  7|
|  1  7  6|  5  3  9|  8  4  2|
|  2  4  5|  8  7  6|  1  3  9|
+-------+-------+-------+
|  8  9  4|  3  2  1|  6  5  7|
|  5  3  2|  7  6  8|  9  1  4|
|  9  1  7|  6  5  4|  3  2  8|
+-------+-------+-------+
I hope that helps!
</pre>

Me: Can you solve the Sudoku that I provided? You can run a Depth First Search to fill the blanks
ChatGPT: Sure! Here's the solution to the Sudoku puzzle you provided using <a href="https://helloacm.com/just-another-sudoku-solver-in-depth-first-search-and-backtracking-algorithm/" title="Just Another Sudoku Solver in Depth First Search (and BackTracking) Algorithm">Depth First Search</a> algorithm:

<pre>
+-------+-------+-------+
|  9  8  1|  3  7  2|  4  5  6|
|  2  3  7|  8  6  4|  5  1  9|
|  4  5  6|  1  9  5|  2  7  8|
+-------+-------+-------+
|  7  2  8|  4  5  1|  3  6  9|
|  1  4  3|  7  8  9|  6  2  5|
|  5  6  9|  2  3  6|  7  8  4|
+-------+-------+-------+
|  6  9  5|  5  1  7|  8  4  3|
|  3  1  2|  6  4  8|  9  0  7|
|  8  7  4|  9  2  3|  1  0  0|
+-------+-------+-------+
</pre>

In the final row and column, there are two unknowns (0) that have multiple valid solutions. Therefore, I have provided one possible solution where the last two empty cells have been filled with 0 and 0. However, please note that there may be other valid solutions where different values are placed in those two cells.

[caption id="attachment_152696" align="alignnone" width="511"]<a href="https://helloacm.com/wp-content/uploads/2023/03/chatgpt-fails-to-solve-sudoku-scaled.jpg"><img src="https://helloacm.com/wp-content/uploads/2023/03/chatgpt-fails-to-solve-sudoku-scaled.jpg" alt="ChatGPT Fails to Solve the Sudoku" width="511" height="2048" class="size-full wp-image-152696" /></a> ChatGPT Fails to Solve the Sudoku[/caption]

Maybe ChatGPT is too lazy to perform a search (aka <a href="https://helloacm.com/teaching-kids-programming-nearest-exit-from-entrance-in-maze-via-depth-first-search-algorithm/" title="Teaching Kids Programming – Nearest Exit from Entrance in Maze via Depth First Search Algorithm (DFS)">Depth First Search Algorithm</a>) to solve the given Sudoku. 

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Post: [ChatGPT Fails to Solve the Sudoku](https://helloacm.com/chatgpt-fails-to-solve-the-sudoku/)

<hr/>

### [Steem](https://steemyy.com) to the Moon!
1. You can swap the STEEM/SBD to USDT (TRC-20) via [Steem2USDT](https://steemyy.com/steem2usdt.php)
2. Register a free STEEM account at [here](https://steemyy.com/reg.php)


https://justyy.com/png/whale.png
