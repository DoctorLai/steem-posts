---
type: post
author: justyy
permlink: proposal-progress-compiling-time-vs-number-of-threads
title: 'Proposal Progress: Compiling Time vs Number of Threads'
category: witness-category
tags: [witness-category, sps, steem, steemit, steemd, dev, steemitdev]
created: '2025-11-19T18:36:30Z'
updated: '2025-11-19T18:36:30Z'
url: /witness-category/@justyy/proposal-progress-compiling-time-vs-number-of-threads
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmcnfUAEYgc563uLCPQMzuFEUTnsncenhshnmo3sheTQ1v/02da40b07eb10996092532b8c3708324.png
children: 0
votes: 118
payout: 22.819
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
In  [PR 3705](https://github.com/steemit/steem/pull/3705) the `NUMBER_BUILD_THREADS` is introduced. And in [PR 3706](https://github.com/steemit/steem/pull/3706), the basic CI has been added.

I've done a quick experiment by increasing the `NUMBER_BUILD_THREADS` from 1 to 5 on the github CI VMs, which has a 4 cores and 16 GB according to [this](https://docs.github.com/en/actions/reference/runners/github-hosted-runners?utm_source=chatgpt.com)

And here is the results:

![02da40b07eb10996092532b8c3708324.png](https://cdn.steemitimages.com/DQmcnfUAEYgc563uLCPQMzuFEUTnsncenhshnmo3sheTQ1v/02da40b07eb10996092532b8c3708324.png)

It is obvious that we should set 4 threads to minimize the compilation time of steemd.
![image.png](https://cdn.steemitimages.com/DQmbvPxauBgZFdizfpkSxgNL9avjeTBhimGE5hM1hCjVZbA/image.png)

```python
import matplotlib.pyplot as plt

# Data
threads = [1, 2, 3, 4, 5]
times_str = ["1h38m8s", "50m17s", "49m52s", "46m4s", "48m59s"]

def parse_time(t):
    h = m = s = 0
    if "h" in t:
        h = int(t.split("h")[0])
        t = t.split("h")[1]
    if "m" in t:
        m = int(t.split("m")[0])
        t = t.split("m")[1]
    if "s" in t:
        s = int(t.split("s")[0])
    return h*3600 + m*60 + s

times_sec = [parse_time(t) for t in times_str]

plt.figure()
plt.plot(threads, times_sec, marker='o')
plt.xlabel("Threads")
plt.ylabel("Build Time (seconds)")
plt.title("Steemd Build Time vs Threads")
plt.grid(True)

plt.tight_layout()
plt.show()
```

Stay tuned!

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
