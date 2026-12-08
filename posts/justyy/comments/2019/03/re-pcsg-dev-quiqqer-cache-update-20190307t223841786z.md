---
type: comment
author: justyy
permlink: re-pcsg-dev-quiqqer-cache-update-20190307t223841786z
parent_author: pcsg-dev
parent_permlink: quiqqer-cache-update
root_author: pcsg-dev
root_permlink: quiqqer-cache-update
root_title: QUIQQER - Cache Update
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-07T22:38:45Z'
updated: '2019-03-07T22:38:45Z'
url: /utopian-io/@pcsg-dev/quiqqer-cache-update#@justyy/re-pcsg-dev-quiqqer-cache-update-20190307t223841786z
app: steemit/0.1
children: 2
votes: 22
payout: 15.808
---

Thank you for your contribution @pcsg-dev and I can see that it takes efforts to understand and fix the problems even the fix may not look complicated.

For the caching,  it is expected that the users coming from different regions should be cached into different places. You can take country-code to differentiate the path of the caching. 

You might want to use third party caching plugins or services such as Cloudflare.

The pattern (reg) you are looking for may be too strict? Have you considered extra spaces/single quotes in the following?

```
/<script id="quiqqer-user-defined">(.*)<\/script>/Uis
```

Similarly, will there be a problem for `text/javascript` ?

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-2-2-1-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
