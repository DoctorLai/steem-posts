---
type: post
author: justyy
permlink: how-to-get-free-https-certificates-via-acme-sh-renewing-ssl-for-api-justyy-com
title: How to Get Free HTTPS Certificates via acme.sh? (Renewing SSL for api.justyy.com)
category: witness-category
tags: [witness-category, wherein, wherein-daka, whalepower, https, steem]
created: '2020-09-07T12:55:09Z'
updated: '2020-09-07T12:55:09Z'
url: /witness-category/@justyy/how-to-get-free-https-certificates-via-acme-sh-renewing-ssl-for-api-justyy-com
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2020/09/acme-sh-issuing-https-certificates.jpg
children: 4
votes: 113
payout: 19.897
---

Let's Encrypt provides HTTPS Certificates if you are already using <a href="https://helloacm.com/tutorial-how-to-set-up-a-api-load-balancer-by-using-cloudflare-worker/" title="Tutorial: How to Set Up a API Load Balancer by Using CloudFlare Worker?">CloudFlare</a> which also manages/issues the free SSL certificates for you. However, with Let's Encrypt, it is not so simple/trivial to get a free HTTPS ceriticate as you will need to verify your domain, and get the certificates and sometimes manually combine multiple certs (chain).

Some other organisations such as ZeroSSL offer 3 free certificates each up to 90 days before you have to pay them monthly (around 20 USD) to renew or get more certificates.

<h3>Easy HTTPS Ceriticates Issuing with ACME.sh</h3>
With acme.sh everything become so easy and simple to issue/renew the SSL Certificates. For more installation you can refer to github: https://github.com/acmesh-official/acme.sh

Step 1: Installation
<pre lang=bash>
curl https://get.acme.sh | sh
</pre>

After installation, there will be a daily crontab job to check the status of all the certificates that have been issued.

Step 2: Issue a Certificate
<pre lang=bash>
"/root/.acme.sh"/acme.sh --issue -d api.justyy.com -w /var/www/html/
</pre>

I have issued a new <a href="https://helloacm.com/correctly-serving-ssl-certificate-for-multiple-domains-on-the-same-server-if-you-have-multiple-ips/" title="Correctly Serving SSL Certificate for Multiple Domains on the Same Server if You have Multiple IPs">SSL certificate</a> for api.justyy.com here the -w parameter specifies the root folder - which could be Apache2 or Nginx (in order to verify the domain). Then after the HTTPS certificate has been issued - you would need to update the path in the Apache2 or Nginx config file to point to the new certs paths.

<a href="https://helloacm.com/wp-content/uploads/2020/09/acme-sh-issuing-https-certificates.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/09/acme-sh-issuing-https-certificates.jpg" alt="" width="788" height="853" class="alignnone size-full wp-image-91812" /></a>

The Nginx default site configuration looks like:

<pre lang=bash>
root@vmi359890:~# cat /etc/nginx/sites-enabled/default | grep acme
    ssl_certificate /root/.acme.sh/api.justyy.com/fullchain.cer;
    ssl_certificate_key  /root/.acme.sh/api.justyy.com/api.justyy.com.key;
</pre>

And when we restart the nginx (or apache2) server, you will see the new Certificates issued (by checking the browser padlock).

<a href="https://helloacm.com/wp-content/uploads/2020/09/acme-sh-lets-encrypt-ssh.jpg"><img src="https://helloacm.com/wp-content/uploads/2020/09/acme-sh-lets-encrypt-ssh.jpg" alt="" width="410" height="512" class="alignnone size-full wp-image-91813" /></a>

<h3>Automatic Issue Renewal</h3>
There will be an entry in <a href="https://helloacm.com/php-script-to-test-crontab/" title="PHP Script to Test Crontab">Crontab</a> to check daily and renew your HTTPS certs - this is just awesome!

<pre lang=bash>
53 0 * * * "/root/.acme.sh"/acme.sh --cron --home "/root/.acme.sh" &gt; /dev/null
</pre>

We can also run the following:

<pre lang=bash>
"/root/.acme.sh"/acme.sh --install-cert -d api.justyy.com \
--key-file "/etc/nginx/ssl/key.pem" \
--fullchain-file "/etc/nginx/ssl/cert.pem" \
--reloadcmd "service nginx force-reload"
</pre>

That tells acme.sh where to install the certs and tell it how to restart/reload apache2/nginx when HTTPS/SSL certificates are renewed. Please note after this, you have to modify the config to point to the new location of the certs installation path in this case /etc/nginx/ssl

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) --

Reposted to [Algorithms Blockchain and CLoud](https://helloacm.com/how-to-get-free-https-certificates-via-acme-sh/)

---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)


**Steem On!~**
Every little helps! I hope this helps! 
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database/)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
