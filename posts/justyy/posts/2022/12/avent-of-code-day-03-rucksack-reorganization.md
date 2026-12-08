---
type: post
author: justyy
permlink: avent-of-code-day-03-rucksack-reorganization
title: Avent of Code - Day 03  - Rucksack Reorganization
category: adventofcode
tags: [adventofcode, day3, programming, christmas, coding, algorithms, blog]
created: '2022-12-03T19:10:39Z'
updated: '2022-12-03T19:10:39Z'
url: /adventofcode/@justyy/avent-of-code-day-03-rucksack-reorganization
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmU3SWiK4pjbXTcqnyjg1su9uJVfR4hk4dZPzKMokc8BPj/image.png
children: 0
votes: 159
payout: 28.556
---

[Advent of Code](https://adventofcode.com/) occurs at Dec 01 to 25 where each day, you will need to solve a puzzle. It is Festival and the problem statement is mostly related to Christmas.

## Day 3 -Rucksack Reorganization
https://adventofcode.com/2022/day/3

![image.png](https://cdn.steemitimages.com/DQmU3SWiK4pjbXTcqnyjg1su9uJVfR4hk4dZPzKMokc8BPj/image.png)

### Q1
```python
file1 = open("0.txt", "r")
ans = 0

while True:
        line = file1.readline()
        if not line:
                break
        line = line.strip()
        if not line:
                break
        n = len(line)
        a, b = line[:n//2], line[n//2:]
        c = list((set(a) & set(b)))[0]
        if 'a' <= c <= 'z':
                ans += ord(c) - 97 + 1
        else:
                ans += ord(c) - 65 + 27

print(ans)
```
### Q2
```python
file1 = open("0.txt", "r")
ans = 0

groups = []
while True:
        line = file1.readline()
        if not line:
                break
        line = line.strip()
        if not line:
                break
        groups.append(line)
        if len(groups) == 3:
                c = list(set(groups[0]) & set(groups[1]) & set(groups[2]))[0]
                if 'a' <= c <= 'z':
                        ans += ord(c) - 97 + 1
                else:
                        ans += ord(c) - 65 + 27
                groups = []

print(ans)
```

Here is an interesting read: [Check If N and Its Double Exist (Hash Map)](https://helloacm.com/golang-check-if-n-and-its-double-exist-hash-map/)

<hr/>

### [Steem](https://steemyy.com) to the Moon!
