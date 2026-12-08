---
type: post
author: justyy
permlink: string-object-in-array-testing-in-java-using-arrays-aslist-and-arrays-stream-parallel
title: String/Object in Array Testing in Java – using Arrays.asList and Arrays.Stream Parallel
category: java
tags: [java, wherein, wherein-daka, whalepower, codeonsteem, programming, blog, technology]
created: '2020-09-14T20:04:15Z'
updated: '2020-09-14T20:04:15Z'
url: /java/@justyy/string-object-in-array-testing-in-java-using-arrays-aslist-and-arrays-stream-parallel
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2018/12/2091E060-120E-4C44-BAA3-7E4E0DF7BD55.png
children: 4
votes: 150
payout: 21.985
---

This tutorial presents three ways of testing if a given element (integer, doubles, objects, strings) is in a given Array using <a href="https://helloacm.com/java-pattern-use-atomic-boolean-to-return-single-usage-object/" title="Java Pattern: Use Atomic Boolean to Return Single Usage Object">Java</a> programming language.

https://helloacm.com/wp-content/uploads/2018/12/2091E060-120E-4C44-BAA3-7E4E0DF7BD55.png

<h3>Java's Naive Implementation of Element (String) In Array Tests using Generic</h3>
In Java, if we want to test a given element <a href="https://helloacm.com/algorithm-to-find-the-kth-missing-positive-number-in-array/" title="Algorithm to Find the Kth Missing Positive Number in Array">in array</a>, we can implement a naive version (let's take String for example):

```
private static boolean stringInArray1(String str, String[] arr) {
    for (var x: arr) {
        if (x.equals(str)) return true;
    }
    return false;
}
```

If we want to go with <a href="https://helloacm.com/simple-parallel-for-implementation-at-delphi-2007-without-generics-and-anonymous-methods/" title="Simple Parallel.For Implementation at Delphi 2007 without Generics and Anonymous Methods">generic type</a>, we can of course:

```
package com.helloacm;

public class Main<T> {
    private boolean inArray(T val, T[] arr) {
        for (T x: arr) {
            if (x.equals(val)) return true;
        }
        return false;
    }

    public static void main(String[] args)  {
        var arr = new String[] {"a", "ab", "abc", "abcde"};
        var test = new Main<String>();
        System.out.println(test.inArray(null, arr));
        System.out.println(test.inArray("adfasd", arr));
        System.out.println(test.inArray("a", arr));
    }
}
```

<h3>In-Array Test using Arrays.AsList().contains</h3>
We can convert the array type to List using <a href="https://helloacm.com/how-to-merge-two-list-iterators-in-java/" title="How to Merge Two List/Iterators in Java?">Arrays.asList</a> then in this case, we can simply use its <a href="https://helloacm.com/algorithms-to-check-if-array-contains-duplicate-elements/" title="Algorithms to Check if Array Contains Duplicate Elements">contain</a> method:

```
private boolean stringInArray1(T val, T[] arr) {
    return Arrays.asList(arr).contains(val);
}
```

<h3>Parallel version of Element-In-Array Tests using Arrays.Stream</h3>
Even better, we can convert the array to stream, then make a <a href="https://helloacm.com/using-parallel-for-in-java-to-compute-pi-using-monte-carlo-algorithm/" title="Using Parallel For in Java to Compute PI using Monte Carlo Algorithm">parallel</a> version of the in-array test. It is cool, and it's potentially faster!

```
private boolean stringInArray1(T val, T[] arr) {
    return Arrays.stream(arr).
        parallel().
        anyMatch(s -> s.equals(val));
}
```

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Computing Technology](https://helloacm.com/string-object-in-array-testing-in-java-using-arrays-aslist-and-arrays-stream-parallel/)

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
