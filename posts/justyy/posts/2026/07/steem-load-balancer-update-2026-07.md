---
type: post
author: justyy
permlink: steem-load-balancer-update-2026-07
title: 'Steem Load Balancer Update: 2026-07'
category: steem
tags: [steem, blog, steemit, steemitdev, dev, lb, loadbalancer]
created: '2026-07-22T07:37:18Z'
updated: '2026-07-22T07:37:18Z'
url: /steem/@justyy/steem-load-balancer-update-2026-07
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmd3dt7MpQv4jqfpqspaH6XfVoV4oozQHDjqdc6ALfNNVp/5c8cede213af5db757bc12d6dabe0f24.png
children: 0
votes: 172
payout: 15.496
---

PR: https://github.com/DoctorLai/steem-load-balancer/pull/85

Changes
- Add repository policies and contributor resources, including the changelog, support guide, privacy notice, PR template, Dependabot configuration, Git attributes, and expanded ignore rules.
- Refresh the README with project badges, operational documentation, the supported command matrix, and a scheduled dynamic JavaScript-percentage badge.
- Bump the package version to 1.1.0 and require supported Node.js releases (>=22), with Node 24 used by .nvmrc, coverage CI, and the Docker image.
- Expand npm scripts with syntax validation, Docker builds, integration tests, dependency auditing, and a comprehensive npm run check command.
- Enforce global coverage thresholds and add focused tests for forwarding defaults/retries and weighted-routing edge cases.
- Publish detailed coverage summaries and PR comments from Jest's Istanbul output. PR code runs with read-only permissions; a trusted workflow_run job handles comments for both internal and forked PRs.
- Pin all GitHub Actions to immutable commit SHAs and split CI into Node 24 quality checks, Node 22 compatibility tests, integration tests, and main-branch Docker publishing.
- Align babel-jest with Jest 30, remove duplicate Jest configuration, and remove the obsolete abort-controller dependency in favor of Node's built-in implementation.
- Modernize the Compose integration path to docker compose, remove the deprecated Compose schema version, and guarantee container/network cleanup on success or failure.
- Fix tools/fetch-data.js for ESM and make HTTP, network, JSON, and CSV failures return a nonzero exit status.


![5c8cede213af5db757bc12d6dabe0f24.png](https://cdn.steemitimages.com/DQmd3dt7MpQv4jqfpqspaH6XfVoV4oozQHDjqdc6ALfNNVp/5c8cede213af5db757bc12d6dabe0f24.png)


![f9fc3580563021363f09c203d9d0d2d4.png](https://cdn.steemitimages.com/DQmYvqMhgjQjHe9G6wdk5hqRiyMPgjAtpqjHZ2ytYyA4py8/f9fc3580563021363f09c203d9d0d2d4.png)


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

<a href="https://justyy.com/out/bmc"><img src="https://cdn.steemitimages.com/DQmbux3pRFf41cbK2yxTXS2pJMrkLSSwcFuhVTELz4XQ8sw/image.png" /></a>

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
