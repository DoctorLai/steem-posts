---
type: post
author: justyy
permlink: find-rc-percentage-in-javascript-or-rc-50
title: Find RC Percentage in Javascript | RC小于50%就不跟随点赞了~
category: programming
tags: [programming, cn, cn-programming, cn-reader, cn-curation, steemjs, sct, sct-cn]
created: '2020-03-14T02:12:39Z'
updated: '2020-04-10T11:18:00Z'
url: /programming/@justyy/find-rc-percentage-in-javascript-or-rc-50
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmSn7mTmTELBpyNmqyrvWotMJGNPc6ww6Dn9v3eRD9Sr7V/image.png
children: 14
votes: 166
payout: 0
---

I have a trail for both voting and downvoting. These are controlled by myself - i.e. a NodeJs application managed by PM2.

For Javascript, there is only 1 library which is the steem-js. The latest version is 0.7.7: https://github.com/steemit/steem-js/releases/tag/v0.7.7

And, there is no easy way to get the RC by using the library. Luckily I found @anyx  who provides a few RESTFUL APIs on his full Node.

![image.png](https://cdn.steemitimages.com/DQmSn7mTmTELBpyNmqyrvWotMJGNPc6ww6Dn9v3eRD9Sr7V/image.png)
// to see the ping time for other nodes, please visit https://steemyy.com

And the API is: https://anyx.io/v1/rc_api/find_rc_accounts?accounts=justyy (replace the ID)

JSON response, nice.
```
{
  "rc_accounts": [
    {
      "account": "justyy",
      "max_rc": "166759220940074",
      "max_rc_creation_adjustment": {
        "amount": "2020748973",
        "nai": "@@000000037",
        "precision": 6
      },
      "rc_manabar": {
        "current_mana": "166759220940074",
        "last_update_time": 1584150960
      }
    }
  ]
}
```

Then, we can easily compute the percentage by using the current_mana/max_rc. To wrap this up in a function:

```
function getPercentageRC(id) {
    const url = "https://anyx.io/v1/rc_api/find_rc_accounts?accounts=" + id;
    return new Promise((resolve, reject) => {
        fetch(url).then(data => {
            data.json().then(json => {
                const max_rc = json.rc_accounts[0].max_rc;
                const cur_rc = json.rc_accounts[0].rc_manabar.current_mana;
                resolve(cur_rc / max_rc);
            });
        });    
    });
}
```

Then you can use this like this:

```
async function test() {
  const PerRC = await getPercentageRC('justyy');
  //.. do something with PerRC
}
```

Or like this:

```
getPercentageRC('justyy').then(rc => {
    // do something with rc.
});
```

--------------- 以下是中文------------------------------

很久很久之前忽悠了些亲朋好友加入了“足球队”，也就是把 posting_key 放心交给行长，好处是：行长帮你收取收益 (claim rewards), 然后还有就是加入行长的点赞团队。

鱼老板的几个号玩游戏玩到 没有RC了，于是需要判断RC，如果低于50%就不参于点赞了。

其它库比如 beem, dsteem 都有相应的获得 RC 的方法，而 steem-js 却没有相应的API，找了一下，发现 anyx 有提供一个 restful api.

代码见上面英文的。加入后，点赞团如果RC小于50%就啥也不错。

![image.png](https://cdn.steemitimages.com/DQmWCL3L5HyA7BpvGc4scmSrJrTVqaphiEEtY3zhRUhNfjc/image.png)

### 如果你有些小号，不发贴，不想管理 可以把 post key 发给我哈（微信）



------------

I hope this helps!

**Steem On!~**

------------------

If you like my work, please consider voting for me, thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
