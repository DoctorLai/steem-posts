---
type: post
author: justyy
permlink: open-source-simple-ml-model-for-sentence-similarity-score
title: 'Open Source: Simple ML Model for Sentence Similarity Score'
category: programming
tags: [programming, open-source, blog, development]
created: '2022-07-11T20:34:06Z'
updated: '2022-07-11T20:34:06Z'
url: /programming/@justyy/open-source-simple-ml-model-for-sentence-similarity-score
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeNmx6MBFz1Mp5vMtpbHG6RmAb5QcRLH6kdHAenGCZMJH/image.png
children: 0
votes: 145
payout: 31.361
---

Repo: https://github.com/DoctorLai/SimilarString

# SimilarString
Compute the score of similarity between two strings.

# Build
`docker build -t mlserver .`

# Run
Bind to Port 5000.
`docker run -p 5000:5000 -itd --name mlserver mlserver`

# Logs
`docker logs mlserver` or `docker logs -f mlserver`

# Usage
`curl -X POST --data '{"s1":"this is a book", "s2":"that is a car"}' http://127.0.0.1:5000`
> {"score": 0.22442716360092163}



![image.png](https://cdn.steemitimages.com/DQmeNmx6MBFz1Mp5vMtpbHG6RmAb5QcRLH6kdHAenGCZMJH/image.png)


If you find this useful - please consider buy me a coffee, thanks! https://www.buymeacoffee.com/y0BtG5R

https://helloacm.com
