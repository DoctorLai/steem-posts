---
type: post
author: justyy
permlink: coding-review-how-would-you-convert-this-goto
title: How would you convert this 'goto' ?
category: steemstem
tags: [steemstem, programming, coding, goto]
created: '2017-12-19T13:46:36Z'
updated: '2017-12-24T10:43:24Z'
url: /steemstem/@justyy/coding-review-how-would-you-convert-this-goto
app: steemit/0.1
format: markdown
children: 3
votes: 44
payout: 13.802
---

This is a legacy code snippet that uses the magic `goto`, which I find it very difficult to understand and [refactor](https://helloacm.com/code-refactoring-cc-unnecessary-loop-replaced-with-math-expression/).

```
doit:
   foreach (var line in dict.Values)
    {
        var pts = new List<PointF>();
        var rm = new Dictionary<string, LineData>();

        doSomething(line, dict, pts, ref rm);
        doSomethingWith(pts);

        foreach (var item in rm.Values)
        {
            dict.Remove(item.ToString());
        }

        goto doit;
    }
```

The [goto doit](https://helloacm.com/coding-review-how-would-you-convert-this-goto/) jumps outside the loop. It isn't that bad because `dict` will eventually be cleared so that it does not cause endless loop.

How would you rewrite this? See answer here: [https://helloacm.com/coding-review-how-would-you-convert-this-goto/](https://helloacm.com/coding-review-how-would-you-convert-this-goto/)
