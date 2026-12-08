---
type: post
author: justyy
permlink: how-does-c-stl-minelement-maxelement-minmaxelement-work-for-duplicate-items
title: How Does C++ STL min_element, max_element, minmax_element work for Duplicate Items?
category: wherein
tags: [wherein, wherein-daka, programming, coding, whalepower, blog, tech, technology]
created: '2020-09-06T11:37:12Z'
updated: '2020-09-06T11:37:12Z'
url: /wherein/@justyy/how-does-c-stl-minelement-maxelement-minmaxelement-work-for-duplicate-items
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 1
votes: 141
payout: 16.33
---

The C++ STL min_element, max_element and minmax_element (C++ 11) are useful functions from header algorithms to get the min, max, and min-and-max iterator from a given range of iterators. These functions take first parameter the begin iterator of a range (vector, list or array), and second parameter the end <a href="https://helloacm.com/how-to-merge-two-list-iterators-in-java/" title="How to Merge Two List/Iterators in Java?">iterator</a>. Optionally, you can use customize comparator as the third parameter.

<h3>C++ min_element</h3>
For example, one possible of min_element implementation with first version is:

<pre lang=c>
template&lt;class It&gt;
It min_element(It first, It last) {
    if (first == last) {
        return last;
    }
    auto smallest = first;
    ++first;
    for (; first != last; ++first) {
        if (*first &lt; *smallest) {
            smallest = first;
        }
    }
    return smallest;
}
</pre>

Example usage is:

<pre lang=c>
vector&lt;int&gt; data = {1, 3, 2, 5, 4};
auto it = min_element(begin(data), end(data));
// it is now equal to begin(data)
// where *it is 1 and *it-begin(data) is 0 ie. the index
</pre>

The second version of min_element takes a third parameter which provides a custom comparator:

<pre lang=c>
template&lt;class It, class Compare&gt;
It min_element(It first, It last, Compare comp) {
    if (first == last) {
        return last;
    }
 
    auto smallest = first;
    ++first;
    for (; first != last; ++first) {
        if (comp(*first, *smallest)) {
            smallest = first;
        }
    }
    return smallest;
}
</pre>

Both implementation have O(N) time and O(1) space complexity.

<h3>C++ max_element</h3>
Similarly, the C++ max_element returns the iterator of the maximum element.

<pre lang=c>
template&lt;class It&gt;
It max_element(It first, It last) {
    if (first == last) {
        return last;
    }
 
    auto largest = first;
    ++first;
    for (; first != last; ++first) {
        if (*largest &lt; *first) {
            largest = first;
        }
    }
    return largest;
}
</pre>

And it also supports an optional third parameter as the custom comparator:

<pre lang=c>
template&lt;class It, class Compare&gt;
It max_element(Itfirst, It last, Compare comp) {
    if (first == last) {
        return last;
    }
 
    auto largest = first;
    ++first;
    for (; first != last; ++first) {
        if (comp(*largest, *first)) {
            largest = first;
        }
    }
    return largest;
}
</pre>

Example usage similar to above:

<pre lang=c>
vector&lt;int&gt; data = {1, 3, 2, 5, 4};
auto it = max_element(begin(data), end(data));
// it is now equal to begin(data)+3
// where *it is 5 and *it-begin(data) is 3, ie. the index.
</pre>

<h3>C++ 11 minmax_element</h3>
Sometimes, we want to know the min and max - and instead of doing two passes, we can use the C++ <a href="https://helloacm.com/the-c-function-using-stl-to-check-duplicate-elements-characters-in-array-vector-string/" title="The C++ Function using STL to Check Duplicate Elements/Characters in Array/Vector/String">STL</a> minmax_element to return both at one go:

<pre lang=c>
template&lt;class It&gt; std::pair&lt;It, It&gt; minmax_element(It first, It last) {
    using value_type = typename std::iterator_traits&lt;It&gt;::value_type;
    return std::minmax_element(first, last, std::less&lt;value_type&gt;());
}

template&lt;class It, class Compare&gt; std::pair&lt;It, It&gt; minmax_element(It first, It last, Compare comp) {
    auto min = first, max = first;
 
    if (first == last || ++first == last) {
        return {min, max};
    }
 
    if (comp(*first, *min)) {
        min = first;
    } else {
        max = first;
    }
 
    while (++first != last) {
        auto i = first;
        if (++first == last) {
            if (comp(*i, *min)) min = i;
            else if (!(comp(*i, *max))) max = i;
            break;
        } else if (comp(*first, *i)) {
            if (comp(*first, *min)) min = first;
            if (!(comp(*i, *max))) max = i;
        } else {
            if (comp(*i, *min)) min = i;
            if (!(comp(*first, *max))) max = first;
        }
    }
    return {min, max};
}
</pre>

Example usage in C++:

<pre lang=c>
const auto v = { 3, 9, 1, 4, 2, 5, 9 };
const auto [minValue, maxValue] = std::minmax_element(begin(v), end(v));
// minValue is 1
// maxValue is 9
</pre>

<h3>Duplicate Min/Max Items using std::min_element, max_element and minmax_element</h3>
By default, if there are duplicate min, max elements in the array, these functions will return the first item (iterator) unless you provide the custom comparator. 

<pre lang=c>
const auto v = { 3, 9, 1, 4, 2, 5, 9 };
auto it = max_element(begin(v), end(v));
// it will be the first 9
</pre>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Algorithms, Blockchain and Cloud](https://helloacm.com/how-does-c-stl-min_element-max_element-minmax_element-work-for-duplicate-items/)


---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database/)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
