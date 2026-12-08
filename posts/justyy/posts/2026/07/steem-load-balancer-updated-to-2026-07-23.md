---
type: post
author: justyy
permlink: steem-load-balancer-updated-to-2026-07-23
title: 'Steem Load Balancer: Updated to 2026-07-23'
category: blog
tags: [blog, steem, steemit, steemlb, steemyy, version, upgrade, dev]
created: '2026-07-24T08:52:12Z'
updated: '2026-07-24T08:52:12Z'
url: /blog/@justyy/steem-load-balancer-updated-to-2026-07-23
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmeq9cx3UeqCvKrGbRVRcmh7eLJbjAozHwe8ZGZH5WeCrB/image.png
children: 1
votes: 166
payout: 13.83
---

> $ curl https://steem.justyy.com/version
{"version":"2026-07-23"}

> $ curl https://steem.justyy.com/metrics
# HELP steem_lb_requests_total Total proxied requests.
# TYPE steem_lb_requests_total counter
steem_lb_requests_total 125264
# HELP steem_lb_uptime_seconds Process uptime in seconds.
# TYPE steem_lb_uptime_seconds gauge
steem_lb_uptime_seconds 48091
# HELP steem_lb_max_jussi_number Highest jussi number observed across healthy nodes.
# TYPE steem_lb_max_jussi_number gauge
steem_lb_max_jussi_number 108076156
# HELP steem_lb_node_access_total Requests routed to each node.
# TYPE steem_lb_node_access_total counter
steem_lb_node_access_total{server="https://api.steemit.com"} 116444
steem_lb_node_access_total{server="https://api.justyy.com"} 7872
steem_lb_node_access_total{server="https://api2.justyy.com"} 948
# HELP steem_lb_node_error_total Forwarding errors per node (after retries).
# TYPE steem_lb_node_error_total counter
steem_lb_node_error_total{server="https://api.steemit.com"} 14730
steem_lb_node_error_total{server="https://api.justyy.com"} 1735
steem_lb_node_error_total{server="https://api2.justyy.com"} 3
# HELP steem_lb_node_not_chosen_total Times a node failed the health check and was not chosen.
# TYPE steem_lb_node_not_chosen_total counter
steem_lb_node_not_chosen_total{server="https://api.justyy.com"} 11850
steem_lb_node_not_chosen_total{server="https://api2.justyy.com"} 241
# HELP steem_lb_node_jussi_behind_total Times a node was rejected for lagging jussi number.
# TYPE steem_lb_node_jussi_behind_total counter
# HELP steem_lb_node_timed_out_total Times a node timed out during the health check.
# TYPE steem_lb_node_timed_out_total counter
steem_lb_node_timed_out_total{server="https://api2.justyy.com"} 94706
steem_lb_node_timed_out_total{server="https://api.steemit.com"} 187
steem_lb_node_timed_out_total{server="https://api.justyy.com"} 201
# HELP steem_lb_requests_per_second Requests per second over rolling windows.
# TYPE steem_lb_requests_per_second gauge
steem_lb_requests_per_second{window="1min"} 3.03
steem_lb_requests_per_second{window="5min"} 2.38
steem_lb_requests_per_second{window="15min"} 2.88
# HELP steem_lb_circuit_breaker_open Whether a node's circuit breaker is currently open (1) or closed (0).
# TYPE steem_lb_circuit_breaker_open gauge
steem_lb_circuit_breaker_open{server="https://api.steemit.com"} 0
steem_lb_circuit_breaker_open{server="https://api.justyy.com"} 0
steem_lb_circuit_breaker_open{server="https://api2.justyy.com"} 0

> $ curl https://steem.justyy.com/health
{"status":"OK","version":"2026-07-23","uptime":{"years":0,"months":0,"days":0,"hours":13,"minutes":21,"seconds":46},"uptime_seconds":48106,"total_requests":125295,"nodes":["https://api2.justyy.com","https://api.justyy.com","https://api.steemit.com"],"circuit_breaker":{"https://api.steemit.com":{"failures":0,"open":false},"https://api.justyy.com":{"failures":0,"open":false},"https://api2.justyy.com":{"failures":0,"open":false}},"timestamp":"2026-07-24T08:50:31.292Z"}


![image.png](https://cdn.steemitimages.com/DQmeq9cx3UeqCvKrGbRVRcmh7eLJbjAozHwe8ZGZH5WeCrB/image.png)


![image.png](https://cdn.steemitimages.com/DQmdnmEpK2oCxP5f1cHh3ghjYZoYtqVaRVivcG5rv5ej5J7/image.png)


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
