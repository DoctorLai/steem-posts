---
type: post
author: justyy
permlink: using-docker-to-run-firefox-as-a-proxy-a-simple-solution-for-accessing-blocked-websites-in-china
title: 'Using Docker to Run Firefox as a Proxy: A Simple Solution for Accessing Blocked Websites in China'
category: blog
tags: [blog, docker, firefox]
created: '2025-03-10T15:05:24Z'
updated: '2025-03-10T15:05:24Z'
url: /blog/@justyy/using-docker-to-run-firefox-as-a-proxy-a-simple-solution-for-accessing-blocked-websites-in-china
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2025/03/docker-firefox-pull-image.jpg
children: 0
votes: 96
payout: 22.817
---

When I was travelling to China, the most annoying thing is accessing foreign websites: Gmail, YouTube videos, etc. In mainland China, "using a VPN" is illegal, but it seems that in major cities like Shanghai and Beijing, permits need to be obtained for using VPN legally. For example, some international companies and government institutions can apply to bypass the Great Firewall (GFW).

One easy option is to use the paid VPN services. This post shows how to set up a Firefox Browser on a server using a simple docker command.

<h3>Running Firefox Browser in a Docker Container</h3>
Assuming your host/server/VPS already has Docker installed, simply save the following script as a BASH file, such as <strong>docker-firefox.sh</strong>, and then run it from the command line:

<pre lang=bash>
./docker-firefox.sh PASS
</pre>

Here, PASS is the <a href="https://helloacm.com/password-protect-or-ip-restriction-on-wordpress-wp-admin-folder-htaccess-and-htpasswd/" title="Password Protect or IP Restriction on WordPress wp-admin Folder (htaccess and htpasswd)">password</a> that we will use later. If PASS is not provided, you need to remove the line <strong>-e VNC_PASSWORD=</strong> in the script. If credentials are specified, you would need to enter them later.

<pre lang=bash>
#!/bin/bash
VNC_PASS=$1

docker run -itd \
    --restart always \
    --name=firefox \
    -p 5800:5800 \
    -v $(pwd)/config:/config:rw \
    --shm-size 1g \
    -e ENABLE_CJK_FONT=1 \
    -e VNC_PASSWORD=${VNC_PASS} \
    jlesage/firefox
</pre>

It takes a few minutes for the Docker to pull the <strong>jlesage/firefox</strong> image, and once it is completed, you can access it by http://IP-OR-DOMAIN:5800 to ihe browser. The port 5800 is specified in the script above, but you can change it to another port if needed. You will see a Firefox browser which is actually running on your server. 

[caption id="attachment_156899" align="alignnone" width="1440"]<a href="https://helloacm.com/using-docker-to-run-firefox-as-a-proxy-a-simple-solution-for-accessing-blocked-websites-in-china/docker-firefox-pull-image/" rel="attachment wp-att-156899"><img src="https://helloacm.com/wp-content/uploads/2025/03/docker-firefox-pull-image.jpg" alt="Docker pull the images to set up the Firefox" width="1440" height="876" class="size-full wp-image-156899" /></a> Docker pull the images to set up the Firefox[/caption]

Once it's up and running, your host acts as a proxy. When you are in China, you can access your host (as long as it hasn't been blacklisted by the firewall) and use the embedded Firefox browser to visit the foreign/blocked websites.

<h3>Run the Firefox Proxy using a Docker Container</h3>
Perhaps due to my server configuration, the performance feels a bit laggy and not very smooth. Additionally, when I tried logging into my Gmail account, Google flagged it as risky and asked me to change my <a href="https://helloacm.com/password-protect-or-ip-restriction-on-wordpress-wp-admin-folder-htaccess-and-htpasswd/" title="Password Protect or IP Restriction on WordPress wp-admin Folder (htaccess and htpasswd)">password</a>.

I tested it by watching a <a href="https://helloacm.com/how-to-get-the-original-file-name-title-file-size-video-format-mp4-or-mov-and-length-for-videos-using-youtube-data-api/" title="How to Get the Original File Name, Title, File Size, Video Format (mp4 or mov) and Length for Videos using Youtube Data API?">YouTube</a> ad, but there was no sound, so using this method to watch YouTube videos is impractical.

Also, this setup only supports HTTP, not HTTPS. If a domain has <a href="https://helloacm.com/two-domains-hsts-http-strict-transport-security/" title="Two Domains HSTS – HTTP Strict Transport Security">HSTS</a> enabled, you can only access HTTP via the <a href="http://helloacm.com/what-is-my-ip/" title="IP address" rel="noopener" target="_blank">IP address</a>. However, you can set up an Nginx/Apache reverse proxy to access HTTPS.

For example, the following configuration redirects/proxy the 443 port to the Firefox proxy in the nginx server.

<pre lang=json>
server {
    listen 443 ssl;
    server_name domain_name

    ssl_certificate /root/fullchain.cer;
    ssl_certificate_key /root/key.key;

    location / {
        proxy_pass https://your-server-ip:5800;
        proxy_ssl_verify off;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
</pre>

This setup is not suitable for daily work, but it can be useful as an emergency solution when traveling back to China. Especially if you don't want to leave traces on a public computer, just use a strong password and HTTPS. When you no longer need it, remember to delete the Docker container to protect your privacy.

<pre lang=bash>
docker stop firefox
docker rm -f firefox
</pre>

You can use docker logs -f firefox to check container logs:

<blockquote>
[init        ] container is starting...
[cont-env    ] loading container environment variables...
[cont-env    ] APP_NAME: loading...
[cont-env    ] APP_VERSION: loading...
[cont-env    ] DISPLAY: executing...
[cont-env    ] DISPLAY: terminated successfully.
[cont-env    ] DISPLAY: loading...
[cont-env    ] DOCKER_IMAGE_PLATFORM: loading...
[cont-env    ] DOCKER_IMAGE_VERSION: loading...
[cont-env    ] EGL_LOG_LEVEL: executing...
[cont-env    ] EGL_LOG_LEVEL: terminated successfully.
[cont-env    ] EGL_LOG_LEVEL: loading...
[cont-env    ] GSK_RENDERER: executing...
[cont-env    ] GSK_RENDERER: terminated successfully.
[cont-env    ] GSK_RENDERER: loading...
[cont-env    ] GTK2_RC_FILES: executing...
[cont-env    ] GTK2_RC_FILES: terminated successfully.
[cont-env    ] GTK2_RC_FILES: not setting variable.
[cont-env    ] GTK_THEME: executing...
[cont-env    ] GTK_THEME: terminated successfully.
[cont-env    ] GTK_THEME: not setting variable.
[cont-env    ] HOME: loading...
[cont-env    ] LIBGL_DRIVERS_PATH: executing...
[cont-env    ] LIBGL_DRIVERS_PATH: terminated successfully.
[cont-env    ] LIBGL_DRIVERS_PATH: not setting variable.
[cont-env    ] PULSE_CONFIG_PATH: executing...
[cont-env    ] PULSE_CONFIG_PATH: terminated successfully.
[cont-env    ] PULSE_CONFIG_PATH: not setting variable.
[cont-env    ] PULSE_COOKIE: executing...
[cont-env    ] PULSE_COOKIE: terminated successfully.
[cont-env    ] PULSE_COOKIE: not setting variable.
[cont-env    ] PULSE_SERVER: executing...
[cont-env    ] PULSE_SERVER: terminated successfully.
[cont-env    ] PULSE_SERVER: not setting variable.
[cont-env    ] QT_STYLE_OVERRIDE: executing...
[cont-env    ] QT_STYLE_OVERRIDE: terminated successfully.
[cont-env    ] QT_STYLE_OVERRIDE: not setting variable.
[cont-env    ] TAKE_CONFIG_OWNERSHIP: loading...
[cont-env    ] XDG_CACHE_HOME: loading...
[cont-env    ] XDG_CONFIG_HOME: loading...
[cont-env    ] XDG_DATA_HOME: loading...
[cont-env    ] XDG_RUNTIME_DIR: loading...
[cont-env    ] XDG_STATE_HOME: loading...
[cont-env    ] container environment variables initialized.
[cont-secrets] loading container secrets...
[cont-secrets] container secrets loaded.
[cont-init   ] executing container initialization scripts...
[cont-init   ] 10-certs.sh: executing...
[cont-init   ] 10-certs.sh: terminated successfully.
[cont-init   ] 10-check-app-niceness.sh: executing...
[cont-init   ] 10-check-app-niceness.sh: terminated successfully.
[cont-init   ] 10-clean-logmonitor-states.sh: executing...
[cont-init   ] 10-clean-logmonitor-states.sh: terminated successfully.
[cont-init   ] 10-clean-tmp-dir.sh: executing...
[cont-init   ] 10-clean-tmp-dir.sh: terminated successfully.
[cont-init   ] 10-fontconfig-cache-dir.sh: executing...
[cont-init   ] 10-fontconfig-cache-dir.sh: terminated successfully.
[cont-init   ] 10-init-users.sh: executing...
[cont-init   ] 10-init-users.sh: terminated successfully.
[cont-init   ] 10-nginx.sh: executing...
[cont-init   ] 10-nginx.sh: terminated successfully.
[cont-init   ] 10-openbox.sh: executing...
[cont-init   ] 10-openbox.sh: terminated successfully.
[cont-init   ] 10-pkgs-mirror.sh: executing...
[cont-init   ] 10-pkgs-mirror.sh: terminated successfully.
[cont-init   ] 10-pulse.sh: executing...
[cont-init   ] 10-pulse.sh: terminated successfully.
[cont-init   ] 10-set-tmp-dir-perms.sh: executing...
[cont-init   ] 10-set-tmp-dir-perms.sh: terminated successfully.
[cont-init   ] 10-vnc-password.sh: executing...
[cont-init   ] 10-vnc-password.sh: creating VNC password file from environment variable...
[cont-init   ] 10-vnc-password.sh: terminated successfully.
[cont-init   ] 10-web-data.sh: executing...
[cont-init   ] 10-web-data.sh: terminated successfully.
[cont-init   ] 10-webauth.sh: executing...
[cont-init   ] 10-webauth.sh: terminated successfully.
[cont-init   ] 10-x11-unix.sh: executing...
[cont-init   ] 10-x11-unix.sh: terminated successfully.
[cont-init   ] 10-xdg-runtime-dir.sh: executing...
[cont-init   ] 10-xdg-runtime-dir.sh: terminated successfully.
[cont-init   ] 15-cjk-font.sh: executing...
[cont-init   ] 15-cjk-font.sh: installing CJK font...
[cont-init   ] 15-cjk-font.sh: fetch https://dl-cdn.alpinelinux.org/alpine/v3.21/main/x86_64/APKINDEX.tar.gz
[cont-init   ] 15-cjk-font.sh: fetch https://dl-cdn.alpinelinux.org/alpine/v3.21/community/x86_64/APKINDEX.tar.gz
[cont-init   ] 15-cjk-font.sh: (1/1) Installing font-wqy-zenhei (0.9.45-r3)
[cont-init   ] 15-cjk-font.sh: Executing fontconfig-2.15.0-r1.trigger
[cont-init   ] 15-cjk-font.sh: Executing mkfontscale-1.2.3-r1.trigger
[cont-init   ] 15-cjk-font.sh: OK: 694 MiB in 168 packages
[cont-init   ] 15-cjk-font.sh: terminated successfully.
[cont-init   ] 15-install-pkgs.sh: executing...
[cont-init   ] 15-install-pkgs.sh: terminated successfully.
[cont-init   ] 55-check-snd.sh: executing...
[cont-init   ] 55-check-snd.sh: sound not supported: device /dev/snd not exposed to the container.
[cont-init   ] 55-check-snd.sh: terminated successfully.
[cont-init   ] 55-firefox.sh: executing...
[cont-init   ] 55-firefox.sh: terminated successfully.
[cont-init   ] 56-firefox-set-prefs-from-env.sh: executing...
[cont-init   ] 56-firefox-set-prefs-from-env.sh: terminated successfully.
[cont-init   ] 85-take-config-ownership.sh: executing...
[cont-init   ] 85-take-config-ownership.sh: terminated successfully.
[cont-init   ] 89-info.sh: executing...
    ╭――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――╮
    │                                                                      │
    │ Application:           Firefox                                       │
    │ Application Version:   135.0-r0                                      │
    │ Docker Image Version:  25.02.2                                       │
    │ Docker Image Platform: linux/amd64                                   │
    │                                                                      │
    ╰――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――――╯
</blockquote>

This setup does not support multiple users, meaning if multiple users log in at the same time, they will see the same window.

[caption id="attachment_156900" align="alignnone" width="1516"]<a href="https://helloacm.com/using-docker-to-run-firefox-as-a-proxy-a-simple-solution-for-accessing-blocked-websites-in-china/firefox-docker-on-browser/" rel="attachment wp-att-156900"><img src="https://helloacm.com/wp-content/uploads/2025/03/firefox-docker-on-browser.jpg" alt="Credentials are setup/required to access the Firefox Browser" width="1516" height="1061" class="size-full wp-image-156900" /></a> Credentials are setup/required to access the Firefox Browser[/caption]

[caption id="attachment_156901" align="alignnone" width="2048"]<a href="https://helloacm.com/using-docker-to-run-firefox-as-a-proxy-a-simple-solution-for-accessing-blocked-websites-in-china/jlesage-firefox-in-docker-browser/" rel="attachment wp-att-156901"><img src="https://helloacm.com/wp-content/uploads/2025/03/jlesage-firefox-in-docker-browser-scaled.jpg" alt="Firefox Browser using Docker Container" width="2048" height="1297" class="size-full wp-image-156901" /></a> Firefox Browser using Docker Container[/caption]

Reposted to <a href="https://helloacm.com/using-docker-to-run-firefox-as-a-proxy-a-simple-solution-for-accessing-blocked-websites-in-china/">Blog</a>

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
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
