---
type: post
author: justyy
permlink: avent-of-code-day-04-camp-cleanup
title: Avent of Code - Day 04  - Camp Cleanup
category: adventofcode
tags: [adventofcode, day4, programming, christmas, coding, algorithms, blog]
created: '2022-12-04T13:07:21Z'
updated: '2022-12-05T19:35:21Z'
url: /adventofcode/@justyy/avent-of-code-day-04-camp-cleanup
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXFcqcK4AtUpBrmKuwcgZ4nTUwxC3bsTa4VdotLdiPqP2/97e461c00b601f75129638b2d40debb.jpg
children: 0
votes: 158
payout: 30.923
---

[Advent of Code](https://adventofcode.com/) occurs at Dec 01 to 25 where each day, you will need to solve a puzzle. It is Festival and the problem statement is mostly related to Christmas.

## Day 4 - Camp Cleanup
https://adventofcode.com/2022/day/4

![97e461c00b601f75129638b2d40debb.jpg](https://cdn.steemitimages.com/DQmXFcqcK4AtUpBrmKuwcgZ4nTUwxC3bsTa4VdotLdiPqP2/97e461c00b601f75129638b2d40debb.jpg)

### Q1
```python
import sys

file1 = open(sys.argv[1], "r")
ans = 0

while True:
        line = file1.readline()
        if not line:
                break
        line = line.strip()
        if not line:
                break
        arr = line.split(',')
        a, b = map(int, arr[0].split('-'))
        c, d = map(int, arr[1].split('-'))
        if (a >= c and b <= d) or (c >= a and d <= b):
                ans += 1

print(ans)
```

### Q2
```python
import sys

file1 = open(sys.argv[1], "r")
ans = 0

while True:
        line = file1.readline()
        if not line:
                break
        line = line.strip()
        if not line:
                break
        arr = line.split(',')
        a, b = map(int, arr[0].split('-'))
        c, d = map(int, arr[1].split('-'))
        if not (b < c or a > d):
                print(a, b, c, d)
                ans += 1

print(ans)
```

Today is about the [interval intersection](https://helloacm.com/interval-intersection-algorithm/)

<hr/>

### [Steem](https://steemyy.com) to the Moon!
