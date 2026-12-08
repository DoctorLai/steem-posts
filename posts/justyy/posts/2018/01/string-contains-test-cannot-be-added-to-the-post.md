---
type: post
author: justyy
permlink: string-contains-test-cannot-be-added-to-the-post
title: String contains `<My Test>` cannot be added to the post.
category: utopian-io
tags: [utopian-io, html, steemit, bug]
created: '2018-01-12T17:18:15Z'
updated: '2018-01-13T17:34:24Z'
url: /utopian-io/@justyy/string-contains-test-cannot-be-added-to-the-post
app: utopian/1.0.0
format: markdown
image: https://res.cloudinary.com/hpiynhbhq/image/upload/v1515777376/v4jnnf2j5nycd3w41gkq.png
children: 18
votes: 48
payout: 30.74
---

#### Expected behavior
String contains `<My Test>` can be added to the post.

#### Actual behavior
String contains `<My Test>` cannot be added to the post.  Basically, the string containing `<>` will be treated as invalid HTML tags and cannot be correctly inserted to the post.

#### How to reproduce
Open an existing post, Put `<My Test>` and when you click `Update Post`, you will see error `Please remove the following HTML elements from your post: <my>`

![image.png](https://res.cloudinary.com/hpiynhbhq/image/upload/v1515777376/v4jnnf2j5nycd3w41gkq.png)

* Browser:  Chrome 63
* Operating system: Win 10 64 -bit



<br /><hr/><em>Posted on <a href="https://utopian.io/utopian-io/@justyy/string-contains-test-cannot-be-added-to-the-post">Utopian.io -  Rewarding Open Source Contributors</a></em><hr/>
