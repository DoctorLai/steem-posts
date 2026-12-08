---
type: post
author: justyy
permlink: golang-command-line-unique-tool-read-from-keyboard
title: 'GoLang: Command Line Unique Tool (Read from Keyboard)'
category: golang
tags: [golang, programming, sct, whalepower, blog, upmefund, zzan, palnet]
created: '2021-06-27T10:44:33Z'
updated: '2021-06-27T10:44:33Z'
url: /golang/@justyy/golang-command-line-unique-tool-read-from-keyboard
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 3
votes: 216
payout: 34.599
---

The linux <em>uniq</em> filters adjacent duplicate lines and then output to standout. Most of the times, we want only the unique lines, and thus we have to combine the uniq command with sort. We can use GoLang to implement a uniq tool that will only output the unique entries to stdout from stdin.

We use the bufio.NewReader to construct a reader from os.Stdin. Then, we can read a string/line from stdin using ReadString('\n'). Then, we use strings.Trim(s, '\n') to <a href="https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-cut-trim-a-binary-search-tree/" title="Teaching Kids Programming – Recursive Algorithm to Cut/Trim a Binary Search Tree">trim</a> the line-return. And we put the line into a hash map. 

When the line is empty - we iterate over the map using := range syntax and print out the keys (unique lines).

```
package main

import (
	"fmt"
	"bufio"
	"os"
	"strings"
)

func main() {
	reader := bufio.NewReader(os.Stdin)
	var data = make(map[string]bool)
	for true {
		s, _ := reader.ReadString('\n')
		s = strings.Trim(s, "\n")
		if len(s) == 0 {
			break
		}
		data[s] = true
	}
	for a, _ := range data {
		fmt.Println(a)
	}
}
```

For example - combined with the <a href="https://helloacm.com/golang-full-permutation-command-line-tool/" title="GoLang: Full Permutation Command Line Tool">Full Permutation tool</a>:

```
$ ./perm.sh 112 | go run uniq.go
112
121
211
```

Reposted to [Blog](https://helloacm.com/golang-command-line-unique-tool-read-from-keyboard/)



^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
## NEW! [Following my Trail (Upvote or/and Downvote)](https://steemit.com/witness-category/@justyy/following-my-trail-upvote-or-and-downvote-by-authorizing-posting-key-to-me)


Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Video Downloader](https://weibomiaopai.com/download-video-parser.php)
- [Steem Blockchain Tools](https://steemyy.com)
- [Free Cryptos API](https://steemit.com/witness-category/@justyy/serverless-api-to-query-the-cryptos-and-fiat)
- [VPS Database](https://anothervps.com/vps-database/)
- [Computing Technology Blog](https://helloacm.com)
- [A few useless tools](https://helloacm.com/tools/)
- [And some other online software/tools](https://steakovercooked.com/Software.Home)
- [Merge Files/Videos](https://slowapi.com/merge-videos/)
- [LOGO Turtle Programming Chrome Extension](https://chrome.google.com/webstore/detail/logo-turtle-graphics/dcoeaobaokbccdcnadncifmconllpihp)
- [Teaching Kids Programming - Youtube Channel](https://www.youtube.com/channel/UCK2ugmUOoYne1qQfSAph4nQ?view_as=subscriber) and [All Contents](https://github.com/DoctorLai/Teaching-Kids-Programming/blob/main/README.md)

#### Delegation Service
[Important Update of Delegation Service!](https://steemit.com/witness-category/@justyy/important-update-of-delegation-service)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
