---
type: post
author: justyy
permlink: rentsp-update-show-the-available-steem-power-to-rent
title: 'RentSp Update: Show the Available Steem Power to Rent'
category: hive-102132
tags: [hive-102132, witness-category, witness, steem, steemit, steemitdev, programming, lease]
created: '2024-08-06T20:51:54Z'
updated: '2024-08-06T20:51:54Z'
url: /hive-102132/@justyy/rentsp-update-show-the-available-steem-power-to-rent
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmf5oq6aXCEJuFeNPhyvD4YvrUkBmQ4jnX2vCsZXUZRy4X/image.png
children: 1
votes: 120
payout: 37.549
---

I have added the following information in the [RentSP](https://steemyy.com/rent-sp.php)

![image.png](https://cdn.steemitimages.com/DQmf5oq6aXCEJuFeNPhyvD4YvrUkBmQ4jnX2vCsZXUZRy4X/image.png)

Here is the code:
```js
                steem.api.getAccounts(["justyy"], function (err, result) {
                    if (err || (!result)) {
                        return;
                    }
                    result = result[0];

                    steem.api.getDynamicGlobalProperties(function (err, result1) {
                        var vesting_shares, delegated_vesting_shares, received_vesting_shares, total_vesting_shares, total_vesting_fund_steem = null;
                        total_vesting_shares = result1.total_vesting_shares;
                        total_vesting_fund = result1.total_vesting_fund_steem;
                        vesting_shares = result.vesting_shares;
                        delegated_vesting_shares = result.delegated_vesting_shares;
                        received_vesting_shares = result.received_vesting_shares;
                        var steem_power = steem.formatter.vestToSteem(vesting_shares, total_vesting_shares, total_vesting_fund).toFixed(3);
                        var delegated_steem_power = steem.formatter.vestToSteem((received_vesting_shares.split(' ')[0] - delegated_vesting_shares.split(' ')[0]) + ' VESTS', total_vesting_shares, total_vesting_fund).toFixed(3);

                        var delegated_steem_powerPlus = steem.formatter.vestToSteem(received_vesting_shares, total_vesting_shares, total_vesting_fund).toFixed(3);
                        var delegated_steem_powerMinus = steem.formatter.vestToSteem(delegated_vesting_shares, total_vesting_shares, total_vesting_fund).toFixed(3);

                        var powerdown_minus = steem.formatter.vestToSteem(result.vesting_withdraw_rate, total_vesting_shares, total_vesting_fund).toFixed(3);

                        var cur = $("#output").val();
                        var s = "Total Steem Power For Rent/Lease: " + steem_power + " SP\n";
                        s += "Rented: " + delegated_steem_powerMinus + " SP\n";
                        s += "Power Down: " + powerdown_minus + " SP\n";
                        s += "Available For Rent: " + (steem_power - powerdown_minus - delegated_steem_powerMinus).toFixed(3) + " SP\n";
                        $("#output").val(cur + "\n" + s);   
                    });           
                }); 
```



![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!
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
