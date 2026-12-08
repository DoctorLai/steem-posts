---
type: post
author: justyy
permlink: list-of-bots-move-list-of-bots-into-a-separate-file
title: 'list of bots: move list of bots into a separate file'
category: utopian-io
tags: [utopian-io, code-refactoring, utopian-bots]
created: '2017-11-17T22:43:18Z'
updated: '2017-11-17T22:49:45Z'
url: /utopian-io/@justyy/list-of-bots-move-list-of-bots-into-a-separate-file
app: steemit/0.1
format: markdown
image: https://utopian.io/img/utopian-logo-120x120.png
children: 9
votes: 46
payout: 25.432
---

![](https://utopian.io/img/utopian-logo-120x120.png)

I can see there are currently some other PR waiting to go in to the master branch on *utopian-bots.js* and there are some conflicts.

Maintaining a long list in the middle of a JS file which contains lots of logics is never a good idea. Thus, I have created a PR to move the list of bots into a separate file *list-of-bots.js*

The PR is at:  https://github.com/utopian-io/api.utopian.io/pull/34/files

Future contributions of adding/removing new bots are obviously dealing with this file only and this will reduce the number of conflicts.  And you can use use the following two lines of code to retrieve the list of bots, which is quite self-explanatory:

```
// get a list of bots
var list_of_bots = require('./list-of-bots.js');
var bots = list_of_bots.bots();   
``` 

This is the code refactoring, which is quite important as I believe.  This PR serves to *decouple* the changes of bots with the main logics of the utopian bot. Also, some other JS files can also read the bot list later without problems.

<br /><hr/><em>Posted on <a href="https://utopian.io/utopian-io/@justyy/list-of-bots-move-list-of-bots-into-a-separate-file">Utopian.io -  Rewarding Open Source Contributors</a></em><hr/>
