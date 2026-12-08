---
type: post
author: justyy
permlink: how-to-secure-the-linux-servers-a-few-simple-tips
title: How to Secure the Linux Servers? A few Simple Tips
category: hive-102132
tags: [hive-102132, witness-category, witness, vps, linux, blog, tutorial, upfundme]
created: '2022-09-26T23:04:18Z'
updated: '2022-09-26T23:04:18Z'
url: /hive-102132/@justyy/how-to-secure-the-linux-servers-a-few-simple-tips
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmTAKaqKSRKdzq7MMTEVL9xR5XzyisQTqMCPc8XFiaa5m4/image.png
children: 4
votes: 163
payout: 93.89
---

![image.png](https://cdn.steemitimages.com/DQmTAKaqKSRKdzq7MMTEVL9xR5XzyisQTqMCPc8XFiaa5m4/image.png)

I have 20+ servers, and I need to make sure they are safe, so here are the few steps I took to harden the security:

<h3>Change SSH Port number</h3>
you can configure <em>Port XXX</em> in <em>/etc/ssh/sshd_config</em> and remember to restart the ssd service to take effect:

<pre lang=bash>
service sshd restart
</pre>

<h3>Disable root SSH login</h3>
you can configure <em>PermitRootLogin no</em> in  <em>/etc/ssh/sshd_config</em> and remember to restart the ssd service via:

<pre lang=bash>
service sshd restart
</pre>

<h3>Enable ufw firewall</h3>
Then, you can allow certain ports to go through via e.g:

<pre lang=bash>
sudo ufw allow 80/tcp
</pre>

or disable ports via:

<pre lang=bash>
sudo ufw disallow 22/tcp
</pre>

<h3>Disable MySQL root login remotely</h3>
Also, use a username that is not root. You can do it via /etc/mysql/my.cnf

Grant correct permissions to users. See <a href="https://helloacm.com/secure-the-linux-server-by-disallow-the-remote-root-login-ssh-and-ftp/" target="_blank" rel="noopener">this post</a> for more details.

<h3>Pick a strong password</h3>
My login-user password is around 30 characters - so they are not easy to be cracked via bruteforce algorithms.

<h3>Use SSH key to login</h3>
Put the public key in <em>~/.ssh/authorized_keys</em> and use the SSH key to login instead. You need to generate the SSH key pairs first via:

<pre lang="bash">
ssh-keygen -t rsa
</pre>

<h3>Protect special folders via .htaccess and .htpasswd</h3>
For example, if you have wordpress, you would need to protect /wp-admin. If you install phpadmin, you would certainly protect it via <a href="https://helloacm.com/password-protect-or-ip-restriction-on-wordpress-wp-admin-folder-htaccess-and-htpasswd/" target="_blank" rel="noopener">.htaccess/.htpasswd</a>. You can also have a allow/disallow IP list here.

<h3>Disable user SSH login via password</h3>
You can disable SSH login via username/password by <em>PasswordAuthentication no</em> in <em>/etc/ssh/sshd_config</em> but make sure you have the SSH keys correctly set - otherwise you will be locked out of your server.


Reposted to [Blog](https://anothervps.com/how-to-secure-the-linux-servers-a-few-simple-tips/)

https://justyy.com/png/whale.png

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
