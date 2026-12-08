---
type: post
author: justyy
permlink: how-to-remove-items-entries-with-specific-values-from-map-hashmap-object-in-java
title: How to Remove Items/Entries with Specific Values from Map/HashMap Object in Java?
category: programming
tags: [programming, wherein, wherein-daka, codeonsteem, whalepower, coding, witness, java]
created: '2020-08-18T21:07:33Z'
updated: '2020-08-18T21:07:33Z'
url: /programming/@justyy/how-to-remove-items-entries-with-specific-values-from-map-hashmap-object-in-java
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2018/12/2091E060-120E-4C44-BAA3-7E4E0DF7BD55.png
children: 7
votes: 136
payout: 23.932
---

https://helloacm.com/wp-content/uploads/2018/12/2091E060-120E-4C44-BAA3-7E4E0DF7BD55.png

In <a href="https://helloacm.com/using-javas-big-integer-to-compute-the-large-sum-of-one-hundred-50-digit-numbers/" title="Using Java’s Big Integer to Compute the Large Sum of One-hundred 50-digit Numbers">Java</a>, you can usually remove items or entries with some specific value from Map or HashMap object using traditional method:

```
public Map<String, String> removeItemByValue(Map<String, String> data, String value) {
  for (var key: data.keySet()) {
    if (data.get(key) == null) {
       data.remove(key);
    }
  }
  return data;
}
 
var data = new HashMap<String, String>();
data.put("a", "1");
data.put("b", "2");
data.put("c", "2");
removeItemByValue(data, null); 
// only prints a = 1
for (var key: data.keySet()) {
  System.out.println(key + "=" + data.get(key));
}
```

<h3>A Better Map-Item Removal Approach via using values()</h3>
The <em>values()</em> method in Map object actually returns a Collection view of the valujes that are contained in the map object. And the <em>remove</em> object return <em>null</em> when the item is not existent anymore. Thefore, we can use the following modern 1-liner in <a href="https://helloacm.com/how-do-you-test-getter-and-setter-interface-in-java-using-mockito-mocking/" title="How do you Test Getter and Setter Interface in Java using Mockito (Mocking)?">Java</a> to remove the items in a Map that have the specific value.

```
public Map<String, String> removeItemByValue(Map<String, String> data, String value) {
  while (data.values().remove(value)) ;
  return data;
}
```

To double check and verify that items are actually removed:

```
package com.helloacm;
 
import java.util.HashMap;
import java.util.Map;
 
public class Main {
    public static void main(String[] args) {
        var data = new HashMap<String, String>();
        data.put("a", "b");
        data.put("e", "2");
        data.put("f", "2");
        while (data.values().remove("2"));
        // prints "a"        
        for (Map.Entry<String, String> entry: data.entrySet()) {
            System.out.println(entry.getKey());
        }
    }
}
```

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Blog](https://helloacm.com/how-to-remove-items-entries-with-specific-values-from-map-hashmap-object-in-java/)
<hr/>

Every little helps! I hope this helps!

**Steem On!~**
------------------
- *[Computing & Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- *[VPS Database](https://anothervps.com/vps-database)*

If you like my work, please consider voting for me or [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), thanks!
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg
<BR/>
**Alternatively, you could [proxy to me](https://steemyy.com/witness-voting/?witness=justyy&action=proxy)  if you are too lazy to vote!**

Also: you can vote me at the tool I made:  https://steemyy.com/witness-voting/?witness=justyy
