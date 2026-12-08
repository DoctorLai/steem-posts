---
type: post
author: justyy
permlink: learning-golang-implement-trie-prefix-tree
title: 'Learning GoLang: Implement Trie (Prefix Tree)'
category: programming
tags: [programming, golang, upmefund, whalepower, sct, blog, palnet, tutorial]
created: '2021-06-17T08:33:57Z'
updated: '2021-06-17T08:33:57Z'
url: /programming/@justyy/learning-golang-implement-trie-prefix-tree
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 125
payout: 16.465
---

Trie aka Prefix Tree is a data structure helps to search a word or prefix in a list of strings. The following declars the struct (class) type of Trie Node in GoLang.

```
type Trie struct {
    children[26] *Trie
    isLeaf bool
}

/** Initialize your data structure here. */
func Constructor() Trie {
    var obj = Trie{}
    obj.isLeaf = false
    return obj
}
```

Given the input is lowercase or upper characters, we can use a static array of size 26 to store the references (pointers) to children Trie Node. Howerver, we can also use <a href="https://helloacm.com/using-hash-map-to-find-equivalent-value-and-frequency-in-array/" title="Using Hash Map to Find Equivalent Value and Frequency in Array">hash map</a> if there are any other characters.

For Trie Node, we usually need to implement the Search, Prefix, and Insert function. They all require walking down the path of Trie.

```
/** Inserts a word into the trie. */
func (this *Trie) Insert(word string)  {
    var cur = this
    for _, ch := range word {
        var idx = ch - 'a'
        if cur.children[idx] == nil {
            cur.children[idx] = &Trie{}
        }
        cur = cur.children[idx]
    }
    cur.isLeaf = true
}

/** Returns if the word is in the trie. */
func (this *Trie) Search(word string) bool {
    var cur = this
    for _, ch := range word {
        var idx = ch - 'a'
        if cur.children[idx] == nil {
            return false
        }
        cur = cur.children[idx]
    }
    return cur.isLeaf
}

/** Returns if there is any word in the trie that starts with the given prefix. */
func (this *Trie) StartsWith(prefix string) bool {
    var cur = this
    for _, ch := range prefix {
        var idx = ch - 'a'
        if cur.children[idx] == nil {
            return false
        }
        cur = cur.children[idx]
    }
    return true
}

/**
 * Your Trie object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Insert(word);
 * param_2 := obj.Search(word);
 * param_3 := obj.StartsWith(prefix);
 */
```

Trie Algorithms Implementations:
<ul>
<li><a href="https://helloacm.com/teaching-kids-programming-python-implementation-of-trie-data-structure-prefix-tree/" title="Teaching Kids Programming – Python Implementation of Trie Data Structure (Prefix Tree)">Teaching Kids Programming – Python Implementation of Trie Data Structure (Prefix Tree)</a></li>
<li><a href="https://helloacm.com/c-implementation-of-trie-data-structure-using-hash-map/" title="C++ Implementation of Trie Data Structure using Hash Map">C++ Implementation of Trie Data Structure using Hash Map</a></li>
<li><a href="https://helloacm.com/the-beginners-guide-to-trie-how-to-use-the-trie-in-c/" title="The Beginners’ Guide to Trie: How to Use the Trie in C++?">The Beginners’ Guide to Trie: How to Use the Trie in C++?</a></li>
<li><a href="https://helloacm.com/trie-class-data-structure-in-python/">Trie Class Data Structure in Python</a></li>
<li><a href="https://helloacm.com/golang-implement-trie-prefix-tree/" title="GoLang: Implement Trie (Prefix Tree)">GoLang: Implement Trie (Prefix Tree)</a></li>
</ul>

Reposted to [Blog](https://helloacm.com/golang-implement-trie-prefix-tree/)

^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
- [Steem Blockchain Tools](https://steemyy.com)
- [Free Cryptos API](https://steemit.com/witness-category/@justyy/serverless-api-to-query-the-cryptos-and-fiat)
- [VPS Database](https://anothervps.com/vps-database/)
- [Computing Technology Blog](https://helloacm.com)
- [A few useless tools](https://helloacm.com/tools/)
- [And some other online software/tools](https://steakovercooked.com/Software.Home)
- [Merge Files/Videos](https://slowapi.com/merge-videos/)
- [LOGO Turtle Programming Chrome Extension](https://chrome.google.com/webstore/detail/logo-turtle-graphics/dcoeaobaokbccdcnadncifmconllpihp)
- [Teaching Kids Programming - Youtube Channel](https://www.youtube.com/channel/UCK2ugmUOoYne1qQfSAph4nQ?view_as=subscriber) and [All Contents](https://github.com/DoctorLai/Teaching-Kids-Programming/blob/main/README.md)

#### Delegation Service
1. [Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
