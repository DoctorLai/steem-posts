---
type: post
author: justyy
permlink: learning-golang-with-me-check-if-the-sentence-is-pangram
title: 'Learning GoLang with me:  Check if the Sentence Is Pangram'
category: programming
tags: [programming, golang, sct, blog, whalepower, coding, upmefund, palnet]
created: '2021-06-12T11:30:42Z'
updated: '2021-06-12T11:30:42Z'
url: /programming/@justyy/learning-golang-with-me-check-if-the-sentence-is-pangram
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 264
payout: 27.193
---

<blockquote>
A pangram is a sentence where every letter of the English alphabet appears at least once. Given a string sentence containing only lowercase English letters, return true if sentence is a pangram, or false otherwise.

Example 1:
Input: sentence = "thequickbrownfoxjumpsoverthelazydog"
Output: true
Explanation: sentence contains at least one of every letter of the English alphabet.

Example 2:
Input: sentence = "leetcode"
Output: false
 
Constraints:
1 &lt;= sentence.length &lt;= 1000
sentence consists of lowercase English letters.

Hints:
Iterate over the string and mark each character as found (using a boolean array, bitmask, or any other similar way).
Check if the number of found characters equals the alphabet length.
</blockquote>

<h3>GoLang: Pangram Algorithm</h3>
Using a map with key=rune (alias for character), we mark seen characters in the <a href="https://helloacm.com/using-hash-map-to-find-equivalent-value-and-frequency-in-array/" title="Using Hash Map to Find Equivalent Value and Frequency in Array">hash map</a>. It is a Pangram if the size of the map is 26.

<pre lang=c>
func checkIfPangram(sentence string) bool {
    if len(sentence) &lt; 26 {
        return false
    }
    var data = make(map[rune]bool)
    for _, i := range sentence {
        data[i] = true
    }
    return len(data) == 26
}
</pre>

Using fancy syntax the channel and goroutine in GoLang:

<pre lang=c>
func checkIfPangram(sentence string) bool {
    var ans = make(chan bool)
    go func() {        
        if len(sentence) &lt; 26 {
            ans &lt;- false
            return
        }
        var data = make(map[rune]bool)
        for _, i := range sentence {
            data[i] = true
        }
        ans &lt;- len(data) == 26        
    }()
    return &lt;-ans
}
</pre>

The channel is a pipe where you can write to and read from. The go func starts a co-routine.

See also: <a href="https://helloacm.com/teaching-kids-programming-check-if-the-sentence-is-pangram/" title="Teaching Kids Programming – Check if the Sentence Is Pangram">Teaching Kids Programming – Check if the Sentence Is Pangram</a>

Repost to [Blog](https://helloacm.com/golang-check-if-the-sentence-is-pangram/)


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
