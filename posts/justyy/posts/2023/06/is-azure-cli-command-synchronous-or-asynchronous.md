---
type: post
author: justyy
permlink: is-azure-cli-command-synchronous-or-asynchronous
title: Is Azure Cli Command Synchronous or Asynchronous?
category: blog
tags: [blog, azure, cloud]
created: '2023-06-05T22:02:48Z'
updated: '2023-06-05T22:02:48Z'
url: /blog/@justyy/is-azure-cli-command-synchronous-or-asynchronous
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2022/07/microsoft-azure.png
children: 7
votes: 838
payout: 27.701
---

[caption id="attachment_150583" align="alignnone" width="1038"]<a href="https://helloacm.com/wp-content/uploads/2022/07/microsoft-azure.png"><img src="https://helloacm.com/wp-content/uploads/2022/07/microsoft-azure.png" alt="microsoft-azure" width="1038" height="375" class="size-full wp-image-150583" /></a> microsoft-azure[/caption]

The <a href="https://helloacm.com/common-azure-kubernetes-services-aks-commands-cheet-sheet/" title="Common Azure Kubernetes Services AKS Commands (Cheet Sheet)">Azure CLI</a> (Command Line Interface) generally operates in a <strong>synchronous manner</strong>. This means when you issue a command, it will execute and return the output or an error before accepting the next command. You typically have to wait for the operation to complete before proceeding to the next step.

That said, there are certain operations (like creating a VM or starting a large database migration) that might take a considerable amount of time to complete. In such cases, you can run those commands in the background using different techniques, depending on the shell you are using, effectively making them asynchronous.

For example, in a Unix-like system, you can use "&" at the end of the command to run it in the background, or use the "<a href="https://helloacm.com/a-simple-bash-function-script-to-run-a-command-in-background/" title="A Simple BASH Function/Script to Run a Command in Background">nohup</a>" command to make sure the command continues to run even if your session disconnects.

In addition, some Azure services offer <a href="https://helloacm.com/reactivex-rxjava-tutorial-compute-the-fibonacci-numbers-using-rxjava-flowable-asynchronously/" title="ReactiveX/RxJava Tutorial: Compute the Fibonacci Numbers using RxJava.Flowable Asynchronously">asynchronous</a> operations through their APIs, which the Azure CLI can leverage. For instance, many long-running operations return an operation ID that you can use to poll for the status of the operation.

Keep in mind that running a command in the <a href="https://helloacm.com/how-to-exit-your-background-process-that-takes-too-long-to-run-using-nodejs/" title="How to Exit Your Background Process that Takes Too Long to Run using NodeJs?">background</a> or leveraging asynchronous APIs is not the same as the Azure CLI inherently being asynchronous; these are just techniques to manage long-running operations effectively.

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Blog: <a href="https://helloacm.com/is-azure-cli-command-synchronous-or-asynchronous/">Is Azure Cli Command Synchronous or Asynchronous?</a>

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">Steem2USDT</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>
