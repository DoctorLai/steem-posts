---
type: comment
author: justyy
permlink: re-tvb-in-grouping-nested-query-the-clause-for-ordering-is-invalid-20180129t105752361z
parent_author: tvb
parent_permlink: in-grouping-nested-query-the-clause-for-ordering-is-invalid
root_author: tvb
root_permlink: in-grouping-nested-query-the-clause-for-ordering-is-invalid
root_title: In grouping nested query, the clause for ordering is invalid.
depth: 1
category: utopian-io
tags: [utopian-io]
created: '2018-01-29T10:57:54Z'
updated: '2018-01-29T10:58:30Z'
url: /utopian-io/@tvb/in-grouping-nested-query-the-clause-for-ordering-is-invalid#@justyy/re-tvb-in-grouping-nested-query-the-clause-for-ordering-is-invalid-20180129t105752361z
app: steemit/0.1
children: 0
votes: 3
payout: 0.762
---

Your contribution cannot be approved because it does not follow the [Utopian Rules](https://utopian.io/rules).

Hi this is not a bug. Your correct SQL should be 

```
SELECT * FROM ( 
	SELECT 
		permlink,
		TIMESTAMP,
       ROW_NUMBER() OVER (PARTITION BY permlink ORDER BY timestamp DESC) as col 
FROM sbds_tx_comments where author='tvb' and permlink NOT LIKE  're%' and TIMESTAMP >  '2018-01-24 00:00:00' ) as x  
WHERE x.col = 1 
order by TIMESTAMP desc
```

![](https://steemitimages.com/DQmRkEKXF9fRHtgfcDHAza1NbBoHEWy9DJdM7TgtRfubUqT/image.png)


You can contact us on [Discord](https://discord.gg/uTyJkNm).
**[[utopian-moderator]](https://utopian.io/moderators)**
