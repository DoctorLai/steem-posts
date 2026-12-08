---
type: post
author: justyy
permlink: dijkstra-algorithm-is-bfs-with-priority-queue
title: Dijkstra Algorithm is BFS with Priority Queue
category: programming
tags: [programming, algorithms]
created: '2022-08-12T08:52:45Z'
updated: '2022-08-12T08:52:45Z'
url: /programming/@justyy/dijkstra-algorithm-is-bfs-with-priority-queue
app: steemit/0.2
format: markdown
children: 1
votes: 125
payout: 31.349
---

Dijkstra Shortest Path Algorithm can be simply considered as the BFS (Breadth First Algorithm) with Priority Queue.

```
def dijkstra(s, e):
            if s == e:
                return 0
            q = [(0, s)]
            seen = set()
            d = { s: 0 }
            while q:
                c, v = heappop(q)
                if v in seen:
                    continue
                seen.add(v)
                for x, w in G[v]:
                    if c + w < d.get(x, inf):
                        d[x] = c + w
                        heappush(q, (c + w, x))
            return d.get(e, -1)
```

Dijkstra is a single source shortest path algorithm and thus it has a d array to store the shortest path from the source.

For more information, visit [blog](https://helloacm.com/teaching-kids-programming-introduction-to-dijkstra-single-source-shortest-path-graph-algorithm/)
