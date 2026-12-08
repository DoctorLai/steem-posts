---
type: comment
author: justyy
permlink: ptrzwj
parent_author: jerryloyal
parent_permlink: add-modal-preview-for-activity-report-from-database-multiplle-upload-picture-features-and-sidebar-revision
root_author: jerryloyal
root_permlink: add-modal-preview-for-activity-report-from-database-multiplle-upload-picture-features-and-sidebar-revision
root_title: Add modal preview for activity Report from database, multiplle upload picture features, and sidebar revision
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-06-27T21:05:09Z'
updated: '2019-06-27T21:05:09Z'
url: /utopian-io/@jerryloyal/add-modal-preview-for-activity-report-from-database-multiplle-upload-picture-features-and-sidebar-revision#@justyy/ptrzwj
app: steemit/0.1
children: 1
votes: 22
payout: 10.33
---

Thank you for your contribution. I wouldn't suggest your squeeze all your changes into one-single commit. Instead, it is better to `git checkout -b` a new branch, have several commits, each commit is dedicated for its purpose, and merge to your master branch.

1. The code needs to be better formatted. e.g. Some has additional blank lines, and the code indention is not consistent.
2. some functions are hard to understand without comments, for example: tambah
3. The `sleep(3);` in `upload()` is a code smell.
4. You have mixed the PHP logics code and HTML presentation. It is better to use some PHP frameworks to separate the logics from UI.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/3-3-2-3-2-2-3-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
