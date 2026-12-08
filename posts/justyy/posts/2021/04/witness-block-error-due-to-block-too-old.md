---
type: post
author: justyy
permlink: witness-block-error-due-to-block-too-old
title: Witness Block Error due to Block Too Old
category: witness-category
tags: [witness-category, witness, sct, blog, steem, steemit, upmefund, zzan]
created: '2021-04-18T11:33:00Z'
updated: '2021-04-18T11:33:00Z'
url: /witness-category/@justyy/witness-block-error-due-to-block-too-old
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSwzTaCzeTRmbkKMkKBaGivzLpcdikD57ckUa8X9dm8m3/Untitled.png
children: 1
votes: 106
payout: 47.956
---

Most blocks missing are due to "attempting to push a block that is too old"

![Untitled.png](https://cdn.steemitimages.com/DQmSwzTaCzeTRmbkKMkKBaGivzLpcdikD57ckUa8X9dm8m3/Untitled.png)

This is thrown at: https://github.com/steemit/steem/blob/ff9b801615ba8c347a0c3f534ad06adc551b58e5/libraries/chain/fork_database.cpp#L57

```cpp
void  fork_database::_push_block(const item_ptr&amp; item)
{
   if( _head ) // make sure the block is within the range that we are caching
   {
      FC_ASSERT( item-&gt;num &gt; std::max<int64_t>( 0, int64_t(_head-&gt;num) - (_max_size) ),
                 "attempting to push a block that is too old",
                 ("item-&gt;num",item-&gt;num)("head",_head-&gt;num)("max_size",_max_size));
   }

   if( _head &amp;&amp; item-&gt;previous_id() != block_id_type() )
   {
      auto&amp; index = _index.get<block_id>();
      auto itr = index.find(item-&gt;previous_id());
      STEEM_ASSERT(itr != index.end(), unlinkable_block_exception, "block does not link to known chain");
      FC_ASSERT(!(*itr)-&gt;invalid);
      item-&gt;prev = *itr;
   }

   _index.insert(item);
   if( !_head || item-&gt;num &gt; _head-&gt;num ) _head = item;
}
```

That is caused by: when the witness server is to slow to generate a block within 3 seconds - even it managed to generate a block shortly afterwards, it is too late (the block is missed)

How to avoid this? Make sure a good network connection (low latency) is one first thing to check.

Also, make sure the time/clock (NTP) on the server is accurately synchronized.

^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing &amp; Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap &amp; Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)
- [Online File/Video Merger](https://slowapi.com/merge-videos/)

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


-------------</block_id></int64_t>
