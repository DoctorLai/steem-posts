---
type: post
author: justyy
permlink: big-o-simply-explained
title: Big O Simply Explained
category: wherein
tags: [wherein, wherein-daka, algorithm, whalepower, blog, technology, computing, tutorial]
created: '2020-09-26T12:56:36Z'
updated: '2020-09-26T12:56:36Z'
url: /wherein/@justyy/big-o-simply-explained
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/09/big-o-notation.jpg
children: 3
votes: 143
payout: 11.581
---

Big O Notation is a must known concept in software engineer algorithm complexity analysis. You will be asked the Big O during your <a href="https://helloacm.com/coding-interview-tips-for-software-engineers/" title="Coding Interview Tips for Software Engineers">software engineer interview</a>, for sure.

<a href="https://helloacm.com/wp-content/uploads/2020/09/big-o-notation.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/09/big-o-notation.jpg" alt="" width="566" height="288" class="alignnone size-full wp-image-92151" /></a>

Big O notation is a simplification and approximation for assessing algorithmic efficiency for memory and time based on the algorithm inputs. The important bit there is "inputs". You use the bigO to try and figure out how an algorithm will scale with <a href="https://helloacm.com/algorithm-to-compute-the-largest-triple-products-from-array/" title="Algorithm to Compute the Largest Triple Products from Array">large</a> inputs. Often people use "n" as a variable for big O, but this is really just a variable that needs to be defined, perhaps a variable for one of your inputs. In this case "n" is n = s.length. If you have multiple inputs in which you are looping on, your big O needs to factor those in. In your example, the only variable we care about on the loop is "s.length".

Often in the real world when assessing <a href="https://helloacm.com/dfs-and-bfs-algorithms-to-find-all-the-lonely-nodes-of-a-binary-tree/" title="DFS and BFS Algorithms to Find All the Lonely Nodes of a Binary Tree">algorithms</a> you really care about constant O(1), logarithmic O(logn), linear O(n) and exponential O(n^x). Usually any exponential function just doesn't scale. It is fine to use for things where n is small or maybe not a critical function in something that needs to be performant but its worth considering. I haven't seen in many cases where exponential algorithms are broken down more finitely but I am sure it does happen on some systems where a complex graph problem is the core problem of a solution.

With that said, big O is strictly a way to categorize and bucketize algorithms. There are some <a href="https://helloacm.com/algorithms-to-sum-of-all-odd-length-subarrays/" title="Algorithms to Sum of All Odd Length Subarrays">algorithms</a> with quite complex big O notations if there is multiple inputs being looped on in some form or manner. If you think about it from a math perspective, if you have a 2d chart where x axis is your input "n" and the y axis is time. What shape shape does your algorithm make on the chart with different "n" inputs.

If your algorithm is constant, logarithmic, linear, or exponential, it always makes the same shape. O(n) and O(50000n) make the same shape. So we classify these as being the same, <a href="https://helloacm.com/linear-algorithm-to-check-if-all-1s-are-at-least-length-k-places-away/" title="Linear Algorithm to Check If All 1’s Are at Least Length K Places Away">linear</a>.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Computing Technology](https://helloacm.com/big-o-simply-explained/)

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
