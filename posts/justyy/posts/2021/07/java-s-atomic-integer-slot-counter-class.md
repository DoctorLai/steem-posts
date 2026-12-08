---
type: post
author: justyy
permlink: java-s-atomic-integer-slot-counter-class
title: Java's Atomic Integer Slot Counter Class
category: java
tags: [java, programming, whalepower, blog, sct, upfundme, zzan, tutorial]
created: '2021-07-15T11:14:48Z'
updated: '2021-07-15T11:14:48Z'
url: /java/@justyy/java-s-atomic-integer-slot-counter-class
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 0
votes: 102
payout: 28.2
---

In Java, we can use AtomicInteger to declare a integer that is <a href="https://helloacm.com/how-to-design-a-design-bounded-blocking-queue-in-python-using-threading-library/" title="How to Design a Design Bounded Blocking Queue in Python using Threading Library?">thread-safe</a>. We can wrap an array of AtomicInteger into a Thread-safe class. The following is a Java class that allows you to create an array of atomic counters. You can then increase each slot or reset the slot. Meanwhile, you can also get the total counts of all the counters in the array.

```
public class SlotBaseCounter {
  private int slotSize;
  private AtomicInteger[] slotCounter;

  public SlotBaseCounter(int slotSize) {
    if (slowSize < 1) {
      throw new RuntimeException("slowSize smaller than 1.");
    }
    this.slotSize = slotSize;
    this.slotCounter = new AtomicInteger[slotSize];
    for (int i = 0; i < this.slotSize; i++) {
      slotCounter[i] = new AtomicInteger(0);
    }
  }

  public void increaseSlot(int slot) {
    slotCounter[slot].incrementAndGet();
  }

  public void resetSlot(int slot) {
    slotCounter[slot].set(0);
  }

  public int totalCount() {
    return Arrays.stream(slotCounter).mapToInt(slotCounter -gt; slotCounter.get()).sum();
  }

  @Override
  public String toString() {
    return Arrays.toString(slotCounter);
  }
}
```

Reposted to [Blog](https://helloacm.com/javas-atomic-integer-slot-counter-class/)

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
