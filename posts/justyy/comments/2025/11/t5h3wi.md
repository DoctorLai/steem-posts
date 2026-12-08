---
type: comment
author: justyy
permlink: t5h3wi
parent_author: etainclub
parent_permlink: build-steemd-on-raspberry-4b-8g-failed-for-now-on-ubuntu-20-04
root_author: etainclub
root_permlink: build-steemd-on-raspberry-4b-8g-failed-for-now-on-ubuntu-20-04
root_title: Build steemd on Raspberry 4B (8G) - failed for now on Ubuntu 20.04
depth: 1
category: hive-192037
created: '2025-11-09T19:09:54Z'
updated: '2025-11-09T22:15:54Z'
url: /hive-192037/@etainclub/build-steemd-on-raspberry-4b-8g-failed-for-now-on-ubuntu-20-04#@justyy/t5h3wi
app: steemit/0.2
children: 2
votes: 1
payout: 0.264
---

I am glad to share that, four years later, steemd can now be built on:
- ubuntu20.04
- ubuntu22.04
- ubuntu24.04
- azurelinux3
- debian13

All images are built and can be accessed via https://hub.docker.com/r/justyy/steem/tags

```bash
docker pull justyy/steem:debian13
docker pull justyy/steem:azurelinux3
docker pull justyy/steem:ubuntu24.04
docker pull justyy/steem:ubuntu22.04
docker pull justyy/steem:ubuntu20.04
```

PRs to make this happen thanks to [SPS](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)
- https://github.com/steemit/steem/pull/3705
- https://github.com/steemit/steem/pull/3704
- https://github.com/steemit/steem/pull/3703
- https://github.com/steemit/steem/pull/3702
- https://github.com/steemit/steem/pull/3701
- https://github.com/steemit/steem/pull/3700
- https://github.com/steemit/steem/pull/3699
