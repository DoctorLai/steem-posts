---
type: post
author: justyy
permlink: flask-app-with-sentence-transformers
title: Flask App with Sentence Transformers
category: blog
tags: [blog, opensource, transformers, programming, github]
created: '2025-04-07T13:10:03Z'
updated: '2025-04-07T13:10:03Z'
url: /blog/@justyy/flask-app-with-sentence-transformers
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmUyM4fxAT8FrLBFYJWfidDK8HpoeuJLTRSf7Y8hW53PKV/image.png
children: 0
votes: 100
payout: 20.408
---

I've spent sometime to refactor, add a pipeline and tests to https://github.com/DoctorLai/SimilarString


![image.png](https://cdn.steemitimages.com/DQmUyM4fxAT8FrLBFYJWfidDK8HpoeuJLTRSf7Y8hW53PKV/image.png)

This repository contains a Flask application that uses the SentenceTransformer model to compute the similarity between two input sentences. The application is containerized using Docker and is configured to run in both development and production environments using gunicorn.

A Simple Server to Compute the score of similarity between two strings.

To build and run:

> docker build -t mlserver .
> docker run -p 5000:5000 -e FLASK_ENV=development mlserver

And sample curl:

> curl -v -H "Content-type: application/json" --data '{"s1":"This is a Surface Studio Laptop","s2":"That is a car"}' http://127.0.0.1:5000

which returns:

```json
{
    'status': 'success', 
    's1': 'This is a Surface Studio Laptop', 
    's2': 'That is a car', 
    'score': 0.08295086771249771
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
