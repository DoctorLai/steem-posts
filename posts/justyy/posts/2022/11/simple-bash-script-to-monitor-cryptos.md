---
type: post
author: justyy
permlink: simple-bash-script-to-monitor-cryptos
title: Simple BASH Script to Monitor Cryptos
category: crypto
tags: [crypto, cryptocurrency, bitcoin, bash, programming]
created: '2022-11-09T22:21:12Z'
updated: '2022-11-09T22:39:48Z'
url: /crypto/@justyy/simple-bash-script-to-monitor-cryptos
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2022/11/ticker-crypto-bash.jpg
children: 0
votes: 171
payout: 29.525
---

With the Crypto Price Lookup API and the JSON jq tool, we can make a simple bash script to query crypto prices such as <a href="https://helloacm.com/do-you-believe-in-bitcoins-or-other-cryptocurrencies/" title="Do you believe in Bitcoins (or other Cryptocurrencies)?">bitcoins</a>, <a href="https://helloacm.com/tron-blockchain-javascript-nodejs-function-to-get-the-frozen-balance-staked-trx-for-energy-and-bandwidth/" title="Tron Blockchain: Javascript (NodeJs) Function to Get the Frozen Balance (Staked TRX) for Energy and Bandwidth">TRON</a>, <a href="https://helloacm.com/javascript-nodejs-function-to-check-if-a-witness-has-been-voted-by-or-proxied-by-on-steem-blockchain/" title="Javascript (NodeJS) Function to Check if a Witness Has been Voted by or Proxied By on Steem Blockchain">steem</a>:

```bash
#!/bin/bash
# filename: ticker

check_json=$(echo "{ }" | jq)
if [ "$check_json" != "{}" ]; then
        echo "jq not installed"
        exit 1
fi

if [ "$1" == "" ]; then
        echo "e.g. ./$0 steem usd"
fi

API="https://price.justyy.workers.dev/query/"

curl -s -X POST -d "$*" $API | jq .result[0]
```

Example usages:

```
$ ./ticker btc
"1 BTC = 15657.051999999998 USD"
$ ./ticker eth
"1 ETH = 1107.6736666666666 USD"
$ ./ticker btc gbp
"1 btc = 13765.275 gbp"
$ ./ticker 2 btc eur
"2 btc = 31593.86 eur"
$ ./ticker 2 btc eth
"2 btc = 28.362718608445565 eth"
$ ./ticker btc 2 eth
"0.141076979417348 btc = 2 eth"
```

https://helloacm.com/wp-content/uploads/2022/11/ticker-crypto-bash.jpg

The BASH sends a simple API request and parse the JSON response via the <a href="https://helloacm.com/how-to-read-parameters-from-a-json-file-in-bash-script/" title="How to Read Parameters from a JSON File in BASH Script?">jq</a> which will need to be installed via <em>apt install jq</em>.

We can monitor a command by using the <b>watch</b> command (parameter -n gives the interval to run the command), and we have the following tailored script so that we can query multiple coins re multiple fiat currencies at the same time:

```bash
#!/bin/bash
# filename: coin

check_json=$(echo "{ }" | jq)
if [ "$check_json" != "{}" ]; then
        echo "jq not installed"
        exit 1
fi

if [ "$1" == "" ]; then
        echo "e.g $0 btc"
        exit 2
fi

API="https://price.justyy.workers.dev/query/"
for i in $*; do
        for j in USD GBP EUR CNY; do
                ticker=$(curl -s -X POST -d "$i $j" $API | jq .result[0] | awk '{printf "%.3f", $4;}')
                echo "1 $i = $ticker $j"
        done
        echo -------------------------
done
```

Example usage:

<pre lang=bash>
# every 60 seconds
$ watch -n 60 ./coin BTC ETH STEEM TRX
</pre>

Note that the <a href="https://helloacm.com/london-cryptocurrency-show-steem-is-the-no-1-blockchain-in-the-world/" title="London CryptoCurrency Show – Steem is the NO.1 Blockchain in the world!">Cryptos</a> are volatile and do know how to manage your risks!

https://helloacm.com/wp-content/uploads/2022/11/monitor-crypto-prices.jpg

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

<hr/>

Reposted to [Blog](https://helloacm.com/bash-script-to-query-and-monitor-the-crypto-prices-exchange-rate-to-fiat/)
## [Steem](https://steemyy.com) to the Moon!
