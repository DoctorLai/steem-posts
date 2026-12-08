---
type: post
author: justyy
permlink: the-voting-power-api-from-sds
title: The Voting Power API from SDS
category: steem
tags: [steem, steemit, steemitdev, nodejs, php, votingpower, sds, api]
created: '2025-04-10T10:34:03Z'
updated: '2025-04-10T10:34:03Z'
url: /steem/@justyy/the-voting-power-api-from-sds
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmNpE7YYHsh5NfvvwvfweYyG3NTDgdtaJzhyRAvQQvJmGa/image.png
children: 0
votes: 213
payout: 24.049
---

Previously, I have been using the SDS API to get the voting power:

> https://sds1.steemworld.org/accounts_api/getAccount/justyy

However I found out that within 6 minutes, the voting power difference is 2% which doesn't seem correct.  As far as I understand, in 24 hours, the VP is restored 20%  so, 6 minutes is 0.08%

![image.png](https://cdn.steemitimages.com/DQmNpE7YYHsh5NfvvwvfweYyG3NTDgdtaJzhyRAvQQvJmGa/image.png)

And steemchiller told me I should use the following instead - which returns a real time voting power. The one above doesn't get update until a vote is made.

> https://sds0.steemworld.org/accounts_api/getAccountExt/justyy/null/upvote_mana_percent
> https://sds0.steemworld.org/accounts_api/getAccountExt/justyy

Therefore, I have updated my functions (with simple [retry logics](https://helloacm.com/building-a-reliable-witness-vote-checker-for-the-steem-blockchain-with-retry-exponential-backoff/)).

## PHP
```php
function getVP($id, $retries = 3, $delaySeconds = 1) {
    $url = "https://sds0.steemworld.org/accounts_api/getAccountExt/$id/null/upvote_mana_percent";

    for ($i = 0; $i < $retries; $i++) {
        $ch = curl_init();

        curl_setopt_array($ch, [
            CURLOPT_URL => $url,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 5,
        ]);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlError = curl_error($ch);
        curl_close($ch);

        if ($response === false || $httpCode !== 200) {
            error_log("Attempt " . ($i + 1) . ": HTTP Error $httpCode - $curlError");
            sleep($delaySeconds);
            continue;
        }

        $data = json_decode($response, true);

        if (isset($data['result']['upvote_mana_percent'])) {
            return floatval($data['result']['upvote_mana_percent']);
        } else {
            error_log("Attempt " . ($i + 1) . ": Malformed JSON or missing field");
            sleep($delaySeconds);
        }
    }

    return -1; // All retries failed
}
```

## NodeJs
```js
async function getVP(id, retries = 3, delayMs = 1000) {
  const url = `https://sds0.steemworld.org/accounts_api/getAccountExt/${id}/null/upvote_mana_percent`;

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        console.error(`Attempt ${i + 1}: Response status was ${response.status}`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
        continue;
      }

      const data = await response.json();
      const current = parseFloat(data.result.upvote_mana_percent);
      return current;
    } catch (error) {
      console.error(`Attempt ${i + 1}: Fetch error`, error);
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }

  return -1;
}
```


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
