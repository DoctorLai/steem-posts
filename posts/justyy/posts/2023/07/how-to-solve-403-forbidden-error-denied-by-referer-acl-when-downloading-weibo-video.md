---
type: post
author: justyy
permlink: how-to-solve-403-forbidden-error-denied-by-referer-acl-when-downloading-weibo-video
title: How to Solve 403 Forbidden Error (Denied by Referer ACL) when Downloading Weibo Video?
category: blog
tags: [blog, video, download]
created: '2023-07-16T12:05:12Z'
updated: '2023-07-16T12:05:12Z'
url: /blog/@justyy/how-to-solve-403-forbidden-error-denied-by-referer-acl-when-downloading-weibo-video
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 4
votes: 786
payout: 28.067
---

<h3>Parse Video URL: Denied by Referer ACL</h3>
<a href="https://weibomiaopai.com/online-video-downloader/weibo" rel="noopener" target="_blank">The Weibo Video Downloader</a> may give you a original Video URL - but when you open it, it will show the following:

<pre>
ERROR: ACCESS DENIED
403 Forbidden - You don't have permission to access the URL on this server. 
denied by Referer ACL
Powered by Tengine
CDN Request Id: 4f85b09916894965379787892e
</pre>

<h3>Why 403 Denied by Referer ACL (Access Denied)?</h3>
This is due to hotlink protection (reduce number of requests, thus saving server's workload) by Tencent or Alibaba Cloud - basically it checks for a speific "Referer" value in the HTTP Request Header. It is not easily (or simply not possible) to modify the HTTP Referer when visiting a external static resources (video or images), however, there is a workaround to bypass this security check using server code (see this PHP: <a href="https://helloacm.com/php-code-to-redirect-with-302-and-a-referer/" title="PHP Code to Redirect with 302 and a Referer">PHP Code to Redirect with 302 and a Referer</a>).

<h3>How to Resolve 403 Denied by Referer ACL Error?</h3>
And here is how you can solve the 403 Forbidden Error, redirect the origin link and add the Referer. Then paste the link in the new tab - see following video for the instructions.

[video width="1744" height="1174" mp4="https://helloacm.com/wp-content/uploads/2023/07/how-to-solve-403-denied-by-acl-video-download-error.mp4"][/video]

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Blog: <a href="https://helloacm.com/how-to-solve-403-forbidden-error-denied-by-referer-acl-when-downloading-weibo-video/">How to Solve 403 Forbidden Error (Denied by Referer ACL) when Downloading Weibo Video?</a>

<h3>Relevant Video Download Posts</h3>
Here are some posts that relate to download videos (parser):

<ul>
<li><a target=_blank href="https://slowapi.com/how-to-download-and-merge-video-segements/" title="How to Download Any Videos in Chrome Browser and Merge Video Segments?">How to Download Any Videos in Chrome Browser and Merge Video Segments?</a></li>
<li><a href="https://helloacm.com/how-to-solve-403-forbidden-error-denied-by-referer-acl-when-downloading-weibo-video/" title="How to Solve 403 Forbidden Error (Denied by Referer ACL) when Downloading Weibo Video?">How to Solve 403 Forbidden Error (Denied by Referer ACL) when Downloading Weibo Video?</a></li>
<li><a href="https://helloacm.com/videodownloader-update-new-ui-d-tube-and-steemit-video-url-parser-code-refactoring/">VideoDownloader Update: New UI, d.tube and steemit video URL parser, code refactoring!</a></li>
<li><a href="https://helloacm.com/videodownloader-update-vip-feature-of-server-video-parser/">VideoDownloader Update: VIP Feature of Server Video Parser</a></li>
<li><a href="https://helloacm.com/how-to-download-tumblr-video-with-php-script-chrome-extensions-online-tool/">How to Download Tumblr Posts?</a></li>
<li><a href="https://helloacm.com/a-home-made-video-download-helper-client-server/">A Home-made Video Download Helper (Client + Server)</a></li>
<li><a href="https://helloacm.com/the-simple-video-m3u8-downloaderparser-in-php-javascript/">The Simple Video .m3u8 Downloader/Parser in PHP and Javascript</a></li>
<li><a href="https://helloacm.com/how-to-download-instagram-videos-using-php-and-javascript/">How to Download Instagram Videos using PHP and Javascript?</a></li>
<li><a href="https://helloacm.com/how-to-download-video-via-workflow/">How to Download Video via Workflow APP?</a></li>
<li><a href="https://helloacm.com/how-to-download-video-from-ted-com-in-javascript/">The TED Video Downloader</a></li>
<li><a href="https://helloacm.com/adding-image-download-list-to-the-popular-videodownloadhelper-chrome-extension/">Adding `Image Download List` to the Popular `VideoDownloadHelper` Chrome Extension</a></li>
</ul>

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
