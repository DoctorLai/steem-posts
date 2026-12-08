---
type: post
author: justyy
permlink: egg-drop-with-2-eggs-and-n-floors
title: Egg Drop With 2 Eggs and N Floors
category: programming
tags: [programming, sct, whalepower, blog, upmefund, zzan, coding, algorithms]
created: '2021-06-06T09:16:57Z'
updated: '2021-06-06T09:16:57Z'
url: /programming/@justyy/egg-drop-with-2-eggs-and-n-floors
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 0
votes: 168
payout: 30.88
---

<blockquote>
You are given two identical eggs and you have access to a building with n floors labeled from 1 to n.

You know that there exists a floor f where 0 <= f <= n such that any egg dropped at a floor higher than f will break, and any egg dropped at or below floor f will not break.

In each move, you may take an unbroken egg and drop it from any floor x (where 1 <= x <= n). If the egg breaks, you can no longer use it. However, if the egg does not break, you may reuse it in future moves.

Return the minimum number of moves that you need to determine with certainty what the value of f is.

Example 1:
Input: n = 2
Output: 2
Explanation: We can drop the first egg from floor 1 and the second egg from floor 2.
If the first egg breaks, we know that f = 0.
If the second egg breaks but the first egg didn't, we know that f = 1.
Otherwise, if both eggs survive, we know that f = 2.

Example 2:
Input: n = 100
Output: 14
 
Constraints:
1 &lt;= n &lt;= 1000

Hints
Is it really optimal to always drop the egg on the middle floor for each move?
Can we create states based on the number of unbroken eggs and floors to build our solution?
</blockquote>

<h3>Pythons Top Down Dynamic Programming to Compute Egg Drops with 2 Eggs</h3>
Given two egges, if we drop at floor i - there are two situations:

If the egg breaks, we have i floors to try with 1 egg. The answer is i + 1.

If the egg doesnt break, we have n - i - 1 floors with 2 eggs, The answer is f(n - i - i) + 1.

The answer is the minimum of both.

<pre lang=py>
class Solution:
    @cache
    def twoEggDrop(self, n: int) -&gt; int:
        if n == 1 or n == 2:
            return n
        ans = math.inf
        for i in range(1, n + 1):
            ans = min(ans, 1 + max(i, self.twoEggDrop(n - i - 1)))
        return ans
</pre>

We use the Recursion with <a href="https://helloacm.com/dynamic-programming-memoization-to-sort-integers-by-the-power-value/" title="Dynamic Programming (Memoization) to Sort Integers by The Power Value">Memoization</a> which is aka Top Down Dynamic Programming Algorithm.

See also: <a href="https://helloacm.com/googles-two-eggs-problem/" title="Google’s Two Egg’s Problem">Google’s Two Egg’s Problem</a>

Reposted to [Blog](https://helloacm.com/egg-drop-with-2-eggs-and-n-floors/)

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
