---
type: post
author: justyy
permlink: golang-command-line-tool-to-sort-strings
title: 'GoLang: Command Line Tool to Sort Strings'
category: golang
tags: [golang, programming, sct, blog, whalepower, upmefund, zzan, palnet]
created: '2021-06-30T08:27:12Z'
updated: '2021-06-30T08:27:12Z'
url: /golang/@justyy/golang-command-line-tool-to-sort-strings
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 2
votes: 188
payout: 32.384
---

We can <a href="https://helloacm.com/teaching-kids-programming-insertion-index-in-sorted-list-bisect_right/" title="Teaching Kids Programming – Insertion Index in Sorted List (bisect_right)">sort</a> a list of given strings from stdin and output to stdout using the following GoLang:

```
package main

import (
	"fmt"
	"bufio"
	"os"
	"sort"
	"strings"
)

func main() {
	reader := bufio.NewReader(os.Stdin)
	var data = []string{}
	for true {
		s, _ := reader.ReadString('\n')
		s = strings.Trim(s, "\n")
		if len(s) == 0 {
			break
		}
		data = append(data, s)
	}
	sort.Strings(data)
	for _, a := range data {
		fmt.Println(a)
	}
}
```

The list of string <em>data</em> is constructed from <a href="https://helloacm.com/golang-command-line-unique-tool-read-from-keyboard/" title="GoLang: Command Line Unique Tool (Read from Keyboard)">os.Stdin</a> line by line. And we call sort.Strings to sort them alphabetically in ascending order. Then we iterate over the sorted list and print them out to standard output.

For example:

```
$ go run sort.go
aaa
ccc
bbb
Ctrl + D
aaa
bbb
ccc
```


Reposted to [Blog](https://helloacm.com/golang-command-line-tool-to-sort-strings/)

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
