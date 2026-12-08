---
type: comment
author: justyy
permlink: re-to-the-sun-color-gradients-on-tracks-and-spans-flash-in-time-with-the-audio-being-played-a-new-feature-for-the-open-source-project-the-20190309t222331531z
parent_author: to-the-sun
parent_permlink: color-gradients-on-tracks-and-spans-flash-in-time-with-the-audio-being-played-a-new-feature-for-the-open-source-project-the
root_author: to-the-sun
root_permlink: color-gradients-on-tracks-and-spans-flash-in-time-with-the-audio-being-played-a-new-feature-for-the-open-source-project-the
root_title: 'COLOR GRADIENTS ON TRACKS AND SPANS FLASH IN TIME WITH THE AUDIO BEING PLAYED: a new feature for the open-source project The Amanuensis: Automated Songwriting and Recording'
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-09T22:23:33Z'
updated: '2019-03-09T22:23:33Z'
url: /utopian-io/@to-the-sun/color-gradients-on-tracks-and-spans-flash-in-time-with-the-audio-being-played-a-new-feature-for-the-open-source-project-the#@justyy/re-to-the-sun-color-gradients-on-tracks-and-spans-flash-in-time-with-the-audio-being-played-a-new-feature-for-the-open-source-project-the-20190309t222331531z
app: steemit/0.1
children: 2
votes: 20
payout: 12.437
---

Thank you very much for your contribution.

1. The post is well written and descriptive.
2. The `timelineGL.js` as I understand, you are modifying on somebody else' code, it would be nice to have a list of changes in the header comment.
3. `for(i = 1; i <= tracks; i++) {` a code smell that you forgot to put `var` or `let`, which could make `i` a global variable , same as the variable `a` in [line 737](https://github.com/to-the-sun/amanuensis/commit/cf660f559381512b5cef8b45079300e8bd8e7f6f#diff-22b2d3084fe7d5fb4dc338fd5f36d54aR737) which is just bad.
4. `new Array()` could be shortened as `[]`;
5. commented-out code in general is not a good idea, you 'd better just remove them.
6. Congratulations, you have introduced Javascript in this repro, could we unit test the changes you've made?

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-2-2-2-2-2-3-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
