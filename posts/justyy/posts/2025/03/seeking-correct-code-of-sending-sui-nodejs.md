---
type: post
author: justyy
permlink: seeking-correct-code-of-sending-sui-nodejs
title: Seeking correct code of sending SUI (NodeJs)
category: witness-category
tags: [witness-category, help, witness, crypto, sui, blockchain, programming]
created: '2025-03-08T22:41:12Z'
updated: '2025-03-08T22:41:12Z'
url: /witness-category/@justyy/seeking-correct-code-of-sending-sui-nodejs
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 0
votes: 79
payout: 22.421
---

I am working on steem2sui - but currently stuck at the last bit of sending SUI - my nodejs code doesn't work - and I can't figure out what is the correct way to send. If you happen to know, that'll be great. Thanks.

The following doesn't work. I've asked chatgpt to iterate a few versions, but none of them work.

```js
async function sendSuiTransaction(sender, recipient, amount, gasBudget, privateKey) {
  try {
    // Validate and decode private key
    if (!privateKey.startsWith("suiprivkey")) {
      throw new Error("Invalid SUI private key: missing 'suiprivkey' prefix.");
    }
    const decoded = bech32.decode(privateKey);
    let privateKeyBytes = Buffer.from(bech32.fromWords(decoded.words));
    if (privateKeyBytes.length === 33) {
      privateKeyBytes = privateKeyBytes.slice(0, 32);
    }
    if (privateKeyBytes.length !== 32) {
      throw new Error("Invalid private key length: expected 32 bytes.");
    }

    // Generate keypair
    const keyPair = Ed25519Keypair.fromSecretKey(privateKeyBytes);

    // Set up provider
    const provider = new JsonRpcProvider(
      new Connection({ fullnode: QUICKNODE_URL })
    );

    // Build transaction
    const tx = new TransactionBlock();
    const [coin] = tx.splitCoins(tx.gas, [tx.pure(amount)]);
    tx.transferObjects([coin], tx.pure(recipient));
    tx.setSender(sender);
    tx.setGasBudget(gasBudget);

    // Build transaction bytes
    const txBytes = await tx.build({ provider });

    // Create intent message (required for SUI signing)
    const intent = new Uint8Array([0, 0, 0]); // Intent: TransactionData, version 0, app 0
    const messageToSign = new Uint8Array([...intent, ...txBytes]);

    // Sign the transaction
    const signatureBytes = keyPair.signData(messageToSign);

    // Prepend signature scheme (0x0 for Ed25519) and encode to Base64
    const signatureWithScheme = new Uint8Array([0x0, ...signatureBytes]);
    const signatureBase64 = toB64(signatureWithScheme);

    // Send the transaction via RPC
    const response = await axios.post(QUICKNODE_URL, {
      method: "sui_executeTransactionBlock",
      jsonrpc: "2.0",
      id: 1,
      params: [
        toB64(txBytes),     // Transaction bytes in Base64
        [signatureBase64],  // Signature with scheme in Base64 array
        { showEffects: true }, // Options
      ],
    });

    console.log("Transaction Result:", response.data);
    return response.data.result;
  } catch (error) {
    console.error("Error sending SUI transaction:", error.response ? error.response.data : error.message);
  }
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
