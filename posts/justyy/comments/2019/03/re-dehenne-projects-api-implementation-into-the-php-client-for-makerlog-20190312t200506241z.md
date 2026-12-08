---
type: comment
author: justyy
permlink: re-dehenne-projects-api-implementation-into-the-php-client-for-makerlog-20190312t200506241z
parent_author: dehenne
parent_permlink: projects-api-implementation-into-the-php-client-for-makerlog
root_author: dehenne
root_permlink: projects-api-implementation-into-the-php-client-for-makerlog
root_title: Projects API implementation into the PHP Client for Makerlog
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-12T20:05:09Z'
updated: '2019-03-12T20:05:09Z'
url: /utopian-io/@dehenne/projects-api-implementation-into-the-php-client-for-makerlog#@justyy/re-dehenne-projects-api-implementation-into-the-php-client-for-makerlog-20190312t200506241z
app: steemit/0.1
children: 1
votes: 25
payout: 10.949
---

Thank you for your contribution.

Your `isPrivate` (and also `isPublic` method seems a code smell to me because it has a general-exception-catcher.. This method should be as simple as `->private` and if there is exception e.g. getProjectData() is null, then let the exception be thrown and get caught earlier.. See [this post](https://helloacm.com/how-to-use-svn-blame-to-count-the-ugly-code-e-g-general-exceptions-for-each-developer-powershell-script/) for more details.

Your `isPublic()` could be just `return !this->isPrivate()` which removes the code duplication.

Code duplication for example, the Project and Product both have same implementation of `refresh()` could this be moved to a parent class?

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-2-2-2-1-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
