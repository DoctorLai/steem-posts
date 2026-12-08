---
type: comment
author: justyy
permlink: re-creatrixity-adonis-auth-scaffold-development-update-api-http-client-authentication-code-generation-20190314t212110987z
parent_author: creatrixity
parent_permlink: adonis-auth-scaffold-development-update-api-http-client-authentication-code-generation
root_author: creatrixity
root_permlink: adonis-auth-scaffold-development-update-api-http-client-authentication-code-generation
root_title: 'Adonis-Auth-Scaffold Development Update: Api/HTTP Client Authentication Code Generation'
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-14T21:21:15Z'
updated: '2019-03-14T21:21:15Z'
url: /utopian-io/@creatrixity/adonis-auth-scaffold-development-update-api-http-client-authentication-code-generation#@justyy/re-creatrixity-adonis-auth-scaffold-development-update-api-http-client-authentication-code-generation-20190314t212110987z
app: steemit/0.1
children: 2
votes: 23
payout: 10.208
---

Thank you for your contribution.

You probably can use a single variable `mode` (which can be enum) to determine if it is API or REST, which will make the logics a lot simpler.

The [copyAppStarterFiles](https://github.com/creatrixity/adonis-auth-scaffold/blob/1c098fba002f3354842fb2067412b98a4fc0b8b1/commands/MakeAuth.js#L311) appears to me requiring a parameter client, but on the code, it passes nothing, do this code work?

For the line append/prepend, have you considered the line endings on Linux, Windows or MAC? `\n`, `\n\r` or `\r`?

You may want to check if a file has been prepended using a better approach rather than `if (fileContents[lineNumber] === lineContent) return;` . 

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-2-1-2-2-1-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
