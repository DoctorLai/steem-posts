---
type: post
author: justyy
permlink: avent-of-code-day-01
title: Avent of Code - Day 01 - Calorie Counting
category: hive-102132
tags: [hive-102132, adventofcode, day1, programming, christmas, coding, algorithms, blog]
created: '2022-12-01T23:09:42Z'
updated: '2022-12-08T22:13:12Z'
url: /hive-102132/@justyy/avent-of-code-day-01
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdx8TUEZXywNNdTfz2TpMMx2iqmwqJSQywYpKkPQ2cuyB/image.png
children: 2
votes: 184
payout: 31.452
---

[Advent of Code](https://adventofcode.com/) occurs at Dec 01 to 25 where each day, you will need to solve a puzzle. It is Festival and the problem statement is mostly related to Christmas.

![image.png](https://cdn.steemitimages.com/DQmdx8TUEZXywNNdTfz2TpMMx2iqmwqJSQywYpKkPQ2cuyB/image.png)

You can join my leaderboard by entering this code `1019229-a302d391`

## Day 01 - Calorie Counting
Finding the Largest Sum of a Group
https://adventofcode.com/2022/day/2

The first few days are usually simple/easy/trivial. You don't need to submit code, but you would probably need to write code to get the answer. Some people can solve easy ones in Excel.

### Q1 - the largest sum
```python
file1 = open("0.txt", "r")
ans = []
cur = 0
while True:
        line = file1.readline()
        if not line:
                break
        line = line.strip()
        if not line:
                ans.append(cur)
                cur = 0
        else:
                cur += int(line)

ans.sort()
print(ans[-1] + ans[-2] + ans[-3])
```

### Q2 - the largest 3 sums
```python
file1 = open("0.txt", "r")
ans = []
cur = 0
while True:
        line = file1.readline()
        if not line:
                break
        line = line.strip()
        if not line:
                ans.append(cur)
                cur = 0
        else:
                cur += int(line)

ans.sort()
print(ans[-1] + ans[-2] + ans[-3])
```

<hr/>

### [Steem](https://steemyy.com) to the Moon!
