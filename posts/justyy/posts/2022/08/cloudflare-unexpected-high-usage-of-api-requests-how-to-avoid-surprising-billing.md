---
type: post
author: justyy
permlink: cloudflare-unexpected-high-usage-of-api-requests-how-to-avoid-surprising-billing
title: Cloudflare Unexpected High Usage of API Requests - How to Avoid Surprising Billing?
category: cloudflare
tags: [cloudflare, api, blog]
created: '2022-08-25T19:29:21Z'
updated: '2022-08-25T19:29:21Z'
url: /cloudflare/@justyy/cloudflare-unexpected-high-usage-of-api-requests-how-to-avoid-surprising-billing
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2022/08/cloudflare-worker-bundled-requests-100M.jpg
children: 0
votes: 121
payout: 29.554
---

I was a bit surprised to see the billing spikes this month for <a href="https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/" title="Tutorial: How to Set Up a API Load Balancer by Using CloudFlare Worker?">CloudFlare Worker</a>. As one of the "Free" API has a huge number of requests.

<a href="https://helloacm.com/wp-content/uploads/2022/08/cloudflare-worker-bundled-requests-100M.jpg"><img src="https://helloacm.com/wp-content/uploads/2022/08/cloudflare-worker-bundled-requests-100M.jpg" alt="Surprising CloudFlare Worker Billing" width="615" height="92" class="size-full wp-image-150895" /></a> 

Everything comes at a price. The <a href="https://helloacm.com/using-cloudflare-worker-serverless-technology-to-deploy-a-load-balancer-rpc-node-for-steem-blockchain/" title="Using CloudFlare Worker Serverless Technology to Deploy a Load Balancer (RPC Node) for Steem Blockchain">CloudFlare worker</a> has the following pricing plans:

<a href="https://helloacm.com/wp-content/uploads/2022/08/cloudflare-worker-pricing-plans.jpg"><img src="https://helloacm.com/wp-content/uploads/2022/08/cloudflare-worker-pricing-plans.jpg" alt="CloudFlare Worker Pricing Plan" width="640" height="407" class="size-full wp-image-150896" /></a>

I contacted the CloudFlare's Technical/Billing Team, and they provide me the details of Usage:

<a href="https://helloacm.com/wp-content/uploads/2022/08/cloudflare-usage-details-worker.jpg"><img src="https://helloacm.com/wp-content/uploads/2022/08/cloudflare-usage-details-worker.jpg" alt="Cloudflare Worker Usage Details" width="640" height="444" class="size-full wp-image-150897" /></a>

And they added:

<blockquote>
Workers Usage Review

We have reviewed your account records as well as the respective Workers charges linked to the usage period of 07/25/2022 - 08/24/2022.

When doing so, we are pulling the data for the usage period in a different system from the one that was used to collect data for invoice CFUSA5139857, which was issued on August 25th, 2022. We then pull the data and compare against the one on your invoice.

We consider what you have been invoiced correctly if:

The second data set shows the same usage amount as the data set you were invoiced for,
The second data set shows a usage amount that is slightly above the usage amount in the data set you were invoiced for,
The second data set shows a usage amount that is slightly below the usage amount in the data set you were invoiced for.
We consider that you have been invoiced incorrectly if:

The second data set shows a usage amount that is a lot or more than just slightly above the usage amount in the data set you were invoiced for;
The second data set shows a usage amount that is a lot or more than just slightly below the usage amount in the data set you were invoiced for.
Result:

The second data set shows the exact usage amount as the data set your invoice is based on.

Invoiced Usage Amount:106,342,195
Invoiced Usage Charge:$48.00

Second Data Set Usage Amount:106,342,195
Second Date Set Usage Charge:$48.00
</blockquote>

Then after an investigation - we can find out the number of requests and subsequent requests for the last 30 days for each worker, I have to disable the "Free-tier" of one of my API.

I even renamed the API so that no more surprise.

<h3>Avoid Billing Surprise of CloudFlare Worker</h3>
Unfortunately, CloudFlare does not provide a Usage Cap on Paid Worker Plan, but here are things we can do to avoid a billing surprise:

<ul>
<li>Require <a href="https://helloacm.com/how-to-ssh-to-remote-host-using-the-priviate-public-keys-authentication/" title="How to SSH to Remote Host using the Priviate/Public Keys Authentication?">Authentication</a> e.g. Bearer Token, for your CloudFlare Worker</li>
<li><a href="https://helloacm.com/easy-rate-limit-in-php-using-simple-strategy-an-api-example/" title="Easy Rate Limit in PHP using Simple Strategy – An API Example">Rate Limit</a> Your CloudFlare Worker</li>
<li>Disallow the Bots Access</li>
<li>set up billing usage notification email to report when the number of requests exceeds a threshold.</li>
<li>downgrade to Free Tier for free APIs. Free Tiers have a daily 100K requests and won't charge you if there is a spike. The APIs will get status code 1000+ to reflect the rate limited.</li>
<li>avoid exposing the API endpoint unless you have to (providing public APIs)</li>
</ul>

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to Blog: [Cloudflare Unexpected High Usage of API Requests - How to Avoid Surprising Billing?](https://helloacm.com/cloudflare-unexpected-high-usage-of-api-requests-how-to-avoid-surprising-billing/)

^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
- [Steem Blockchain Tools](https://steemyy.com)
- [Free Cryptos API](https://steemit.com/witness-category/@justyy/serverless-api-to-query-the-cryptos-and-fiat)
- [VPS Database](https://anothervps.com/vps-database/)
- [Computing Technology Blog](https://helloacm.com)
- [A few useless tools](https://helloacm.com/tools/)
- [And some other online software/tools](https://steakovercooked.com/Software.Home)
- [Merge Files/Videos](https://slowapi.com/merge-videos/)
- [LOGO Turtle Programming Chrome Extension](https://chrome.google.com/webstore/detail/logo-turtle-graphics/dcoeaobaokbccdcnadncifmconllpihp)
- [Teaching Kids Programming - Youtube Channel](https://www.youtube.com/channel/UCK2ugmUOoYne1qQfSAph4nQ?view_as=subscriber) and [All Contents](https://github.com/DoctorLai/Teaching-Kids-Programming/blob/main/README.md)

#### Delegation Service
[Voting Power Considered in Voting Schema](https://steemit.com/blog/@justyy/voting-power-considered-in-voting-schema) and [Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amount=10000)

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
