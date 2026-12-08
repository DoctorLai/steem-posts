---
type: post
author: justyy
permlink: use-jquery-migrate-helper-plugin-to-fix-the-classic-editor-errors-by-wordpress-5-5-update
title: Use jQuery Migrate Helper Plugin to Fix the Classic Editor Errors by WordPress 5.5 Update
category: wordpress
tags: [wordpress, wherein, wherein-daka, whalepower, upmefund, palnet, blog, software]
created: '2020-08-13T14:31:00Z'
updated: '2020-08-13T14:31:00Z'
url: /wordpress/@justyy/use-jquery-migrate-helper-plugin-to-fix-the-classic-editor-errors-by-wordpress-5-5-update
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/08/wordpress-5.5.jpg
children: 7
votes: 94
payout: 16.704
---

Recent Update to <a href="https://helloacm.com/the-best-instagram-feed-wordpress-plugins-to-use/" title="The Best Instagram Feed WordPress Plugins to Use">Wordpress</a> 5.5 breaks the Classic Editor: The Add Media button is not working anymore. And the buttons in the navigation (Bold, Italics, Quotes...) are missing. Apart from the Classic Editor, many plugins are not working as well. The Wordpress is in a very weird state.

[caption id="attachment_91325" align="alignnone" width="1016"]<a href="https://helloacm.com/wp-content/uploads/2020/08/wordpress-5.5.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/08/wordpress-5.5.jpg" alt="wordpress-5.5" width="1016" height="717" class="size-full wp-image-91325" /></a> wordpress-5.5[/caption]

The problem is that the at WP5.5, the jquery-migrate is not enabled by default, thus breaking some plugins and themes. The temporarly workaround is to install the <a href="https://wordpress.org/plugins/enable-jquery-migrate-helper/" rel="noopener nofollow noreferrer" target="_blank">jQuery Migrate Helper</a> plugin for wordpress. Make sure the cache is refreshed and also a Ctrl + F5 should force a refresh in the browser.

You will see some warnings in the Wordpress Administration Site:

<blockquote>
jQuery Migrate Helper — Warnings encountered
This page generated the following warnings:

https://helloacm.com/wp-content/plugins/gd-star-rating/js/rating/rating-editors.js:8:45): jQuery.browser is deprecated
Please make sure you are using the latest version of all of your plugins, and your theme. If you are, you may want to ask the developers of the code mentioned in the warnings for an update.
</blockquote>

It is also a good advice to promote the WP version upgrade gradually, at several stages. For example, you can first test the new updates in a pre-production environment before fully upgrading the production website.

Reposted to [Blog](https://helloacm.com/use-jquery-migrate-helper-plugin-to-fix-the-classic-editor-errors-by-wordpress-5-5-update/)

<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
