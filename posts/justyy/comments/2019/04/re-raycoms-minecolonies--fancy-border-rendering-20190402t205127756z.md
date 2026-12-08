---
type: comment
author: justyy
permlink: re-raycoms-minecolonies--fancy-border-rendering-20190402t205127756z
parent_author: raycoms
parent_permlink: minecolonies--fancy-border-rendering
root_author: raycoms
root_permlink: minecolonies--fancy-border-rendering
root_title: Minecolonies & Fancy Border Rendering
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-04-02T20:51:27Z'
updated: '2019-04-02T20:51:27Z'
url: /utopian-io/@raycoms/minecolonies--fancy-border-rendering#@justyy/re-raycoms-minecolonies--fancy-border-rendering-20190402t205127756z
app: steemit/0.1
children: 1
votes: 24
payout: 14.517
---

Thank you for your contribution.  

1. You might be able to use [javafx.util.Pair](https://docs.oracle.com/javafx/2/api/javafx/util/Pair.html) instead of creating `Tuple`
2. You might want to extract this `if (!c.getValue().equals(colonies.get(new Tuple<>(x - 1, z))) && colonies.containsKey(new Tuple<>(x - 1, z)))` into a helper function since it contains duplication i.e. same tuple is created twice. Also, if four directions cannot be set at the same time, you might want to add `else if` instead.
3. many magik numbers are hard to understand - better to define them as contants.
4. code duplication could be extracted: `bufferbuilder.pos(chunkCoordX + incX, levels, chunkCoordZ + incZ).color(1.0F, 1.0F, 1.0F, 0.0F).endVertex();` 

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/1-2-2-2-2-2-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
