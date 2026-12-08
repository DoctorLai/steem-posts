---
type: post
author: justyy
permlink: should-you-use-a-magic-number-in-unit-tests
title: Should you use a magic number in unit tests?
category: programming
tags: [programming, coding, steemstem, magic-number, unit-tests]
created: '2017-12-01T12:33:30Z'
updated: '2017-12-01T12:52:06Z'
url: /programming/@justyy/should-you-use-a-magic-number-in-unit-tests
app: steemit/0.1
format: markdown
children: 2
votes: 53
payout: 18.596
---

Magic numbers are not good, we want to avoid them as much as we can. However, there is [one exception](https://helloacm.com/should-you-use-a-magic-number-in-unit-tests/), as described in the following [C# example](https://helloacm.com/c-when-did-you-read-the-using-directive-section-on-the-top-of-each-file/):

```
[Test]
public void GivenSomething_WhenDestinationIndexSetTo5000_ThenIsSomethingTrue()
{
  var layout = new Layout() { DestinationFloorIndex = 5000};
  Assert.That(layout.IsSomething, Is.True);
}
```

This is some code review that I came across today. Some engineers may not like the magic numbers even in the [unit tests](https://helloacm.com/using-fluentassertions-library-to-write-a-better-unit-test-in-net-c/). But, I think it is ok in this case because:

What the author was trying to avoid here was writing a test that proves the const defined in Layout.ID is equal to itself by using the value specified. That way if someone changes the Const value then a least his/her test will fail forcing the developer who made the change to think twice before actually changing it. This is why the number is stated in the name of the test method.

What do you think?
