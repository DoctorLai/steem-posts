---
type: post
author: justyy
permlink: added-installdocker-in-simple-steem-docker
title: Added install_docker in simple-steem-docker
category: steem
tags: [steem, docker, dev, blog]
created: '2025-12-10T19:08:42Z'
updated: '2025-12-10T19:08:42Z'
url: /steem/@justyy/added-installdocker-in-simple-steem-docker
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmQkMuaEM6tqvC9zSnALTs49NrHRMzGB1WFy5GE2x83Xq8/image.png
children: 0
votes: 165
payout: 19.67
---

I've added installer_docker to https://github.com/doctorlai/simple-steem-docker

https://github.com/DoctorLai/simple-steem-docker/pull/17/files

```bash
install_docker() {
    if ! command -v docker &> /dev/null; then
        echo "Docker not found. Installing Docker..."
        curl -fsSL https://get.docker.com -o ~/get-docker.sh
        sh ~/get-docker.sh
        rm ~/get-docker.sh
        echo "Docker installed successfully."
    else
        echo "Docker is already installed."
    fi
}
```


![image.png](https://cdn.steemitimages.com/DQmQkMuaEM6tqvC9zSnALTs49NrHRMzGB1WFy5GE2x83Xq8/image.png)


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

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)I
