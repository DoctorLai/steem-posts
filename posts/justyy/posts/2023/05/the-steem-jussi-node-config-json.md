---
type: post
author: justyy
permlink: the-steem-jussi-node-config-json
title: The STEEM Jussi Node Config.json
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, jussi, node, config, steemit]
created: '2023-05-16T10:17:48Z'
updated: '2023-05-16T10:17:48Z'
url: /hive-102132/@justyy/the-steem-jussi-node-config-json
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 3
votes: 761
payout: 28.818
---

Here is the `config.json` that I use for the node https://api.justyy.com  and https://api.steemyy.com
Remember to:
1. replace your node IP
2. replace your hivemind ip/url for e.g. bridge API


```json
{
	"limits": {
		"accounts_blacklist": []
	},
	"upstreams": [{
			"name": "steemd",
			"translate_to_appbase": true,
			"urls": [
				[
					"steemd",
					"<replace with your server ip>  "
				]
			],
			"ttls": [
				[
					"steemd",
					3
				]
			],
			"timeouts": [
				[
					"steemd",
					3
				]
			]
		},
		{
			"name": "appbase",
			"urls": [
				[
					"appbase",
					"<replace with your server ip>  "
				],
				[
					"appbase.condenser_api",
					"<replace with your server ip>  "
				],
				[
					"appbase.account_by_key_api",
					"<replace with your server ip>  "
				],
				[
					"appbase.database_api",
					"<replace with your server ip>  "
				],
				[
					"appbase.reputation_api",
					"<replace with your server ip>  "
				],
				[
					"appbase.block_api",
					"<replace with your server ip>  "
				],
				[
					"appbase.rc_api",
					"<replace with your server ip>  "
				],
				[
					"appbase.network_broadcast_api",
					"<replace with your server ip>  "
				],
				[
					"appbase.market_history_ap",
					"<replace with your server ip>  "
				],
				[
					"appbase.account_history_api",
					"https://api.steemit.com"
				],
				[
					"appbase.overseer",
					"https://api.steemit.com"
				],
				[
					"appbase.transaction_status_api",
					"https://api.steemit.com"
				],
				[
					"appbase.rewards_api,",
					"https://api.steemit.com"
				],
				[
					"appbase.witness_api,",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_blog",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_state",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_follow_count",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_followers",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_following",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_account_history",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_ops_in_block",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_followers",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_following",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_followers_by_page",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_following_by_page",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_follow_count",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_trending",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_hot",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_promoted",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_created",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_blog",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_feed",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_comments",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_replies_by_last_update",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_trending_tags",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_discussions_by_author_before_date",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_post_discussions_by_payout",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_comment_discussions_by_payout",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_blog",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_blog_entries",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_account_votes",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_state.params=['/proposals']",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_state.params=['/witnesses']",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_state.params=['/witnesses']",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_state.params=['/~witnesses']",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_state.params=['~witnesses']",
					"https://api.steemit.com"
				],
				[
					"appbase.condenser_api.get_state",
					"https://api.steemit.com"
				],
				[
					"appbase.follow_api",
					"https://api.steemit.com"
				],
				[
					"appbase.tags_api",
					"https://api.steemit.com"
				]
			],
			"ttls": [
				[
					"appbase",
					3
				],
				[
					"appbase.login_api",
					-1
				],
				[
					"appbase.network_broadcast_api",
					-1
				],
				[
					"appbase.follow_api",
					10
				],
				[
					"appbase.market_history_api",
					1
				],
				[
					"appbase.condenser_api",
					3
				],
				[
					"appbase.condenser_api.get_block",
					-2
				],
				[
					"appbase.condenser_api.get_block_header",
					-2
				],
				[
					"appbase.condenser_api.get_content",
					1
				],
				[
					"appbase.condenser_api.get_state",
					1
				],
				[
					"appbase.condenser_api.get_state.params=['/trending']",
					30
				],
				[
					"appbase.condenser_api.get_state.params=['trending']",
					30
				],
				[
					"appbase.condenser_api.get_state.params=['/hot']",
					30
				],
				[
					"appbase.condenser_api.get_state.params=['/welcome']",
					30
				],
				[
					"appbase.condenser_api.get_state.params=['/promoted']",
					30
				],
				[
					"appbase.condenser_api.get_state.params=['/created']",
					10
				],
				[
					"appbase.condenser_api.get_dynamic_global_properties",
					1
				]
			],
			"timeouts": [
				[
					"appbase",
					3
				],
				[
					"appbase.network_broadcast_api",
					0
				],
				[
					"appbase.chain_api.push_block",
					0
				],
				[
					"appbase.chain_api.push_transaction",
					0
				],
				[
					"appbase.condenser_api.broadcast_block",
					0
				],
				[
					"appbase.condenser_api.broadcast_transaction",
					0
				],
				[
					"appbase.condenser_api.broadcast_transaction_synchronous",
					0
				],
				[
					"appbase.condenser_api.get_account_votes",
					20
				],
				[
					"appbase.condenser_api.get_ops_in_block.params=[2889020,false]",
					20
				],
				[
					"appbase.account_history_api.get_ops_in_block.params={\"block_num\":2889020,\"only_virtual\":false}",
					20
				]
			]
		},
		{
			"name": "overseer",
			"urls": [
				[
					"overseer",
					"https://overseer.steemit.com"
				]
			],
			"ttls": [
				[
					"overseer",
					-1
				]
			],
			"timeouts": [
				[
					"overseer",
					5
				]
			]
		},
		{
			"name": "bridge",
			"urls": [
				[
					"bridge",
					"https://api.steemit.com"
				]
			],
			"ttls": [
				[
					"bridge",
					-1
				]
			],
			"timeouts": [
				[
					"bridge",
					30
				]
			]
		},
		{
			"name": "hive",
			"urls": [
				[
					"hive",
					"<replace with your hivemind>"
				]
			],
			"ttls": [
				[
					"hive",
					-1
				]
			],
			"timeouts": [
				[
					"hive",
					30
				]
			]
		}
	]
}
```

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
