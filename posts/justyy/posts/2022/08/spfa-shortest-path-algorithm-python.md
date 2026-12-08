---
type: post
author: justyy
permlink: spfa-shortest-path-algorithm-python
title: SPFA Shortest Path Algorithm (Python)
category: programming
tags: [programming, algorithms]
created: '2022-08-09T20:51:30Z'
updated: '2022-08-09T20:51:30Z'
url: /programming/@justyy/spfa-shortest-path-algorithm-python
app: steemit/0.2
format: markdown
children: 0
votes: 135
payout: 30.739
---

SPFA (Shorter Path Faster Algorithm) is an improvement of Bellford-man Shortest Path Algorithm.

```python
        def spfa(s, e):
            if s == e:
                return 0
            q = deque([s])
            d = { s: 0 }
            while q:
                v = q.popleft()
                for x, w in G[v]:
                    if d[v] + w < d.get(x, inf):
                        d[x] = d[v] + w
                        if x not in q:
                            q.append(x)
            return d.get(e, -1)
```

SPFA uses a queue rather than priority queue, and push the new vertex only if it is not in the queue. It is similar to Dijkstra single-source shortest path algorithm.

Check for more shortest path algorithms at [blog](https://helloacm.com)
