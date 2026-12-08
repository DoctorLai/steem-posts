---
type: post
author: justyy
permlink: proposal-progress-the-main-branch-is-broken
title: 'Proposal Progress: The Main Branch is Broken'
category: hive-102132
tags: [hive-102132, witness-category, steem, steemit, steemitdev, steemtools, steemd, witness]
created: '2025-06-01T19:03:24Z'
updated: '2025-06-01T19:03:24Z'
url: /hive-102132/@justyy/proposal-progress-the-main-branch-is-broken
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeU1MnPvB3myMkx8X2ZN6JYPEMNFWr2ec3q52YwKP5bLg/image.png
children: 1
votes: 139
payout: 22.988
---

Thanks for all the supporters for [Proposal: Fixing Steemd Build Dependencies in the Latest OS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)

## Progress Update
I thought it might be related to my changes that break the tests - however, I switched back to "main" branch, fixing a few small things in the [Dockerfile.New](https://github.com/steemit/steem/blob/main/Dockerfile.new) and it breaks:



![image.png](https://cdn.steemitimages.com/DQmeU1MnPvB3myMkx8X2ZN6JYPEMNFWr2ec3q52YwKP5bLg/image.png)

<blockquote>
-- Installing: /usr/local/steemd/lib/libtransaction_status_plugin.a
-- Installing: /usr/local/steemd/lib/libwebserver_plugin.a
-- Installing: /usr/local/steemd/lib/libwitness_plugin.a
-- Installing: /usr/local/steemd/lib/libsteem_plugins.a
-- Installing: /usr/local/steemd/lib/libsteem_wallet.a
-- Installing: /usr/local/steemd/include/steem/wallet/api_documentation.hpp
-- Installing: /usr/local/steemd/include/steem/wallet/reflect_util.hpp
-- Installing: /usr/local/steemd/include/steem/wallet/remote_node_api.hpp
-- Installing: /usr/local/steemd/include/steem/wallet/wallet.hpp
-- Installing: /usr/local/steemd/bin/cli_wallet
-- Installing: /usr/local/steemd/bin/steemd
-- Installing: /usr/local/steemd/bin/js_operation_serializer
-- Installing: /usr/local/steemd/bin/size_checker
-- Installing: /usr/local/steemd/bin/get_dev_key
-- Installing: /usr/local/steemd/bin/sign_digest
-- Installing: /usr/local/steemd/bin/sign_transaction
-- Installing: /usr/local/steemd/bin/serialize_set_properties
-- Installing: /usr/local/steemd/bin/inflation_model
-- Installing: /usr/local/steemd/bin/dump_steem_schema
-- Installing: /usr/local/steemd/bin/schema_test
-- Installing: /usr/local/steemd/bin/test_block_log
-- Installing: /usr/local/steemd/bin/test_fixed_string
-- Installing: /usr/local/steemd/bin/test_sqrt
 ---> Removed intermediate container aec5b9ad1d5f
 ---> 027cded4c3e5
Step 19/38 : RUN if [ "${UNIT_TEST}" = "ON" ] ; then         cd tests &&         ctest -j$(nproc) --output-on-failure &&         ./chain_test -t basic_tests/curation_weight_test &&         cd .. &&         ./programs/util/test_fixed_string;     fi
 ---> Running in 41903d356861
Test project /usr/local/src/tests
No tests were found!!!
/bin/sh: 1: ./chain_test: not found
The command '/bin/sh -c if [ "${UNIT_TEST}" = "ON" ] ; then         cd tests &&         ctest -j$(nproc) --output-on-failure &&         ./chain_test -t basic_tests/curation_weight_test &&         cd .. &&         ./programs/util/test_fixed_string;     fi' returned a non-zero code: 127
~/steem$ docker build -t steem -f Dockerfile.new .
</blockquote>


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
