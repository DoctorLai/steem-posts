---
type: post
author: justyy
permlink: reactivex-rxjava-tutorial-compute-the-fibonacci-numbers-using-rxjava-flowable-asynchronously
title: 'ReactiveX/RxJava Tutorial: Compute the Fibonacci Numbers using RxJava.Flowable Asynchronously'
category: wherein
tags: [wherein, wherein-daka, programming, whalepower, codeonsteem, blog, coding, witness-category]
created: '2020-09-11T21:07:42Z'
updated: '2020-09-11T21:07:42Z'
url: /wherein/@justyy/reactivex-rxjava-tutorial-compute-the-fibonacci-numbers-using-rxjava-flowable-asynchronously
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/09/rxjava.jpg
children: 4
votes: 56
payout: 15.665
---

RxJava (https://github.com/ReactiveX/RxJava) is the Reactive Extension for Java Virtual Machine (JVM). It allows you to develop asynchronous code in the reactive manner. If you come from imperative or OOP, it might take you a while to get used to the different terminologies of the ReactiveX - but once you get used to it - you will realise how cool, easy, and powerful the RxJava is.

https://helloacm.com/wp-content/uploads/2020/09/rxjava.jpg

This tutorial will present you a simple RxJava code that computes the <a href="https://helloacm.com/how-to-find-the-length-of-longest-fibonacci-subsequence-using-bruteforce-or-dynamic-programming-algorithm/" title="How to Find the Length of Longest Fibonacci Subsequence using Bruteforce or Dynamic Programming Algorithm?">Fibonacci numbers</a> asynchronously using the Flowable - which represents 0 to N flows and supports the Reactive Streams and backpressure.

<h3>Static Java Function to Compute the Fibonacci Numbers</h3>
We can compute the Fibonacci numbers using iterative manner:

```
private static int getFib(int n) {
    int a = 0, b  = 1;
    while (n -- > 0) {
        int t = a + b;
        a = b;
        b = t;
    }
    return a;
}
```

Nothing fancy - let's assume we want to compute the 1000th and 100000th <a href="https://helloacm.com/algorithm-to-sum-the-fibonacci-numbers/" title="Algorithm to Sum The Fibonacci Numbers">Fibonacci</a> - this iterative will need to both 1000 and 100000 times. In other words, computing each Fiboancci number is independent from each other. We can use Recursive implementation with a Hash Map to cut down the runtime complexity - which is known as the memoization technology.

```
// memo table
private static ConcurrentHashMap<Integer, Integer> memo = new ConcurrentHashMap<>();

private static int getFib(int n) {
    // computed already, return cached result
    if (memo.containsKey(n)) {
        return memo.get(n);
    }
    if (n == 1) return 1;
    if (n == 2) return 1;
    var fib = getFib(n - 1) + getFib(n - 2);
    // put result in cache
    memo.put(n, fib);
    return fib;
}
```

Here we use the ConcurrentHashMap or the regular HashMap because we want to fetch and store the values concurrently in the Rx threads

<h3>Using Flowable to Do the Simple Background Processing</h3>
Flowable is one of the Producer in RxJava world. You can generate 0 to N flows with Flowable. Then we can chain the stream and finally subscribe to a consumer - which will eat these data in the flow. For example:

```
package com.helloacm;

import io.reactivex.*;
import java.util.concurrent.ConcurrentHashMap;

public class Main {
    private static ConcurrentHashMap<Integer, Integer> memo = new ConcurrentHashMap<>();

    private static int getFib(int n) {
        if (memo.containsKey(n)) {
            return memo.get(n);
        }
        if (n == 1) return 1;
        if (n == 2) return 1;
        var fib = getFib(n - 1) + getFib(n - 2);
        memo.put(n, fib);
        return fib;
    }

    public static void main(String[] args) {
        Flowable.range(1, 10)
                .map((x) -> getFib(x))
                .blockingSubscribe(System.out::println);
    }
}
```

The Flowable.range(1, 10) will yield a flow containing from start 1 and count 10 which makes 1, 2 to 10. Then we use the map (similar to the <a href="https://helloacm.com/how-to-remove-items-entries-with-specific-values-from-map-hashmap-object-in-java/" title="How to Remove Items/Entries with Specific Values from Map/HashMap Object in Java?">Map</a>/Reduce in Javascript or Python) to invoke the Fibonacci number computation in background (although Fiboancci numbers are computed sequentially). Finally we subscribe to System.out::println which consumes the data.

We can use subscribe as well which will not block the main thread - however, we might need to wait the flowable to finish, if not, once the main thread is terminated, the flowable thread will also be <a href="https://helloacm.com/the-process-killing-algorithms-using-depth-first-search-or-breadth-first-search-kill-a-process/" title="The Process Killing Algorithms using Depth First Search or Breadth First Search (Kill a Process)">killed</a>.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Computer Technology](https://helloacm.com/reactivex-rxjava-tutorial-compute-the-fibonacci-numbers-using-rxjava-flowable-asynchronously/)

---------------
Follow me for topics of [*Algorithms, Blockchain and Cloud.*](https://helloacm.com)
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Powerful and Bargin VPS on *[VPS Database](https://anothervps.com/vps-database/)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
