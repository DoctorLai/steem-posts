---
type: post
author: justyy
permlink: the-java-method-to-read-content-of-file-into-a-string
title: The Java Method to Read Content of File into a String
category: programming
tags: [programming, sct, whalepower, blog, palnet, zzan, upfundme, actnearn]
created: '2021-07-04T09:13:39Z'
updated: '2021-07-04T09:13:39Z'
url: /programming/@justyy/the-java-method-to-read-content-of-file-into-a-string
app: steemit/0.2
format: markdown
image: https://steemyy.com/images/vote-for-justyy.jpg
children: 0
votes: 216
payout: 31.778
---

The following FileUtils.readFile takes a file path, and a second paramter charset - then it will read the content of the file and return as a string. This is a handy method similar to <a href="https://helloacm.com/file_put_contents-substitute-in-php/" title="File_put_contents substitute in PHP">file_get_contents</a> in PHP.

```
class FileUtils {
    public static String readFile(String path, String charSet) {
        var s = new StringBuffer();
        if (charSet == null || charSet.isBlank() || charSet.isEmpty()) {
            charSet = "UTF-8";
        }
        try (var reader = new BufferedReader(new InputStreamReader(new FileInputStream(path), charSet))) {
            var ts = "";
            while ((ts = reader.readLine()) != null) {
                s.append(ts + System.lineSeparator());
            }
            return s.toString();
        } catch (IOException e) {
            System.err.println(e);
        }
        return null;
    }
}
```

The charset if left blank or null, will be set to "UTF-8". The file is opened via FileInputStream, InputStreamReader and BufferedReader. And the content is put into a StringBuffer.

Reposted to [Blog](https://helloacm.com/the-java-method-to-read-content-of-file-into-a-string/)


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
