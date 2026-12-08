---
type: post
author: justyy
permlink: how-to-use-hash-map-to-count-the-frequencies-of-values-and-iterate-the-key-value-pairs-in-awk
title: How to Use Hash Map to Count the Frequencies of Values and Iterate the Key-Value Pairs in AWK?
category: wherein
tags: [wherein, wherein-daka, programming, whalepower, awk, codeonsteem, steem, blog]
created: '2020-09-01T17:10:18Z'
updated: '2020-09-01T17:10:18Z'
url: /wherein/@justyy/how-to-use-hash-map-to-count-the-frequencies-of-values-and-iterate-the-key-value-pairs-in-awk
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/09/awk-data-example-steem.jpg
children: 0
votes: 111
payout: 13.538
---

AWK is a powerful text-processing programming language. Given a multi-million lines of text file containing the following data - we want to know the frequencies the delegation at each integer interval e.g. 2, 3, 4:

https://helloacm.com/wp-content/uploads/2020/09/awk-data-example-steem.jpg

First, we output the text file to console using <em>cat</em> then pipe it into <em>grep</em> to filter out non-data rows, and then we can execute the <a href="https://helloacm.com/awk-tutorial-when-are-you-expected-to-produce-your-next-witness-block-steemit/" title="AWK Tutorial: When are you expected to produce your next witness block? (STEEMIT)">awk</a> script. 

```
cat steem3.txt | grep "delegates" | awk '$6 &gt; 0 {
   data[int($6)]++
} 

END { 
  for (sp in data) {
     print (sp, "=", data[sp]);
  } 
}' 
```

It filters out the records that have zero values (undelegation records) - then we round the fraction numbers into integers and count them in a <a href="https://helloacm.com/deep-clone-n-ary-tree-using-hash-map-recursive-depth-first-search-algorithm/" title="Deep Clone N-ary Tree using Hash Map + Recursive Depth First Search Algorithm">hash map</a>.

Basically, we don't have to declare the hash table prior to using it. And we can access it using the syntax <em>map[key]</em>. And at the END section, we can iterate the keys in the hash map in awk and print each value:

```
for (key in map) {
   print ("key is ", key, ", value is ", map[key]);
}
```

https://helloacm.com/wp-content/uploads/2020/09/awk.jpg

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Blog](https://helloacm.com/how-to-use-hash-map-to-count-the-frequencies-of-values-and-iterate-the-key-value-pairs-in-awk/)

Every little helps! I hope this helps!

**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
