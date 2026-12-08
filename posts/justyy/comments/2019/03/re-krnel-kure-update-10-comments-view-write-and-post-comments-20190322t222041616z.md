---
type: comment
author: justyy
permlink: re-krnel-kure-update-10-comments-view-write-and-post-comments-20190322t222041616z
parent_author: krnel
parent_permlink: kure-update-10-comments-view-write-and-post-comments
root_author: krnel
root_permlink: kure-update-10-comments-view-write-and-post-comments
root_title: KURE Curation Community Network - Update 10 - Comments! View, Write and Post Comments!
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-22T22:20:45Z'
updated: '2019-03-22T22:20:45Z'
url: /utopian-io/@krnel/kure-update-10-comments-view-write-and-post-comments#@justyy/re-krnel-kure-update-10-comments-view-write-and-post-comments-20190322t222041616z
app: steemit/0.1
children: 7
votes: 21
payout: 12.757
---

Thank you very much for your contribution. 

1. I haven't login, and tried to comment, the GIF is loading forever, and the console shows the following error
```
steemconnect.com/api/broadcast:1 Failed to load resource: the server responded with a status of 401 ()
vop-2-0-taking-control-of-the-cartel-nests:1 Uncaught (in promise) SDKError: sc2-sdk error
```
2. <del>How are comments sorted? I don't see payouts for comments, so I guess they are sorted in time order?</del> (just saw [this](https://github.com/KrNel/kure/pull/8/files#diff-fb480c52f58540bf69db3cbf94fc3169R14)) The comments can be upvoted/downvoted as well so you have plenty to do on your roadmap :) 
3. It is better to remove [commented out code](https://github.com/KrNel/kure/pull/8/files#diff-ea75b530d74f94670cea053feb8b961bR40) to keep the codebase clean
4. I can see you are returning recursive promises, it would be better to set a limit (max depth), otherwise, if there are too many nested levels, there will be possibilities (in theory) of stack over flow.
5. I would recommend you use `eslint`to format/check your code, If you are using VS code, you can also install a plugin e.g. Prettier formatter.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-1-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
