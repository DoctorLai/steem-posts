---
type: post
author: justyy
permlink: a-pseudo-random-generator-in-java-to-shuffle-an-array-list
title: A Pseudo Random Generator in Java to Shuffle an Array/List
category: java
tags: [java, programming, sct, blog, whalepower, upmefund, zzan, palnet]
created: '2021-06-29T08:30:45Z'
updated: '2021-06-29T08:30:45Z'
url: /java/@justyy/a-pseudo-random-generator-in-java-to-shuffle-an-array-list
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 192
payout: 33.513
---

Sometimes, we need to shuffle an array or list in Java - but we want to get the same "random" output for the same input. The following is a Pseudo <a href="https://helloacm.com/design-a-container-with-o1-add-remove-and-getrandomelement/" title="Design a Container with O(1) Add, Remove and GetRandomElement">Random</a> Generator that is implemented in Java that shuffles an array or list using a seed. 

The RANDOM_GENERATOR_NUMBER is a prime number (e.g. 999_999_000_001) and we use it to do some bit shifting and XOR. Then, we generate a random index to swap.

Prime numbers when <a href="https://helloacm.com/tools/factor/" rel="noopener" target="_blank">factorization</a> are using integers only 1 and itself. For example, prime number 999999000001 can only be represented as the product of 1 and 999999000001.

```
package helloacm.com;
 
import java.util.Arrays;
import java.util.List;
 
public class RandomGenerator<T> {
    private static long RANDOM_GENERATOR_NUMBER = 999_999_000_001L;
    public List<T> shuffle(List<T> list, long seed) {
        seed = seed << 32;
        final var sz = list.size();
        for (int i = 0; i < sz; i++) {
            long v = seed + i * RANDOM_GENERATOR_NUMBER;
            v = v ^ (v >> 12);
            v = v ^ (v << 25);
            v = v ^ (v >> 27);
            v = v * RANDOM_GENERATOR_NUMBER;
            int index = (int) (i + v % (sz - i));
            if (index >= 0 && index < sz) {
                T tmp = list.get(index);
                list.set(index, list.get(i));
                list.set(i, tmp);
            }
        }
        return list;
    }
}
```

For example, if you run the following program to shuffle an array of 7 numbers (1 to 7):

```
package helloacm.com
 
public class Main {
    public static void main(String[] args) {
        List<Integer> data = Arrays.asList(new Integer[] {1, 2, 3, 4, 5, 6, 7});
        RandomGenerator<Integer> rand = new RandomGenerator<>();
        rand.shuffle(data, 1234);
        System.out.println(data);;
    }
}
```

It will always print:

```
[7, 5, 3, 4, 2, 6, 1]
```

Reposted to [Blog](https://helloacm.com/a-pseudo-random-generator-in-java-to-shuffle-an-array-list/)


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
