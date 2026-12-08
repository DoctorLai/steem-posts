---
type: post
author: justyy
permlink: avent-of-code-day-10-cathode-ray-tube
title: Avent of Code - Day 10  - Cathode-Ray Tube
category: adventofcode
tags: [adventofcode, day10, programming, christmas, coding, algorithms, blog]
created: '2022-12-10T23:14:48Z'
updated: '2022-12-10T23:14:48Z'
url: /adventofcode/@justyy/avent-of-code-day-10-cathode-ray-tube
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUD7cBwxVzxYm4trjFaqRwHWRPau6nsoMSfS11Lri8QQx/5f359d5ca53d15dd4867f3acc10653e.jpg
children: 0
votes: 158
payout: 30.837
---

[Advent of Code](https://adventofcode.com/) occurs at Dec 01 to 25 where each day, you will need to solve a puzzle. It is Festival and the problem statement is mostly related to Christmas.

## Day 10  - Cathode-Ray Tube
https://adventofcode.com/2022/day/10

### Q1
```python
import sys
from collections import defaultdict

file1 = open(sys.argv[1], "r")
score = 0

def f(c):
        return c in (20, 60, 100, 140, 180, 220)

data = defaultdict(int)

i = 0
while True:
        line = file1.readline()
        if not line:
                break
        i += 1
        a = line.strip().split()
        if a[0] != "noop":
                print(a)
                data[i + 1] += int(a[1])
                i += 1

x = 1
for j in range(i + 1):
        if f(j):
                score += j * x
                print(j, x)
        x += data[j]

print(score)
```

### Q2
```python
import sys
from collections import defaultdict

file1 = open(sys.argv[1], "r")
score = 0

def f(c):
        return c in (20, 60, 100, 140, 180, 220)

row = list("........................................")

data = defaultdict(int)

i = 0
while True:
        line = file1.readline()
        if not line:
                break
        i += 1
        a = line.strip().split()
        if a[0] != "noop":
                data[i + 1] += int(a[1])
                i += 1

x = 1
cur = row[:]
print(i)
for j in range(1, i + 1):
        if j % 40 == 0:
                score += j * x
                print("".join(cur))
                cur = row[:]
        x += data[j]
        if abs((j % 40) - x) <= 1:
                cur[j%40] = '#'

print(score)
```

![5f359d5ca53d15dd4867f3acc10653e.jpg](https://cdn.steemitimages.com/DQmUD7cBwxVzxYm4trjFaqRwHWRPau6nsoMSfS11Lri8QQx/5f359d5ca53d15dd4867f3acc10653e.jpg)


![cebb4ddb98e922d0085610f86c76f26.jpg](https://cdn.steemitimages.com/DQmcS9N2puMUJVCKKt5bGwzA8FVMnnsYb9eW9WTADneJ3eU/cebb4ddb98e922d0085610f86c76f26.jpg)


Getting interesting! Looking at Q1 - Huh? not much useful with only 2 instructions. Q2 - wow! Surprised to see how we make use of only 2 instructions to draw something meaningful using only [ASCII](https://helloacm.com/teaching-kids-programming-introduction-to-ascii/) characters.

I believe,  similar questions have appeared in previous AOC (maybe 2020 or 2021).


<hr/>

### [Steem](https://steemyy.com) to the Moon!
