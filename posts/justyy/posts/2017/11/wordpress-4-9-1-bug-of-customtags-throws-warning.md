---
type: post
author: justyy
permlink: wordpress-4-9-1-bug-of-customtags-throws-warning
title: Wordpress 4.9.1  Bug of CUSTOM_TAGS throws Warning
category: utopian-io
tags: [utopian-io, wordpress, kses, warning]
created: '2017-11-30T21:21:18Z'
updated: '2017-11-30T21:21:18Z'
url: /utopian-io/@justyy/wordpress-4-9-1-bug-of-customtags-throws-warning
app: utopian/1.0.0
format: markdown
image: https://res.cloudinary.com/hpiynhbhq/image/upload/v1512076729/gcvsltd96iqef9xk8vca.jpg
children: 3
votes: 50
payout: 23.14
---

The Wordpress 4.9.1. has just been released. I have tried to enable the customize tag e.g. script in my post, and it throws the following warning:

```
Warning: in_array() expects parameter 2 to be array, null given in wp-includes/kses.php on line 1416
```

Screenshot:

![wordpress-bug.jpg](https://res.cloudinary.com/hpiynhbhq/image/upload/v1512076729/gcvsltd96iqef9xk8vca.jpg)

# The steps to reproduce:
1. add `define('CUSTOM_TAGS', true);` in `wp_config.php` under your wordpress root directory.
2. add the following to `functions.php` template 

```
function add_scriptfilter( $string ) {
  global $allowedtags;
  $allowedtags['script'] = array( 'src' => array () );
  return $string;
}

add_filter( 'pre_kses', 'add_scriptfilter' );
```

and then the warning will be thrown on all pages/posts.



<br /><hr/><em>Posted on <a href="https://utopian.io/utopian-io/@justyy/wordpress-4-9-1-bug-of-customtags-throws-warning">Utopian.io -  Rewarding Open Source Contributors</a></em><hr/>
