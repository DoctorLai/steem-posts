---
type: post
author: justyy
permlink: learning-golang-a-command-line-http-client-tool-to-grab-url-contents
title: 'Learning GoLang: A Command-Line HTTP Client Tool to Grab URL Contents'
category: programming
tags: [programming, golang, upmefund, whalepower, sct, blog, palnet, tutorial]
created: '2021-06-16T08:35:12Z'
updated: '2021-06-16T08:35:12Z'
url: /programming/@justyy/learning-golang-a-command-line-http-client-tool-to-grab-url-contents
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 0
votes: 58
payout: 18.497
---

GoLang provides HTTP client library. We can import the "net/http" to make a HTTP Get. Then we can use the bufio.NewScanner to print the content Line by Line or we can directly print out the content using fmt.Print(response.Body).

We can take a paramter of URL string at command line using the os.Args (which contains the program path).

If there is any error, we can throw errors using the panic function. And we can set return/exit code using os.Exit() function.

We can convert the status string into Integer using strconv.Atoi function. We can use the strings.Fields or strings.<a href="https://helloacm.com/teaching-kids-programming-set-split-algorithm/" title="Teaching Kids Programming – Set Split Algorithm">Split</a>(str, delimier) to split a string by whitespaces.

Overall, the GoLang command line <a href="https://helloacm.com/php-function-to-get-http-response-code-status-of-a-url/" title="PHP Function to Get HTTP Response Code (Status) of a URL">HTTP</a> tool source code is as follows:

```
package main

import (
	"bufio"
	"fmt"
	"net/http"
	"os"
)

func main() {
	if len(os.Args) == 1 {
		panic("Need a URL parameter")
		os.Exit(1)
	}
	var url = os.Args[1]

	resp, err := http.Get(url)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	scanner := bufio.NewScanner(resp.Body)
	for i := 0; scanner.Scan(); i++ {
		fmt.Println(scanner.Text())
	}
	if err := scanner.Err(); err != nil {
		panic(err)
	}

	//var v = strings.Fields(resp.Status)
	//intVar, err := strconv.Atoi(v[0])

	fmt.Println("Status = " + resp.Status)
	os.Exit(0)
}
```

Example usage:

```
$ go run url.go https://helloacm.com/api/phpver
"7.3.14-6+ubuntu18.04.1+deb.sury.org+1"
Status = 200 OK
```

Reposted to [Blog](https://helloacm.com/golang-a-command-line-http-client-tool-to-grab-url-contents/)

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
1. [Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)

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
