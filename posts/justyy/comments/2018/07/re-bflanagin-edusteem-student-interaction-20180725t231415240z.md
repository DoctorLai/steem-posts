---
type: comment
author: justyy
permlink: re-bflanagin-edusteem-student-interaction-20180725t231415240z
parent_author: bflanagin
parent_permlink: edusteem-student-interaction
root_author: bflanagin
root_permlink: edusteem-student-interaction
root_title: EduSteem - Student Interaction
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-07-25T23:15:00Z'
updated: '2018-07-25T23:15:00Z'
url: /utopian-io/@bflanagin/edusteem-student-interaction#@justyy/re-bflanagin-edusteem-student-interaction-20180725t231415240z
app: steemit/0.1
children: 1
votes: 10
payout: 0.08
---

Thank you for your contribution.

1. a huge commit with lots of files isn't a very good practise. You should try split the commits over a few small and meaningful ones.
2. the javascript is very old fashion and not modern at all. For example, `XMLHttpRequest` could be just replaced with jQuery ajax calls
3. inconsistent code formatting. It is suggested to format your code before you commit in.
4. You SQL is mixed with JS and I would suggest extracting the SQLs into a class and `[info[15], info[17], info[4], info[5], info[1], info[6], info[7], info[2], info[3], info[9], info[8], info[10], info[11], info[12], info[13], info[16], info[0]])` this is really un-maintainable.
5.  Your SQL `var dataSTR = "SELECT * FROM Lessons WHERE id ='" +  useri           + "' AND unitnumber =" + unitnumber	+                + "' AND nitnumber =" + unitnumber + " ORDER BY lessonNum ASC"` is subject to SQL injection --- not safe at all.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/3333334).

---- 
Need help? Write a ticket on https://support.utopian.io/. 
Chat with us on [Discord](https://discord.gg/uTyJkNm). 
[[utopian-moderator]](https://join.utopian.io/)
