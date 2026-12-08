---
type: comment
author: justyy
permlink: sumefi
parent_author: kafio
parent_permlink: sum9er
root_author: kafio
root_permlink: steem-data-analysis-who-withdraws-rewards-vs-builds-sp
root_title: 'Steem Data Analysis: Who Withdraws Rewards vs Builds SP?'
depth: 3
category: hive-151113
created: '2025-04-12T19:35:42Z'
updated: '2025-04-12T19:35:42Z'
url: /hive-151113/@kafio/steem-data-analysis-who-withdraws-rewards-vs-builds-sp#@justyy/sumefi
app: steemit/0.2
children: 1
votes: 1
payout: 0.026
---

There seems a difference:

> curl -s --data '{"jsonrpc":"2.0", "method":"condenser_api.get_account_count", "params":[], "id":1}' https://api.steemit.com/
{"id":1,"jsonrpc":"2.0","result":3657272}


>  curl -s --data '{"jsonrpc":"2.0", "method":"condenser_api.get_account_count", "params":[], "id":1}' https://api.justyy.com
{"jsonrpc":"2.0","result":1931768,"id":1}
