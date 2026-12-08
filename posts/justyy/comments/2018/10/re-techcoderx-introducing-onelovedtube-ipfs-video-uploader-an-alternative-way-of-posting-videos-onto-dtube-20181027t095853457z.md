---
type: comment
author: justyy
permlink: re-techcoderx-introducing-onelovedtube-ipfs-video-uploader-an-alternative-way-of-posting-videos-onto-dtube-20181027t095853457z
parent_author: techcoderx
parent_permlink: introducing-onelovedtube-ipfs-video-uploader-an-alternative-way-of-posting-videos-onto-dtube
root_author: techcoderx
root_permlink: introducing-onelovedtube-ipfs-video-uploader-an-alternative-way-of-posting-videos-onto-dtube
root_title: 'Introducing OneLoveDTube IPFS Video Uploader: An alternative way of posting videos onto DTube'
depth: 1
category: onelovedtube
tags: [onelovedtube]
created: '2018-10-27T09:58:54Z'
updated: '2018-10-27T09:58:54Z'
url: /onelovedtube/@techcoderx/introducing-onelovedtube-ipfs-video-uploader-an-alternative-way-of-posting-videos-onto-dtube#@justyy/re-techcoderx-introducing-onelovedtube-ipfs-video-uploader-an-alternative-way-of-posting-videos-onto-dtube-20181027t095853457z
app: steemit/0.1
children: 2
votes: 16
payout: 10.346
---

Thank you for your contribution. 

1. It looks to me that [uploader.js](https://github.com/techcoderx/ipfsVideoUploader/blob/master/client/uploader.js) at client side so it is possible that users could modify the `beneficiaries` value?
2. `generatePermlink` is not random enough, there may be collision. It is better to provide something more universal unique randomness e.g. GUID
3.  `Shell.exec` may expose security issues if you don't check and wrap your parameters e.g. filename
4. It is not necessary to upload `node_modules` to git.

Overall, nice piece of work!

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2222232).

---- 
Need help? Write a ticket on https://support.utopian.io/. 
Chat with us on [Discord](https://discord.gg/uTyJkNm). 
[[utopian-moderator]](https://join.utopian.io/)
