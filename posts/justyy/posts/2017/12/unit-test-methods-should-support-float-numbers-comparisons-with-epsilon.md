---
type: post
author: justyy
permlink: unit-test-methods-should-support-float-numbers-comparisons-with-epsilon
title: 'Suggestion: VBSUnit should support floating methods'
category: utopian-io
tags: [utopian-io, vbscript, unit-test]
created: '2017-12-09T18:30:18Z'
updated: '2017-12-14T11:18:18Z'
url: /utopian-io/@justyy/unit-test-methods-should-support-float-numbers-comparisons-with-epsilon
app: steemit/0.1
format: markdown
children: 4
votes: 44
payout: 11.431
---

[VBSUnit](https://github.com/valeriofarias/vbsunit) is a [VBScript Unit Testing](https://helloacm.com/writing-unit-tests-in-vbscript/) Framework. Currently, it supports the following test methods for [VBScript](https://isvbscriptdead.com):

- assert_equal expected, actual, message 
- assert_not_equal expected, actual, message
- assert_match expected_pattern, actual, message  'regex
- assert_true asserted, message
- assert_false asserted, message

However, for floating number, the direct comparisons are often considered as strict and wrong.  I am proposing the methods`assert_equal_eps` and `assert_not_equal_eps` to be added to the Github repro.

For more information, please see [this post](https://helloacm.com/unit-test-methods-should-support-float-numbers-comparisons-with-epsilon/) 

<br /><hr/><em>Posted on <a href="https://utopian.io/utopian-io/@justyy/unit-test-methods-should-support-float-numbers-comparisons-with-epsilon">Utopian.io -  Rewarding Open Source Contributors</a></em><hr/>
