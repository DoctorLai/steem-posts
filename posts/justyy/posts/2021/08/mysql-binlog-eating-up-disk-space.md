---
type: post
author: justyy
permlink: mysql-binlog-eating-up-disk-space
title: MySQL BinLog Eating up Disk Space
category: mysql
tags: [mysql]
created: '2021-08-03T19:35:54Z'
updated: '2021-08-03T19:45:54Z'
url: /mysql/@justyy/mysql-binlog-eating-up-disk-space
app: steemit/0.2
format: markdown
children: 11
votes: 66
payout: 44.927
---

Got Disk Usage Alarms for 3 days in a row - even I have deleted some files.

Run ` find / -printf '%s %p\n'| sort -nr | head -10` to find out the 10 largest file and it turns out there are the bin logs used by mysql server.


Login to MYSQL server:
and delete log files older than 3 days
> PURGE BINARY LOGS BEFORE DATE(NOW() - INTERVAL 3 DAY) + INTERVAL 0 SECOND;

Set binlog to auto rotated (keep 3 days):
> SET GLOBAL binlog_expire_logs_seconds = 86400*3;


then add this to /etc/my.cnf

[mysqld]
expire_logs_days=3


[https://helloacm.com](https://helloacm.com)
