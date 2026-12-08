---
type: post
author: justyy
permlink: password-protect-or-ip-restriction-on-wordpress-wp-admin-folder-htaccess-and-htpasswd
title: Password Protect or IP Restriction on WordPress wp-admin Folder (htaccess and htpasswd)
category: wordpress
tags: [wordpress, blog, wp-admin, security, password]
created: '2022-09-11T13:15:09Z'
updated: '2022-09-11T13:15:09Z'
url: /wordpress/@justyy/password-protect-or-ip-restriction-on-wordpress-wp-admin-folder-htaccess-and-htpasswd
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2019/05/wordpress.jpg
children: 0
votes: 109
payout: 28.143
---

<img src="https://helloacm.com/wp-content/uploads/2019/05/wordpress.jpg" alt="wordpress" width="383" height="367" class="size-full wp-image-26281" />

wp-admin folder is the most important folder in a wordpress installation. It mainly contains the code for the Dashboard. However, there is an important file admin-ajax.php which is also necessary to send requests to backend via the wordpress UI. So simply blacklisting entire wp-admin folder may break the site functionalities.

I have been getting lots of warnings from the Plugin "Limit Login Attempts":

<img src="https://helloacm.com/wp-content/uploads/2022/09/wordpress-limit-login-too-many-failed-login-attempts.jpg" alt="Wordpress Limit Login Attempts Email Warnings" width="662" height="215" class="size-full wp-image-151043" />

Although, this plugin is sufficient in protecting your <a href="https://helloacm.com/cleantalk-review-the-best-paid-cloud-anti-spam-security-plugins-for-wordpress-akismet-alternative/" title="CleanTalk Review – The Best Paid Cloud Anti-Spam/Security Plugins for WordPress (Akismet Alternative)">wordpress</a> login dashboard from bruteforce attacks by lockout the incorrect attempts, but I feel it necessary to add one more extra protection.

<h3>Whitelisting admin-ajax.php in .htaccess</h3>
We can specify access rules in the .htaccess file is a hidden file at the root folder or wp-admin folder. But we have to first whitelist the admin-ajax.php and we can do it via the following:

```
# placing this at wp-admin folder
<Files /admin-ajax.php>
Order allow,deny
Allow from all
Satisfy any
</Files>
```

<h3>IP Restriction in .htaccess</h3>
Then, we can allow certain IPs to access /wp-admin only (whitelisting <a href="https://helloacm.com/what-is-my-ip/" rel="noopener" target="_blank">IP Addresses</a>), via the following (place it the Files section mentioned above):

```
<Limit GET POST PUT DELETE PATCH>
order deny,allow
deny from all
allow from 12.34.56.78
</Limit>
```

We could also add "ErrorDocument 401 default" at the top of the .htaccess so that 401 will be shown to user if access is denied. Here is the entire source of .htaccess if you want to allow only certain IPs to be able to access the /wp-admin folder (whitelisting admin-ajax.php):

```
# placing this at /wp-admin folder
ErrorDocument 401 default

<Limit GET POST PUT DELETE PATCH>
order deny,allow
deny from all
allow from 12.34.56.78 # multiple whitelisted IP addresses separated by comma
<Limit>

<Files /admin-ajax.php>
Order allow,deny
Allow from all
Satisfy any
</Files>
```

<h3>Password Protect the Folder in .htaccess (.htpasswd)</h3>
We can also set a username and password. The <a href="https://helloacm.com/3-ways-to-protect-your-website-from-negative-seo/" title="3 Ways to Protect Your Website from Negative SEO">credentials</a> are stored in .htpasswd file which should be placed outside the website directory to reduce the accidental visibility (place it at your home directory for safety and remember to set the corresponding file permissions).

The .htpasswd is a text file and each line specifies a username:password format. The password is the <a href="https://helloacm.com/md5/" rel="noopener" target="_blank">MD5 Hash</a> of the password.

```
# each line is a user
username:password_md5_hash
```

And then we can specify the password protection in .<a href="https://helloacm.com/how-to-ban-bad-bots-by-user-agent-in-htaccess/" title="How to Ban Bad Bots by User Agent in .htaccess?">htaccess</a> (complete source of .htaccess and whitelisting the admin-ajax.php): The AuthUserFile gives a complete path to .htpasswd credential file:

```
# placing this at /wp-admin folder
ErrorDocument 401 default

AuthType Basic
AuthName "Restricted Area"
AuthUserFile /home/user/.htpasswd
require valid-user

<Files /admin-ajax.php>
Order allow,deny
Allow from all
Satisfy any
</Files>
```

Then, when visiting /wp-admin, you should see a <a href="https://helloacm.com/how-to-ssh-to-remote-host-using-the-priviate-public-keys-authentication/" title="How to SSH to Remote Host using the Priviate/Public Keys Authentication?">authentication</a> dialog that pops up:

<img src="https://helloacm.com/wp-content/uploads/2022/09/sign-in-dialog.jpg" alt="sign-in-dialog" width="316" height="185" class="size-full wp-image-151046" />

If invalid credentials are provided, you should see the following message (401 Unauthorized):

<blockquote>
Unauthorized
This server could not verify that you are authorized to access the document requested. Either you supplied the wrong credentials (e.g., bad password), or your browser doesn't understand how to supply the credentials required.

Apache/2.4.41 (Ubuntu) Server at helloacm.com
</blockquote>

We need to test /wp-admin/admin-ajax.php to see if is being whitelisted - that will return 400 Bad Request and a content body "0"

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Blog](https://helloacm.com/password-protect-or-ip-restriction-on-wordpress-wp-admin-folder-htaccess-and-htpasswd/)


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

#### Steem/Swap to USDT Swap
I also made this [Super Easy/Handy Service to Convert your STEEM or SBD to USDT (TRC-20)](https://steemyy.com/steem2usdt.php)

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
