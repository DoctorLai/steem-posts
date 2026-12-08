---
type: post
author: justyy
permlink: how-would-you-do-binary-search-to-locate-a-block-given-a-timestamp-for-any-blockchain
title: How would you do Binary Search to Locate a Block given a TimeStamp (for Any Blockchain)?
category: blog
tags: [blog, programming, blockchain, binarysearch, blocknumber, dev, coding, algorithms]
created: '2025-09-19T19:39:33Z'
updated: '2025-09-19T19:42:27Z'
url: /blog/@justyy/how-would-you-do-binary-search-to-locate-a-block-given-a-timestamp-for-any-blockchain
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 1
votes: 170
payout: 22.229
---

Yesterday, I mentioned [using binary search](https://steemit.com/blog/@justyy/block-numbers-of-my-important-events) to locate a block number. It is definitely doable. However, sometimes it might be quicker to use the **SDS API**, since this information can be retrieved by a simple query against the database.  

That said, because the `steemd` API is publicly available, we don’t have to rely on external services. Instead, we can write a small function that performs a binary search directly against the blockchain.  

For example, consider the following Python skeleton:  

```
# Call steemd API to get the timestamp of a given block number.
def get_timestamp_from_block(block_num):
    pass

# Query steemd API to return the latest block number and its timestamp.
# Example return: (block_num, timestamp)
def get_latest_block_and_timestamp():
    pass

# Binary search to locate the block number that is closest to the target timestamp.
def get_block_from_timestamp(target_ts):
    # Step 1: Get latest block and its timestamp
    latest_block, latest_ts = get_latest_block_and_timestamp()
    
    # Step 2: Define search boundaries
    left, right = 1, latest_block
    result = None
    
    # Step 3: Binary search loop
    while left <= right:
        mid = (left + right) // 2
        mid_ts = get_timestamp_from_block(mid)
        
        if mid_ts < target_ts:
            left = mid + 1
            result = mid
        elif mid_ts > target_ts:
            right = mid - 1
        else:
            return mid  # exact match
    
    return result
```

### How This Works
1. **Fetch timestamps from blocks**  
By calling the `steemd` API, we can easily get the timestamp associated with any block.  

2. **Find the latest block**  
This gives us an upper bound for the binary search.  

3. **Binary search for the target timestamp**  
Instead of scanning blocks linearly (which would be painfully slow), we halve the search space at each step. This reduces the complexity to about `O(log N)` where `N` is the current block height.  This is the beauty of [Binary Search](https://helloacm.com/teaching-kids-programming-binary-search-algorithm-to-eat-bananas-apples-in-k-hours/) which is rated 1 of the top 10 algorithms that are invented by human so far.

### Why This Matters
If you want to map **real-world events (with timestamps)** to their corresponding [block numbers](https://helloacm.com/how-to-get-the-latest-block-number-head-block-on-ethereum-blockchain/), this approach is efficient and doesn’t require any special database access — just the public RPC node.  

Reblog to post: [How would you do Binary Search to Locate a Block given a TimeStamp (for Any Blockchain)?](https://helloacm.com/how-would-you-do-binary-search-to-locate-a-block-given-a-timestamp-for-any-blockchain/)


![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
- You can swap the STEEM/SBD to SOL Solana via [steem2sol](https://steemyy.com/steem2sol.php)!
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
