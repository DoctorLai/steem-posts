---
type: post
author: justyy
permlink: compute-the-account-voting-power-mana-for-accounts-on-steem-blockchain-using-javascript-nodejs-function
title: Compute the Account Voting Power (Mana) for Accounts on Steem Blockchain using Javascript/NodeJs Function
category: witness-category
tags: [witness-category, steem, steemit, programming, sct, steemdev, javascript, upmefund]
created: '2021-05-07T08:29:03Z'
updated: '2021-05-07T08:31:00Z'
url: /witness-category/@justyy/compute-the-account-voting-power-mana-for-accounts-on-steem-blockchain-using-javascript-nodejs-function
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2021/05/steem-blockchain-get-upvote-power.jpg
children: 6
votes: 92
payout: 64.032
---

Previously, we learn how to use Javascript/NodeJs function to compute the <a href="https://helloacm.com/javascript-nodejs-function-to-get-the-downvote-power-of-account-on-steem-blockchain/" title="Javascript (NodeJS) Function to Get the Downvote Power of Account on Steem Blockchain">real downvote mana/power</a> for accounts on steem blockchain via the steem.api.getAccounts API. Today, we are going to compute the upvote mana/power instead.

Computing the upvote mana/power for accounts on <a href="https://helloacm.com/how-to-get-blockchain-version-of-steem-rpc-node-using-javascript/" title="How to Get Blockchain Version of Steem RPC Node using Javascript?">Steem Blockchain</a> is a bit easier than the downvote power. We still need to apply the restored mana since users' last upvoting activity.

```
function getUpvotePower(id) {
    return new Promise((resolve, reject) =&gt; {
        steem.api.getAccounts([id], function(err, response) {
            if (err) reject(err);
            const secondsago = (new Date - new Date(response[0].last_vote_time + "Z")) / 1000;
            let vpow = response[0].voting_power + (10000 * secondsago / 432000);
            resolve(Math.min(vpow / 100, 100).toFixed(2));
        });          
    });
}

(async function() {
    const val = await getUpvotePower('justyy');
    log(val);
})();
```

<a href="https://helloacm.com/wp-content/uploads/2021/05/steem-blockchain-get-upvote-power.jpg"><img src="https://helloacm.com/wp-content/uploads/2021/05/steem-blockchain-get-upvote-power.jpg" alt="" width="873" height="631" class="alignnone size-full wp-image-118586" /></a>

Run this code on <a href="https://steemyy.com/steemjs/?s=function%20getUpvotePower(id)%20%7B%0A%20%20%20%20return%20new%20Promise((resolve%2C%20reject)%20%3D%3E%20%7B%0A%20%20%20%20%20%20%20%20steem.api.getAccounts(%5Bid%5D%2C%20function(err%2C%20response)%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20if%20(err)%20reject(err)%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20const%20secondsago%20%3D%20(new%20Date%20-%20new%20Date(response%5B0%5D.last_vote_time%20%2B%20%22Z%22))%20%2F%201000%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20let%20vpow%20%3D%20response%5B0%5D.voting_power%20%2B%20(10000%20*%20secondsago%20%2F%20432000)%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20resolve(Math.min(vpow%20%2F%20100%2C%20100).toFixed(2))%3B%0A%20%20%20%20%20%20%20%20%7D)%3B%20%20%20%20%20%20%20%20%20%20%0A%20%20%20%20%7D)%3B%0A%7D%0A%0A(async%20function()%20%7B%0A%20%20%20%20const%20val%20%3D%20await%20getUpvotePower(%27justyy%27)%3B%0A%20%20%20%20log(val)%3B%0A%7D)()%3B%0A%0A" target="_blank" rel="noopener">Steem JS Editor</a>.

Similarly, the function returns a promise so that you can use await in an <a href="https://helloacm.com/javascript-from-promises-to-async-await/" title="Javascript: From Promises to Async/Await">async</a> function.

To compute the downvote power/mana: <a href="https://helloacm.com/javascript-nodejs-function-to-get-the-downvote-power-of-account-on-steem-blockchain/" title="Javascript (NodeJS) Function to Get the Downvote Power of Account on Steem Blockchain">Javascript (NodeJS) Function to Get the Downvote Power of Account on Steem Blockchain</a>

Reposted to [Blog](https://helloacm.com/compute-the-account-voting-power-mana-for-accounts-on-steem-blockchain-using-javascript-nodejs-function/)


^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing &amp; Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap &amp; Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)
- [Online File/Video Merger](https://slowapi.com/merge-videos/)

#### Delegation Service
1. [Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
