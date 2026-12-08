---
type: post
author: justyy
permlink: wordpress-how-to-output-full-text-in-the-feed
title: 'Wordpress: How to Output Full Text in the Feed?'
category: blog
tags: [blog, wordpress, tech, dev]
created: '2025-12-01T20:30:45Z'
updated: '2025-12-01T20:30:45Z'
url: /blog/@justyy/wordpress-how-to-output-full-text-in-the-feed
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2025/12/wordpress-output-full-text-feed.jpg
children: 1
votes: 150
payout: 20.518
---

In <a href="https://helloacm.com/php7-x-is-deprecated-by-wordpress-why-you-should-upgrade-to-php8-x/" title="PHP7.x is deprecated by WordPress: Why You Should Upgrade to PHP8.x?">WordPress</a>, whether the /feed (RSS feed) outputs full text or just an excerpt is controlled in Settings → Reading, and can also be customized via code or plugins. Here's a step-by-step guide:

<h3>Change via WordPress Settings</h3>
<ol>
<li>Go to WordPress Admin → Settings → Reading.</li>
<li>Look for “For each article in a feed, show”.</li>
<li>You’ll see two options: Full text and Summary</li>
<li>Select Full text to ensure /feed outputs the full post content.</li>
<li>Click Save Changes.</li>
</ol>

[caption id="attachment_157659" align="alignnone" width="961"]<a href="https://helloacm.com/wordpress-how-to-output-full-text-in-the-feed/wordpress-output-full-text-feed/" rel="attachment wp-att-157659"><img src="https://helloacm.com/wp-content/uploads/2025/12/wordpress-output-full-text-feed.jpg" alt="Wordpress - Change to Output Full Text in Admin - Settings - Reading" width="961" height="762" class="size-full wp-image-157659" /></a> Wordpress - Change to Output Full Text in Admin - Settings - Reading[/caption]

This setting affects the default WordPress RSS feed (/feed).

<h3>Change via Theme (if settings not respected)</h3>
Some themes override feed output. To force full content:

Open your theme’s functions.php.

Add the following <a href="https://helloacm.com/php-code-to-redirect-with-302-and-a-referer/" title="PHP Code to Redirect with 302 and a Referer">PHP code</a>.
<pre lang=php>
// Force RSS feed to show full content
function my_full_feed_content($content) {
    return get_the_content();
}

add_filter('the_excerpt_rss', 'my_full_feed_content');
add_filter('the_content_feed', 'my_full_feed_content');
</pre>

This ensures both RSS excerpts and content feeds use full post content.

<h3>Change via Plugins</h3>
If you prefer not to touch code: Plugins like “RSS Feed Control” or “WP RSS Aggregator” let you customize feed content length, full text, and formatting.


<h4>Wordpress is King!</h4>
<ul>
<li><a href="https://helloacm.com/wordpress-how-to-output-full-text-in-the-feed/" title="Wordpress: How to Output Full Text in the Feed?">Wordpress: How to Output Full Text in the Feed?</a></li>
<li><a href="https://helloacm.com/how-to-add-adsense-ads-to-bbpress-forum/" title="How to Add Adsense Ads to bbPress Forum?">How to Add Adsense Ads to bbPress Forum?</a></li>
<li><a href="https://helloacm.com/adding-two-short-code-functions-to-wordpress-top-posts-by-number-of-comments-and-top-posts-by-ratings/" title="Adding Two Short Code Functions to Wordpress: Top Posts By Number of Comments and Top Posts by Ratings">Adding Two Short Code Functions to Wordpress: Top Posts By Number of Comments and Top Posts by Ratings</a></li>
<li><a href="https://helloacm.com/adding-a-short-code-function-to-include-any-php-or-html-files-in-the-wordpress-posts-or-pages/" title="Adding a Short Code Function to Include Any PHP or HTML Files in the WordPress Posts or Pages">Adding a Short Code Function to Include Any PHP or HTML Files in the WordPress Posts or Pages</a></li>
<li><a href="https://helloacm.com/free-wordpress-t-shirt-by-submitting-a-bug-report/" title="Free Wordpress T-Shirt by Submitting a Bug Report">Free Wordpress T-Shirt by Submitting a Bug Report</a></li>
<li><a href="https://helloacm.com/5-things-to-look-for-in-a-wordpress-hosting-provider/" title="5 Things to Look For in a WordPress Hosting Provider">5 Things to Look For in a WordPress Hosting Provider</a></li>
<li><a href="https://helloacm.com/using-the-regular-expression-to-replace-external-links-in-wordpress-for-seo-purposes/" title="Using the Regular Expression to Replace External Links in Wordpress for SEO purposes">Using the Regular Expression to Replace External Links in Wordpress for SEO purposes</a></li>
<li><a href="https://helloacm.com/how-to-add-a-shortcode-to-include-a-php-file-in-wordpress/" title="How to Add a ShortCode to Include a PHP File in Wordpress?">How to Add a ShortCode to Include a PHP File in Wordpress?</a></li>
</ul>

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
