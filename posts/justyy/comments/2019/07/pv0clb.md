---
type: comment
author: justyy
permlink: pv0clb
parent_author: techcoderx
parent_permlink: notification-bug-fixes-and-new-upload-endpoint-switcher-on-d-tube
root_author: techcoderx
root_permlink: notification-bug-fixes-and-new-upload-endpoint-switcher-on-d-tube
root_title: Notification bug fixes and new upload endpoint switcher on d.tube
depth: 1
category: dtube
tags: [dtube]
created: '2019-07-21T19:53:36Z'
updated: '2019-07-21T19:53:36Z'
url: /dtube/@techcoderx/notification-bug-fixes-and-new-upload-endpoint-switcher-on-d-tube#@justyy/pv0clb
app: steemit/0.1
children: 1
votes: 27
payout: 8.077
---

Thank you for your contribution.

1. there is a extra '1' at the [shuffle function](https://github.com/dtube/dtube/blob/31dbba72a41b3b62c60e8de1621b55daaa777b00/client/views/pages/upload/upload.js#L570) and you might consider using e.g. underscore to avoid re-inventing the wheel.
2. `Session.get('uploadEndpoint') === 'uploader.oneloved.tube'` could be extracted as it appears more than once.  The endpoint and the corresponding handler could be refactored.
3. comparing the error message e.g. [here](https://github.com/dtube/dtube/pull/103/files#diff-b22b3f327777c2d29bffefef892ef4cdR557) is not a good idea. You could use error code instead.
4. jslint/eslint prefers semi-colons.

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-1-3-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
