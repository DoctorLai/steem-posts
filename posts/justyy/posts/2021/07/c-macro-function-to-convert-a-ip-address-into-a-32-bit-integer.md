---
type: post
author: justyy
permlink: c-macro-function-to-convert-a-ip-address-into-a-32-bit-integer
title: C Macro/Function to Convert a IP Address into a 32-bit Integer
category: programming
tags: [programming, sct, c, upfundme, whalepower, blog, tutorial, zzan]
created: '2021-07-28T10:11:27Z'
updated: '2021-07-28T10:11:27Z'
url: /programming/@justyy/c-macro-function-to-convert-a-ip-address-into-a-32-bit-integer
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 1
votes: 98
payout: 40.405
---

We know the <a href="https://helloacm.com/teaching-kids-programming-python-function-to-check-if-valid-ipv4-address/" title="Teaching Kids Programming – Python Function to Check If Valid IPv4 Address">IPv4 Address</a> is 32-bit which consists of four integers from 0 to 255 inclusive. We can use a 32-bit integer to represent a valid IP address. The following is a C macro that #defines a procedure to convert a IP address (given four numbers) to a 32-bit integer.

```
#define IPV4_ADDR(a, b, c, d)(((a & 0xff) &lt;&lt; 24) | ((b & 0xff) &lt;&lt; 16) | \
		((c & 0xff) &lt;&lt; 8) | (d & 0xff))
```

We can also use the function implementation:

```
inline unsigned int 
getIPAddress(char a, char b, char c, char d) {
  return (((a & 0xff) &lt;&lt; 24) | ((b & 0xff) &lt;&lt; 16) | ((c & 0xff) &lt;&lt; 8) | (d & 0xff));
}
```

To convert a 32-bit integer back to a <a href="https://helloacm.com/what-is-my-ip/" rel="noopener" target="_blank">IP Address</a>, we can shift the number to the right for 24, 16 and 8 bits.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Blog](https://helloacm.com/c-macro-function-to-convert-a-ip-address-into-a-32-bit-integer/)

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
