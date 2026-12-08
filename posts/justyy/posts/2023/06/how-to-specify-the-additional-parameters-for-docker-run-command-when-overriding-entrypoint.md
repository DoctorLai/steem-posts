---
type: post
author: justyy
permlink: how-to-specify-the-additional-parameters-for-docker-run-command-when-overriding-entrypoint
title: How to Specify the Additional Parameters for Docker Run Command When Overriding --entrypoint?
category: blog
tags: [blog, docker]
created: '2023-06-08T22:13:39Z'
updated: '2023-06-08T22:13:39Z'
url: /blog/@justyy/how-to-specify-the-additional-parameters-for-docker-run-command-when-overriding-entrypoint
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/06/docker.png
children: 0
votes: 747
payout: 26.836
---

[caption id="attachment_153558" align="alignnone" width="336"]<a href="https://helloacm.com/wp-content/uploads/2023/06/docker.png"><img src="https://helloacm.com/wp-content/uploads/2023/06/docker.png" alt="Docker" width="336" height="287" class="size-full wp-image-153558" /></a> Docker[/caption]

When you override the <strong>--entrypoint</strong> in a docker run command, you can provide additional parameters after the image name. These additional parameters will be passed to the new entrypoint. Here's the syntax for that:

<pre lang=bash>
docker run --entrypoint [new-entrypoint] [image] [param1] [param2] ... [paramN]
</pre>

For example, if your Docker image is my_image, the new entrypoint is <a href="https://helloacm.com/bash-script-to-query-and-monitor-the-crypto-prices-exchange-rate-to-fiat/" title="BASH Script to Query and Monitor the Crypto Prices (Exchange Rate to Fiat)">/bin/bash</a>, and you want to pass -c "echo hello" as the parameter:

<pre lang=bash>
docker run --entrypoint /bin/bash my_image -c "echo hello"
</pre>

In this example, /bin/bash -c "echo hello" will be run when the Docker container starts.

Note: Make sure that the new entrypoint you specify is actually available inside the Docker image. If it isn't, the container will fail to start.

<h3>Specify args for --entrypoint in docker run</h3>
In Docker, the ENTRYPOINT instruction is often used in a Dockerfile to specify the executable that should be run when a <a href="https://helloacm.com/reclaiming-the-disk-space-by-deleting-the-logs-of-the-docker-container/" title="Reclaiming the Disk Space by Deleting the Logs of the Docker Container">container</a> is created from the image. The CMD instruction can be used to specify arguments that should be fed into this ENTRYPOINT.

However, when you're using the <a href="https://helloacm.com/reclaiming-the-disk-space-by-deleting-the-logs-of-the-docker-container/" title="Reclaiming the Disk Space by Deleting the Logs of the Docker Container">docker run</a> command, you have the ability to override these defaults.

The --entrypoint flag lets you define a new starting point for the Docker <a href="https://helloacm.com/design-a-container-with-o1-add-remove-and-getrandomelement/" title="Design a Container with O(1) Add, Remove and GetRandomElement">container</a>, replacing whatever ENTRYPOINT was defined in the Dockerfile.

If you want to provide additional arguments or parameters to this new entrypoint, they can be placed at the end of the docker run command, after specifying the Docker image.

Let's say we have a Docker image named my_app and its default entrypoint is a script /app/start.sh that starts a <a href="https://helloacm.com/restart-apache-web-server-on-errors/" title="Restart Apache Web Server On Errors">web server</a>. But now you want to override this entrypoint to instead start a Bash shell, and then execute an echo command. You can do this like so:

<pre lang=bash>
docker run --entrypoint /bin/bash my_app -c "echo 'Hello, Docker!'"
</pre>

Here, --entrypoint /bin/bash overrides the entrypoint with Bash shell, my_app is the <a href="https://helloacm.com/bash-function-to-install-docker/" title="BASH Function to Install Docker">Docker</a> image, and -c "echo 'Hello, Docker!'" is an additional parameter that tells Bash to execute the echo command.

So instead of running /app/start.sh (the original ENTRYPOINT), the container will now run /bin/bash -c "echo 'Hello, Docker!'" when it starts.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>

Blog: <a href="https://helloacm.com/how-to-specify-the-additional-parameters-for-docker-run-command-when-overriding-entrypoint/">How to Specify the Additional Parameters for Docker Run Command When Overriding --entrypoint?</a>
