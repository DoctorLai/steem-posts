---
type: post
author: justyy
permlink: javascript-nodejs-function-to-get-the-downvote-power-of-account-on-steem-blockchain
title: Javascript (NodeJS) Function to Get the Downvote Power of Account on Steem Blockchain
category: witness-category
tags: [witness-category, sct, witness, steemit, steem, programming, blog, upmefund]
created: '2021-05-06T13:27:15Z'
updated: '2021-05-06T13:27:15Z'
url: /witness-category/@justyy/javascript-nodejs-function-to-get-the-downvote-power-of-account-on-steem-blockchain
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2021/05/steem-blockchain-get-downvote-power.jpg
children: 2
votes: 70
payout: 53.655
---

Accounts on Steem <a href="https://helloacm.com/simple-blockchain-example-in-java/" title="Simple Blockchain Example in Java">Blockchain</a> have daily "Free" Downvote Power - which has 20% of the upvoting Mana. We can use the following Javascript/NodeJs function to calculate the downvote power.

We can access the "last" seen downvote mana and the <a href="https://helloacm.com/getting-a-list-of-old-files-in-a-directory-in-java-by-comparing-the-files-creation-time/" title="Getting a List of Old Files in a Directory in Java by Comparing the Files Creation Time">timestamp</a> in the getAccounts API - then we need to calculate the mana restored since the timestamp.

And by using <a href="https://helloacm.com/javascript-from-promises-to-async-await/" title="Javascript: From Promises to Async/Await">async/await</a>, you can await getting the downvote power in a function that is marked async.

```
function getDownvotePower(id) {
    return new Promise((resolve, reject) =&gt; {
        steem.api.getAccounts([id], function(err, response) {
            if (err) reject(err);
            const current_mana = response[0].voting_manabar.current_mana;
            const downvote_mana = response[0].downvote_manabar.current_mana;
            const downvote_last_update_time = response[0].downvote_manabar.last_update_time;
            const downvote_per = downvote_mana / (current_mana / (response[0].voting_power / 100) / 4);          
            const secondsago = (new Date - new Date(downvote_last_update_time * 1000)) / 1000;
            let vpow = downvote_per * 100 + (10000 * secondsago / 432000);
            resolve(Math.min(vpow / 100, 100).toFixed(2));
        });          
    });
}

// Sample Usage
(async function() {
    const val = await getDownvotePower('justyy');
    log(val);
})();
```

<a href="https://helloacm.com/wp-content/uploads/2021/05/steem-blockchain-get-downvote-power.jpg"><img src="https://helloacm.com/wp-content/uploads/2021/05/steem-blockchain-get-downvote-power.jpg" alt="" width="965" height="626" class="alignnone size-full wp-image-118557" /></a>

Run the code at <a href="https://steemyy.com/steemjs/?s=%2F%2F%20Press%20Ctrl%20%2B%20Enter%20to%20Evaluate%0A%2F%2F%20Press%20Alt%20%2B%20Backspace%20to%20Clear%20Console%0A%0Afunction%20getDownvotePower(id)%20%7B%0A%20%20%20%20return%20new%20Promise((resolve%2C%20reject)%20%3D%3E%20%7B%0A%20%20%20%20%20%20%20%20steem.api.getAccounts(%5Bid%5D%2C%20function(err%2C%20response)%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20if%20(err)%20reject(err)%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20const%20current_mana%20%3D%20response%5B0%5D.voting_manabar.current_mana%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20const%20downvote_mana%20%3D%20response%5B0%5D.downvote_manabar.current_mana%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20const%20downvote_last_update_time%20%3D%20response%5B0%5D.downvote_manabar.last_update_time%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20const%20downvote_per%20%3D%20downvote_mana%20%2F%20(current_mana%20%2F%20(response%5B0%5D.voting_power%20%2F%20100)%20%2F%204)%3B%20%20%20%20%20%20%20%20%20%20%0A%20%20%20%20%20%20%20%20%20%20%20%20const%20secondsago%20%3D%20(new%20Date%20-%20new%20Date(downvote_last_update_time%20*%201000))%20%2F%201000%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20let%20vpow%20%3D%20downvote_per%20*%20100%20%2B%20(10000%20*%20secondsago%20%2F%20432000)%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20resolve(Math.min(vpow%20%2F%20100%2C%20100).toFixed(2))%3B%0A%20%20%20%20%20%20%20%20%7D)%3B%20%20%20%20%20%20%20%20%20%20%0A%20%20%20%20%7D)%3B%0A%7D%0A%0A(async%20function()%20%7B%0A%20%20%20%20const%20val%20%3D%20await%20getDownvotePower(%27justyy%27)%3B%0A%20%20%20%20log(val)%3B%0A%7D)()%3B" rel="noopener" target="_blank">SteemJS Editor</a>.

Reposted to [Blog](https://helloacm.com/javascript-nodejs-function-to-get-the-downvote-power-of-account-on-steem-blockchain/)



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
