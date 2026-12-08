---
type: comment
author: justyy
permlink: re-nawab69-steemtools-rest-api-has-been-released-20190305t215941627z
parent_author: nawab69
parent_permlink: steemtools-rest-api-has-been-released
root_author: nawab69
root_permlink: steemtools-rest-api-has-been-released
root_title: SteemTools Rest API has been Released
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-05T21:59:42Z'
updated: '2019-03-05T21:59:42Z'
url: /utopian-io/@nawab69/steemtools-rest-api-has-been-released#@justyy/re-nawab69-steemtools-rest-api-has-been-released-20190305t215941627z
app: steemit/0.1
children: 1
votes: 22
payout: 12.875
---

Thank you @nawab69 for your contribution!.

1. I can see you are wrapping APIs upon the official full node - which you might want to extract that into a common configuration - if the node fails, you may want to have a fall-over mechanism to try next one.
2. The header should really be before your *echo*. Otherwise, depending on network latency, sometimes the browsers may have a warning.
3. Your APIs are not unit tested - could be good to have some tests
4. You don't need the `?>` which is recommended in API, otherwise, you might accidently put extra blank lines after - which will be valid HTML outputs, and you don't want that.
5. Your `curl` code could be extracted into a function/class - this is to remove code duplication in your APIs.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
