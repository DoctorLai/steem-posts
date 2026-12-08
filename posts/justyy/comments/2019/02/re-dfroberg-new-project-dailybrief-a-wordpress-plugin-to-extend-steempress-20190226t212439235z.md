---
type: comment
author: justyy
permlink: re-dfroberg-new-project-dailybrief-a-wordpress-plugin-to-extend-steempress-20190226t212439235z
parent_author: dfroberg
parent_permlink: new-project-dailybrief-a-wordpress-plugin-to-extend-steempress
root_author: dfroberg
root_permlink: new-project-dailybrief-a-wordpress-plugin-to-extend-steempress
root_title: 'New Project: DailyBrief a WordPress plugin to extend SteemPress'
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-02-26T21:24:42Z'
updated: '2019-02-26T21:24:42Z'
url: /utopian-io/@dfroberg/new-project-dailybrief-a-wordpress-plugin-to-extend-steempress#@justyy/re-dfroberg-new-project-dailybrief-a-wordpress-plugin-to-extend-steempress-20190226t212439235z
app: steemit/0.1
children: 1
votes: 22
payout: 10.269
---

Thank you for your contribution @dfroberg ! Interesting and creative project and I am sure this will be highly useful especially for those new steemians who don't have large RC and tend to use steemit like a twitter-like micro blogs.

1. Nice to see some tests here. You might want to remove the template `test-sample.php` and some other `$this->assertTrue(true)`.
2. You might want to use `$this->pass();` or `$this->fail()` to replace `$this->assertTrue(true)` and `$this->assertTrue(false)` respectively.
3. I notice that some scripts are for Linux OS, you might want to provide the Windows alternatives (batch) for platform portability
4. `svn-push` and `pre-commit` should not be in this code repro.
5.  `language\dailybrief.pot` is empty. You might want to add more localization placeholders

For future versions, I'd like to see the filtering/selection for the posts e.g. number of posts, the tags etc. And most importantly, it would be nice to put this on wordpress.com 

Nice work!

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-1-2-2-1-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
