---
type: comment
author: justyy
permlink: re-rycharde-brainsteem-mathematics-challenges-integer-powers-function-20180717t081630378z
parent_author: rycharde
parent_permlink: brainsteem-mathematics-challenges-integer-powers-function
root_author: rycharde
root_permlink: brainsteem-mathematics-challenges-integer-powers-function
root_title: 'Brainsteem Mathematics Challenges: Integer Powers Function'
depth: 1
category: mathematics
tags: [mathematics]
created: '2018-07-17T08:16:51Z'
updated: '2018-07-17T08:16:51Z'
url: /mathematics/@rycharde/brainsteem-mathematics-challenges-integer-powers-function#@justyy/re-rycharde-brainsteem-mathematics-challenges-integer-powers-function-20180717t081630378z
app: steemit/0.1
children: 1
votes: 7
payout: 0.032
---

```v = 0
a = 0
b = 0

For x = 1 to 79
	y = 80 - x
	f = x^y
	If f > v Then
		v = f
		a = x
		b = y
	End If
Next

WScript.Echo a & "^" & b
```

prints **20^60**

Thanks for witness vote by the way. ^_^
