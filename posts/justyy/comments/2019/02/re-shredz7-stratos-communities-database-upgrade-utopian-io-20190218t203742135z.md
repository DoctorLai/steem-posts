---
type: comment
author: justyy
permlink: re-shredz7-stratos-communities-database-upgrade-utopian-io-20190218t203742135z
parent_author: shredz7
parent_permlink: stratos-communities-database-upgrade-utopian-io
root_author: shredz7
root_permlink: stratos-communities-database-upgrade-utopian-io
root_title: Stratos Communities Database Upgrade - Utopian.io
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-02-18T20:37:42Z'
updated: '2019-02-18T20:37:42Z'
url: /utopian-io/@shredz7/stratos-communities-database-upgrade-utopian-io#@justyy/re-shredz7-stratos-communities-database-upgrade-utopian-io-20190218t203742135z
app: steemit/0.1
children: 2
votes: 20
payout: 14.587
---

Thank you for your contribution @shredz7 !

AFAIK, SQLite is relational DBMS which may not be so scalable. The new way of writing the query e.g. using the  Sequelize is in fact very much alike the NoSQL such as MongoDB - which is scalable by its nature. 

Maybe you can extract all the database logics into a separate module/class which provides the interface for querying database whether it is sqlite or sequelize - in other words, implementation - dependent. 

You could also use async/await to replace your Promise syntax. The DB logging can be also handled separatedly.

How do you ensure the upgrade is safe? I would expect the unit tests that give you some confidences.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-1-0-1-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
