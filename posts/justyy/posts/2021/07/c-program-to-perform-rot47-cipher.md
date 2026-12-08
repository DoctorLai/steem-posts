---
type: post
author: justyy
permlink: c-program-to-perform-rot47-cipher
title: C Program to Perform ROT47 Cipher
category: programming
tags: [programming, blog, sct, whalepower, upfundme, zzan, palnet, rot47]
created: '2021-07-20T08:25:06Z'
updated: '2021-07-20T08:25:06Z'
url: /programming/@justyy/c-program-to-perform-rot47-cipher
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 4
votes: 45
payout: 32.181
---

<a href="https://rot47.net" rel="noopener" target="_blank">The ROT47 Cipher</a> can be implemented in the following C/C++ Function. The ROT47 Cipher helps to encode/decode plain-text. 

```
#include <stdio.h>
#include <string.h>
 
void rot47(char *buf, int l) {
    for (int i = 0; i < l; ++ i) {
        if (buf[i] >= 33 && buf[i] <= 126) {
            buf[i] = 33 + ((buf[i] + 14) % 94);
        }
    }
}
 
int main(int argc, char* argv[]) {
    if (argc == 0) {
        return 0;
    }
    for (int i = 1; i < argc; ++ i) {
        rot47(argv[i], strlen(argv[i]));
        printf("%s\n", argv[i]);
    }
    return 0;
}
```

We can compile using gcc compiler:

```
$ ./gcc rot47.c -o rot47
```

Then, we can perform the ROT47 <a href="https://helloacm.com/simple-vigenere-cipher-in-c/" title="Simple Vigenère Cipher in C++">Cipher</a> on the command line parameters:

```
$ ./rot47 "Hello, World" "How Are You!"
w6==@[ (@C=5
w@H pC6 *@FP
```

The same text ROT47-ed twice will revert to original text.

```
$ ./rot47 "w6==@[ (@C=5" "w@H pC6 *@FP"
Hello, World
How Are You!
```

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Blog](https://helloacm.com/c-program-to-perform-rot47-cipher/)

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
