---
type: comment
author: justyy
permlink: re-pcsg-dev-quiqqer-dashboard-1-0-20190313t201020085z
parent_author: pcsg-dev
parent_permlink: quiqqer-dashboard-1-0
root_author: pcsg-dev
root_permlink: quiqqer-dashboard-1-0
root_title: QUIQQER Dashboard 1.0
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-13T20:10:21Z'
updated: '2019-03-13T20:10:21Z'
url: /utopian-io/@pcsg-dev/quiqqer-dashboard-1-0#@justyy/re-pcsg-dev-quiqqer-dashboard-1-0-20190313t201020085z
app: steemit/0.1
children: 1
votes: 22
payout: 13.882
---

Thank you for your contribution.

1. is there a reason that [this interface](https://github.com/QUIQQER/dashboard/blob/master/src/QUI/Dashboard/DashboardProviderInterface.php) has a `static` method declaration? e.g. `static` in most cases is a bad idea.
2. Generally, you don't want to put `try-catch` inside a loop as per [here](https://github.com/QUIQQER/dashboard/blob/5b3cc46ed8b360f6b1d911c850be66a6d769d956/src/QUI/Dashboard/DashboardHandler.php#L81) and also you have a general-exception, which hints a code smell
3. In Javascript, you should aim to replace `var` with `const` or `let`.
4. In [here](https://github.com/QUIQQER/dashboard/blob/5b3cc46ed8b360f6b1d911c850be66a6d769d956/bin/backend/utils/load.js#L30) the loop variable should be moved to the `for` for better practise.
5. The [URL](https://github.com/QUIQQER/dashboard/blob/5b3cc46ed8b360f6b1d911c850be66a6d769d956/ajax/backend/getBlogEntry.php#L15) should be extracted/configurable
6. Is [here](https://github.com/QUIQQER/dashboard/blob/415cfa3a05a45dbba5ccfea653fabe2e6f06f2e6/ajax/backend/getNewestEditedSites.php#L23) vulnerable to [SQL Injection](https://helloacm.com/steemsql-how-to-avoid-sql-injection/)?

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
