---
type: post
author: justyy
permlink: avent-of-code-day-06-tuning-trouble
title: Avent of Code - Day 06  - Tuning Trouble
category: adventofcode
tags: [adventofcode, day6, programming, christmas, coding, algorithms, blog]
created: '2022-12-06T19:09:18Z'
updated: '2022-12-07T21:34:30Z'
url: /adventofcode/@justyy/avent-of-code-day-06-tuning-trouble
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSpk71fwpahM1yjG7eqyiPREuGTn2L7n8zas3edvjppD8/image.png
children: 0
votes: 169
payout: 29.719
---

[Advent of Code](https://adventofcode.com/) occurs at Dec 01 to 25 where each day, you will need to solve a puzzle. It is Festival and the problem statement is mostly related to Christmas.

## Day 06  - Tuning Trouble
https://adventofcode.com/2022/day/6

![image.png](https://cdn.steemitimages.com/DQmSpk71fwpahM1yjG7eqyiPREuGTn2L7n8zas3edvjppD8/image.png)

### Q1
```python
import sys
from collections import defaultdict, deque

file1 = open(sys.argv[1], "r")

while True:
        line = file1.readline()
        if not line:
                break
        s = line.strip()
        break

n = len(s)
i = 4
print(s)
while i < n:
        if len(s[i-4:i]) == len(set(s[i-4:i])):
                print(i)
                break
        else:
                i += 1
```

### Q2
```python
import sys
from collections import defaultdict, deque

file1 = open(sys.argv[1], "r")

while True:
        line = file1.readline()
        if not line:
                break
        s = line.strip()
        break

n = len(s)
x = 14
i = x
print(s)
while i < n:
        if len(s[i-x:i]) == len(set(s[i-x:i])):
                print(i)
                break
        else:
                i += 1
```

Q1 and Q2 are basically the same - except one is looking for 4 characters and another for 14 characters. Checking String contains unique characters:  See [How to Check if a Given String has Unique Characters?](https://helloacm.com/how-to-check-if-a-given-string-has-unique-characters/)


<hr/>

### [Steem](https://steemyy.com) to the Moon!
