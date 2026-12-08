---
type: comment
author: justyy
permlink: re-tvb-re-justyy-sql-software-engineer-interview-question-the-second-highest-20170809t184828372z
parent_author: tvb
parent_permlink: re-justyy-sql-software-engineer-interview-question-the-second-highest-20170809t180651669z
root_author: justyy
root_permlink: sql-software-engineer-interview-question-the-second-highest
root_title: 软件工程师数据库面试技巧之 SQL中的第二名记录 Software Engineer Interview Question - The Second Highest
depth: 2
category: cn
tags: [cn]
created: '2017-08-09T18:48:27Z'
updated: '2017-08-09T18:48:27Z'
url: /cn/@justyy/sql-software-engineer-interview-question-the-second-highest#@justyy/re-tvb-re-justyy-sql-software-engineer-interview-question-the-second-highest-20170809t184828372z
app: steemit/0.1
children: 5
votes: 0
payout: 0
---

但是当第二高记录不存在时, 该SQL返回空而不是 null.  
刚试了一下，用 group + order
select Salary as SecondHighestSalary from Employee group by Salary order by Salary limit 1,1 
Input: {"headers": {"Employee": ["Id", "Salary"]}, "rows": {"Employee": [[1, 100]]}}
Output: {"headers": ["SecondHighestSalary"], "values": []}
Expected: {"headers": ["SecondHighestSalary"], "values": [[null]]}
