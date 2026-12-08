---
type: comment
author: justyy
permlink: re-raycoms-minecolonies-and-the-sifter-20190316t205159164z
parent_author: raycoms
parent_permlink: minecolonies-and-the-sifter
root_author: raycoms
root_permlink: minecolonies-and-the-sifter
root_title: Minecolonies & The Sifter
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-16T20:52:00Z'
updated: '2019-03-16T20:52:00Z'
url: /utopian-io/@raycoms/minecolonies-and-the-sifter#@justyy/re-raycoms-minecolonies-and-the-sifter-20190316t205159164z
app: steemit/0.1
children: 2
votes: 22
payout: 10.567
---

Thank you for your contribution. Nice work and the code looks clean in general.

1. In [here](https://github.com/ldtteam/minecolonies/pull/3458/files#diff-5debc3a19d21f5779a3c1765239f2b72R150) I don't see `NumberFormatException` should be thrown? Can you handle the exception instead without `catch`? the `catch in for loop in general has a performance hit.
2. [In here](https://github.com/ldtteam/minecolonies/pull/3458/files#diff-5debc3a19d21f5779a3c1765239f2b72R150) have you considered the case when indexOf returns -1?
3. Can you move [this](https://github.com/ldtteam/minecolonies/pull/3458/files#diff-5debc3a19d21f5779a3c1765239f2b72R150) outside the loop?
4. Could the `probablySum` be accumulated to be more than 1?
5. I understand in [here](https://github.com/ldtteam/minecolonies/pull/3461/files#diff-3399ebd901d02f8953ac13e612fe556aR310) you are parsing the string for probability, but may be better to re-structured this as a key value pair to speed up the performance.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-1-1-2-2-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
