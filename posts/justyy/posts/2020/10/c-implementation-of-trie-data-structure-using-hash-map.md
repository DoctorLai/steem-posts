---
type: post
author: justyy
permlink: c-implementation-of-trie-data-structure-using-hash-map
title: C++ Implementation of Trie Data Structure using Hash Map
category: programming
tags: [programming, coding, wherein, whalepower, wherein-daka, codeonsteem, blog, algorithms]
created: '2020-10-26T19:32:09Z'
updated: '2020-10-26T19:32:09Z'
url: /programming/@justyy/c-implementation-of-trie-data-structure-using-hash-map
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2019/07/trie-example.jpg
children: 4
votes: 180
payout: 15.609
---

https://helloacm.com/wp-content/uploads/2019/07/trie-example.jpg

Trie is a useful data structure allow us to search a given word or check if any words start with <a href="https://helloacm.com/algorithm-to-split-a-number-array-into-two-balanced-parts-by-using-sorting-and-prefix-sum/" title="Algorithm to Split a Number Array into Two Balanced Parts by Using Sorting and Prefix Sum">prefix</a> in O(N) efficient time. The following is the C++ implementation of Trie Class which is based on unordered_map hash map instead of a fix-size e.g. 26 children. The advantages of doing so is that we can use the Trie class in basically any character set (not just English lowercase/uppercase).

```
class Trie {
    public:
    Trie() {
        leaf = false;
    }

    unordered_map<char, Trie*> children;
    bool leaf;
    
    void add(string s) {
        auto root = this;
        for (const auto &n: s) {
            if (!root->children[n]) {
                root->children[n] = new Trie();
            }
            root = root->children[n];
        }
        root->leaf = true;
    }

    bool exists(string word) {
        auto root = this;
        for (const auto &n: word) {
            if (!root->children[n]) {
                return false;
            }
            root = root->children[n];
        }        
        return root && root->leaf;
    }

    bool startswith(string p) {
        auto root = this;
        for (const auto &n: p) {
            if (!root->children[n]) {
                return false;
            }
            root = root->children[n];
        }        
        return root != NULL;      
    }
};
```
</pre>

The space complexity for Trie class is often O(MN) where M is the number of strings to add and the N is the average length of the words. The time complexity of Trie is O(N) where N is the length of the given string to lookup, add or check if any starts with it (prefix check).

We can <a href="https://helloacm.com/the-beginners-guide-to-trie-how-to-use-the-trie-in-c/" title="The Beginners’ Guide to Trie: How to Use the Trie in C++?">use the Trie</a> in the following way:

<pre lang=c>
Trie trie;
trie.add("hello");
trie.startswith("hel"); // true
trie.exists("hel"); // false
</pre>

Here is a <a href="https://helloacm.com/trie-class-data-structure-in-python/" title="Trie Class Data Structure in Python">Python's implementation of the Trie</a> Data Structure.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Algorithms, Blockchain and Cloud](https://helloacm.com/c-implementation-of-trie-data-structure-using-hash-map/)

---------------

Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap & Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!** and you can also vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
