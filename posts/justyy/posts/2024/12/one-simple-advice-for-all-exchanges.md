---
type: post
author: justyy
permlink: one-simple-advice-for-all-exchanges
title: One simple advice for all exchanges
category: crypto
tags: [crypto, blog, exchanges, refactor, memo, programming, smartcontract]
created: '2024-12-12T13:07:48Z'
updated: '2024-12-12T13:07:48Z'
url: /crypto/@justyy/one-simple-advice-for-all-exchanges
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 2
votes: 162
payout: 25.644
---

Making the MEMO field non-numeric is an excellent way to reduce the likelihood of accidental swaps with the amount field. Here's a general refactor strategy:

## Validation Rules for MEMO
- Restrict MEMO to alphanumeric characters or specific formats (e.g., UUID, prefixed strings like "REF-123").
- Reject purely numeric values during validation.

## UI/UX Improvements
- Add placeholders or labels to clarify the difference between MEMO and amount fields (e.g., "Enter Reference Code" for MEMO and "Enter Amount" for amount).
- Highlight invalid input in real-time.

## Back-End Changes
- Update input validation logic in your back-end API or contract logic to enforce non-numeric MEMO.
- Add error handling to return clear messages if users enter a numeric MEMO.

## Example
Frontend:
```js
function validateMemo(memo) {
    const isNonNumeric = /^[A-Za-z][A-Za-z0-9_-]*$/.test(memo); // Alphanumeric, must start with a letter
    return isNonNumeric;
}

// Example Usage
const memoInput = "REF-12345";
if (!validateMemo(memoInput)) {
    console.error("Invalid MEMO: Must not be purely numeric.");
}
```

Backend:
```js
def validate_memo(memo: str):
    if memo.isnumeric():
        raise ValueError("MEMO must not be numeric. Please use an alphanumeric format.")
    return True

# Example Usage
try:
    validate_memo("12345")
except ValueError as e:
    print(e)  # Output: MEMO must not be numeric. Please use an alphanumeric format.
```

[Smart Contract](https://helloacm.com/delayed-swap-due-to-numeric-underflow-bug-by-using-trons-triggersmartcontract-method/):
```js
require(bytes(memo).length > 0, "MEMO cannot be empty");
require(!isNumeric(memo), "MEMO cannot be numeric");

function isNumeric(string memory str) private pure returns (bool) {
    bytes memory b = bytes(str);
    for (uint i; i < b.length; i++) {
        if (b[i] < 0x30 || b[i] > 0x39) return false;
    }
    return true;
}
```

By combining front-end, back-end, and smart contract validations, you can ensure the MEMO field remains distinct and avoids confusion with the amount.

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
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
