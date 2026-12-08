---
type: post
author: justyy
permlink: how-to-get-blockchain-version-of-steem-rpc-node-using-javascript
title: How to Get Blockchain Version of Steem RPC Node using Javascript?
category: programming
tags: [programming, codeonsteem, javascript, whalepower, coding, upmefund, palnet, zzan]
created: '2020-08-07T18:23:27Z'
updated: '2020-08-07T18:28:48Z'
url: /programming/@justyy/how-to-get-blockchain-version-of-steem-rpc-node-using-javascript
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2013/08/JS.jpg
children: 5
votes: 161
payout: 19.932
---

https://helloacm.com/wp-content/uploads/2013/08/JS.jpg

In the Load Balancer RPC Node: https://steem.justyy.workers.dev the return response contains a custom header <em>version</em> which is basically the Version of the RPC Node for the Invoked Steem Node. To obtain this information, it is basically the same as sending the following parameters to invoke the get_version api:

```
{"id":0,"jsonrpc":"2.0","method":"call","params":["login_api","get_version",[]]}
```

To wrap it in <em>async</em> Javascript Function - which returns the <a href="https://helloacm.com/the-javascript-function-to-compare-version-number-strings/" title="The Javascript Function to Compare Version Number Strings">version</a> string:

```
async function getVersion(server) {
  return new Promise((resolve, reject) => {
    fetch(server, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({"id":0,"jsonrpc":"2.0","method":"call","params":["login_api","get_version",[]]})
    }).then(response => {
      resolve(response.text());
    }).catch(function(error) {
      reject(error);
    });
  });
}
```

To invoke it, we can do something like this:

```
(async function() {
    const ver = await getVersion("https://api.justyy.com");
    console.log(ver);
})();
```

This gives the following to the console:

> {"jsonrpc":"2.0","result":{"blockchain_version":"0.23.1","steem_revision":"46c7d93db350e8b031a81626e727c92b27d7348b","fc_revision":"46c7d93db350e8b031a81626e727c92b27d7348b"},"id":0}

The above code can be viewed and tested directly in the <a href="https://steemyy.com/steemjs/?s=async%20function%20getVersion(server)%20%7B%0D%0A%20%20return%20new%20Promise((resolve%2C%20reject)%20%3D%3E%20%7B%0D%0A%20%20%20%20fetch(server%2C%20%7B%0D%0A%20%20%20%20%20%20method%3A%20%22POST%22%2C%0D%0A%20%20%20%20%20%20headers%3A%20%7B%0D%0A%20%20%20%20%20%20%20%20%27Content-Type%27%3A%20%27application%2Fjson%27%0D%0A%20%20%20%20%20%20%7D%2C%0D%0A%20%20%20%20%20%20body%3A%20JSON.stringify(%7B%22id%22%3A0%2C%22jsonrpc%22%3A%222.0%22%2C%22method%22%3A%22call%22%2C%22params%22%3A%5B%22login_api%22%2C%22get_version%22%2C%5B%5D%5D%7D)%0D%0A%20%20%20%20%7D).then(response%20%3D%3E%20%7B%0D%0A%20%20%20%20%20%20resolve(response.text())%3B%0D%0A%20%20%20%20%7D).catch(function(error)%20%7B%0D%0A%20%20%20%20%20%20reject(error)%3B%0D%0A%20%20%20%20%7D)%3B%0D%0A%20%20%7D)%3B%0D%0A%7D%0D%0A%0D%0A(async%20function()%20%7B%0D%0A%20%20%20%20const%20ver%20%3D%20await%20getVersion(%22https%3A%2F%2Fapi.justyy.com%22)%3B%0D%0A%20%20%20%20log(ver)%3B%0D%0A%7D)()%3B">SteemJs Editor</a>

<hr/>

Every little helps! I hope this helps!


**Steem On!~**
------------------
*[Reposted to Computing & Technology](https://helloacm.com/how-to-get-blockchain-version-of-steem-rpc-node-using-javascript/)*

If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
