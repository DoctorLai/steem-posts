---
type: post
author: justyy
permlink: learning-golang-reverse-the-bits
title: 'Learning GoLang: Reverse the Bits'
category: golang
tags: [golang, tutorial, programming, sct, whalepower, blog, upfundme, zzan]
created: '2021-07-11T00:01:27Z'
updated: '2021-07-11T00:01:27Z'
url: /golang/@justyy/learning-golang-reverse-the-bits
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2021/07/reverse-bits.jpg
children: 3
votes: 220
payout: 30.676
---

<blockquote>
Reverse bits of a given 32 bits unsigned integer.

Note:
Note that in some languages such as Java, there is no unsigned integer type. In this case, both input and output will be given as a signed integer type. They should not affect your implementation, as the integer's internal binary representation is the same, whether it is signed or unsigned.
In Java, the compiler represents the signed integers using 2's complement notation. Therefore, in Example 2 above, the input represents the signed integer -3 and the output represents the signed integer -1073741825.

Follow up:
If this function is called many times, how would you optimize it?

Example 1:
Input: n = 00000010100101000001111010011100
Output:    964176192 (00111001011110000010100101000000)
Explanation: The input binary string 00000010100101000001111010011100 represents the unsigned integer 43261596, so return 964176192 which its binary representation is 00111001011110000010100101000000.

Example 2:
Input: n = 11111111111111111111111111111101
Output:   3221225471 (10111111111111111111111111111111)
Explanation: The input binary string 11111111111111111111111111111101 represents the unsigned integer 4294967293, so return 3221225471 which its binary representation is 10111111111111111111111111111111.
 
Constraints:
The input must be a binary string of length 32
</blockquote>

<h3>Reverse the Bits using GoLang</h3>
<a href="https://helloacm.com/wp-content/uploads/2021/07/reverse-bits.jpg"><img src="https://helloacm.com/wp-content/uploads/2021/07/reverse-bits.jpg" alt="" width="1612" height="994" class="alignnone size-full wp-image-145539" /></a>

We can go through each index and bit-or the corresponding index (at <a href="https://helloacm.com/how-to-reverse-a-linked-list-in-javascript/" title="How to Reverse a Linked List in Javascript?">reversed</a> location).
```
func reverseBits(num uint32) uint32 {
    var ret = uint32(0)
    var power = uint32(31)
    for num != 0 {
        ret += (num & 1) << power
        num = num >> 1
        power -= 1
    }
    return ret
}
```
Time and space complexity is O(1) - we are iterating 32 times and only use two variables (constant)

Reverse Bits of 32-bit Integer:
<ul>
<li><a href="https://helloacm.com/teaching-kids-programming-reverse-bits-of-a-32-bit-integer/" title="Teaching Kids Programming – Reverse Bits of a 32-bit Integer">Teaching Kids Programming – Reverse Bits of a 32-bit Integer</a></li>
<li><a href="https://helloacm.com/how-to-reverse-bits-for-32-bit-unsigned-integer-in-cc/" title="How to Reverse Bits for 32-bit Unsigned Integer in C/C++?">How to Reverse Bits for 32-bit Unsigned Integer in C/C++?</a></li>
<li><a href="https://helloacm.com/golang-reverse-the-bits/" title="GoLang: Reverse the Bits">GoLang: Reverse the Bits</a></li>
</ul>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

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
[Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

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
