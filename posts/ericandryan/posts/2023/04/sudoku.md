---
type: post
author: ericandryan
permlink: sudoku
title: 随机数独游戏的算法设计 (Sudoku)
category: cn
tags: [cn, sudoku, algorithms]
created: '2023-04-24T21:57:54Z'
updated: '2023-04-24T22:37:00Z'
url: /cn/@ericandryan/sudoku
app: steemit/0.2
format: markdown
image: https://img.youtube.com/vi/Bt4c3le2ZMw/0.jpg
children: 4
votes: 139
payout: 24.985
---

<iframe width="560" height="315" src="https://www.youtube.com/embed/Bt4c3le2ZMw" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<a href="https://helloacm.com/wp-content/uploads/2020/08/sudoku-solver.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/08/sudoku-solver.jpg" alt="sudoku-solver" width="518" height="255" class="size-full wp-image-91406" /></a> 数独游戏 Sudoku

给定一个数独(Sudoku)，我们可以使用深度优先搜索算法(DFS)、迭代加深搜索算法(IDS)或<a href="https://justyy.com/archives/6433" title="C++ 编程练习题 – 左子树叶节点之和 (深度优先+广度优先+递归)">广度优先搜索</a>算法(BFS)来寻找可能的解。反过来，如果我们要设计一个算法来生成有效的数独，我们需要澄清以下问题：

<ul>
<li>生成的<a href="https://justyy.com/archives/4998" title="软件工程师面试技巧之 如何检查数独的有效性">数独</a>(Sudoku)必须有可解状态吗？是的</li>
<li>生成的数独(Sudoku)有多个解吗？我们可以假设返回的Suduoku只有1个唯一解</li>
<li>生成的数独(Sudoku)的找解难度？我们可以为此设置一个参数：简单、中等或困难</li>
</ul>

一共有6.671x10^21个有效的数独状态，如果我们忽略旋转、镜像状态等重复的状态，这个数字就降到了5.4x10^9个状态。我们可以随机生成一个由数字1-9填充的<a href="https://justyy.com/archives/911" title="如何将 Matlab 里的 *.mat 文件导入到 Python 里?">矩阵</a>，并检查它是否是有效的数独，但这非常低效，因为生成的矩阵极有可能不是有效的数独。

<h3>设计一个随机数独的算法</h3>
为了设计一个有效的算法，生成一个随机的有效数独，我们可以采用以下算法：

<ol>
<li>使用<a href="https://justyy.com/archives/5085" title="SteemIt 通过回溯算法确定更好的点赞策略 (高级版)">回溯</a>（深度优先搜索）算法来生成一个具有随机性的有效完整数独。例如，我们可以随机选择数字，而不是尝试按顺序填充1到9的数字。</li>
<li>每次删除一个随机数字。</li>
<li>检查数独状态是否可解且只包含一个解决方案（我们可以使用深度优先搜索<a href="https://justyy.com/archives/44717" title="计算前几项斐波那契数之和的算法">算法</a>/回溯或广度优先搜索算法）。</li>
<li>​如果是，则继续执行步骤2，直到我们删除N个数字。删除的数字的个数对应于难度级别。删除更多数字会使数独状态更难。</li>
<li>如果它既不可解也没有一个解决方案，我们必须将数字放回去，然后重试另一个随机数字（步骤2）。</li>
</ol>

这是来自<a href="https://justyy.com/archives/61306" title="ChatGPT在数学和逻辑方面表现不佳">ChatGPT</a> 3.5（Open AI + Microsoft Azure）的答案：

<ol>
<li>创建一个9x9的网格，并用数字1到9填充它。</li>
<li>随机选择一个数字并将其删除。</li>
<li>重复步骤2，直到从网格中删除所有数字。</li>
<li>检查<a href="https://justyy.com/archives/31594" title="用 Javascript 做一个贪食蛇的游戏">网格</a>是否是一个有效的数独。</li>
<li>如果网格是有效的数独，则将其作为解决方案返回。</li>
<li>否则，则重复步骤2-5，直到找到一个有效的解决方案。</li>
</ol>

英文: <a href="https://helloacm.com/teaching-kids-programming-algorithm-to-design-a-random-sudoku/" target="_blank" rel="noopener">Teaching Kids Programming - How to Design a Random Sudoku? Algorithm to Design a Random Sudoku</a>

英文: <a href="https://helloacm.com/teaching-kids-programming-algorithm-to-design-a-random-sudoku/" >Teaching Kids Programming - How to Design a Random Sudoku? Algorithm to Design a Random Sudoku</a>
中文: <a href="https://justyy.com/archives/61763">随机数独游戏的算法设计 (Sudoku)</a>
