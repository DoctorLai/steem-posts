---
type: post
author: justyy
permlink: proposal-progress-secp256k1-may-break-the-build
title: 'Proposal Progress: secp256k1 may break the build'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-07-19T15:03:45Z'
updated: '2025-07-19T15:03:45Z'
url: /hive-102132/@justyy/proposal-progress-secp256k1-may-break-the-build
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmPtmXRxjPg9UCAkkNrU5wBqdiDjDK6QcoAY1W3fP29ux4/image.png
children: 2
votes: 122
payout: 21.341
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I've pushed a commit yesterday to https://github.com/steemit/steem/pull/3700 
However, I found out the local builds fail strangely on building secp256k1:

Here are some errors:

<blockquote>
 make -j2
Consolidate compiler generated dependencies of target equihash
[  1%] Built target project_secp256k1
[  1%] Built target equihash
make[2]: *** No rule to make target '../libraries/fc/vendor/secp256k1-zkp/.libs/libsecp256k1.a', needed by 'libraries/fc/CMakeFiles/secp256k1_build'.  Stop.
make[1]: *** [CMakeFiles/Makefile2:1563: libraries/fc/CMakeFiles/secp256k1_build.dir/all] Error 2
make[1]: *** Waiting for unfinished jobs....
Consolidate compiler generated dependencies of target rocksdb
[ 32%] Built target rocksdb
make: *** [Makefile:136: all] Error 2



cd src/project_secp256k1-build
root@7d103861a385:/usr/local/src/build/libraries/fc/vendor/secp256k1-zkp/src/project_secp256k1-build# make
/bin/bash ./config.status --recheck
running CONFIG_SHELL=/bin/bash /bin/bash /usr/local/src/libraries/fc/vendor/secp256k1-zkp/configure --prefix=/usr/local/src/build/libraries/fc/vendor/secp256k1-zkp --with-bignum=no --no-create --no-recursion
checking build system type... x86_64-pc-linux-gnu
checking host system type... x86_64-pc-linux-gnu
checking for a BSD-compatible install... /usr/bin/install -c
checking whether build environment is sane... yes
checking for a race-free mkdir -p... /usr/bin/mkdir -p
checking for gawk... no
checking for mawk... mawk
checking whether make sets $(MAKE)... yes
checking whether make supports nested variables... yes
configure: error: source directory already configured; run "make distclean" there first
make: *** [Makefile:711: config.status] Error 1
</blockquote>

I've carefully checked my changes and none of them seem related to this failure. 

![image.png](https://cdn.steemitimages.com/DQmPtmXRxjPg9UCAkkNrU5wBqdiDjDK6QcoAY1W3fP29ux4/image.png)

It seems related to the local cmake cache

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
