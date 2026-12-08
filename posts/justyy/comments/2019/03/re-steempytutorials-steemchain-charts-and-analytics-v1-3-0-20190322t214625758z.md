---
type: comment
author: justyy
permlink: re-steempytutorials-steemchain-charts-and-analytics-v1-3-0-20190322t214625758z
parent_author: steempytutorials
parent_permlink: steemchain-charts-and-analytics-v1-3-0
root_author: steempytutorials
root_permlink: steemchain-charts-and-analytics-v1-3-0
root_title: SteemChain - Charts & Analytics V1.3.0
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2019-03-22T21:46:30Z'
updated: '2019-03-22T21:46:30Z'
url: /utopian-io/@steempytutorials/steemchain-charts-and-analytics-v1-3-0#@justyy/re-steempytutorials-steemchain-charts-and-analytics-v1-3-0-20190322t214625758z
app: steemit/0.1
children: 2
votes: 23
payout: 11.896
---

Thank you for your contribution.

1. I can see you have split the `operations.py` as recommended in your last utopian post, this looks good. It is recommended that you start to add unit tests to cover these changes.
2. `import *` is in general not a good idea. I can understand it is handy, but as your project grows, so is the module dependency, and sometimes same function names will become probromatic especially if there is no namespace.
3. In Javascript, use `===` instead of `==`.
4. You might want to replace the big chunks of `if .. else if..` using the following styles:
```
def switch_demo(argument):
    switcher = {
        1: "January",
        2: "February",
        3: "March",
        4: "April",
        5: "May",
        6: "June",
        7: "July",
        8: "August",
        9: "September",
        10: "October",
        11: "November",
        12: "December"
    }
    print switcher.get(argument, "Invalid month")
```

Your contribution has been evaluated according to [Utopian policies and guidelines](https://join.utopian.io/guidelines), as well as a predefined set of questions pertaining to the category.

To view those questions and the relevant answers related to your post, [click here](https://review.utopian.io/result/3/2-3-2-2-0-2-2-).

---- 
Need help? Chat with us on [Discord](https://discord.gg/uTyJkNm).

[[utopian-moderator]](https://join.utopian.io/)
