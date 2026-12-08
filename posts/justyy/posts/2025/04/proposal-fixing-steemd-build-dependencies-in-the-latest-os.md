---
type: post
author: justyy
permlink: proposal-fixing-steemd-build-dependencies-in-the-latest-os
title: 'Proposal: Fixing Steemd Build Dependencies in the Latest OS'
category: sps
tags: [sps, steem, steemit, steemitdev, docker, steemd, proposal]
created: '2025-04-08T09:23:00Z'
updated: '2026-03-28T22:36:57Z'
url: /sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmTpn6zUWdjGU29Nv3Lcn4E2hk2Ltx22mN52CCA33yVBJ5/image.png
children: 5
votes: 215
payout: 26.287
---

## Update - Please vote for merge!
[Proposal: Merging dev changes to main (DAO 98)](https://github.com/steemit/steem/issues/3709)

## Motivation
The [steemd codebase](https://github.com/steemit/steem) has not received significant updates for many years. As a result, its build system and dependencies have fallen behind modern operating systems and package managers. Today, compiling steemd on the latest environments is increasingly difficult due to outdated libraries and incompatibilities.

If this situation is not addressed, the consequences include:
1. New developers facing unnecessary barriers when trying to contribute.
2. Witnesses and RPC node operators struggling to keep their infrastructure current.
3. The risk of further technical debt accumulating, making future updates even harder.

By fixing the outdated build dependencies, we ensure that:
1. steemd can be compiled smoothly on modern Linux distributions.
2. The developer experience improves, encouraging new contributions and innovation.
3. Witnesses and node operators can reliably update and maintain their nodes.

This proposal is an important step toward modernizing the Steem ecosystem. Updating the build system reduces friction, strengthens decentralization, and supports the long-term sustainability of the blockchain.

## Vote to support!
If you think this is useful - please vote to support my proposal thanks! You can do it:
- https://steemitwallet.com/proposals
- https://steemworld.org/proposals
- https://steemdao.com/fund

**Please vote for Proposal 98 - Thank you!** 

## Update: [Fix Steem Build - Definitely Not An Easy Task](https://steemit.com/steem/@justyy/fix-steem-build-definitely-not-an-easy-task)

I've created an issue here: https://github.com/steemit/steem/issues/3691#issuecomment-2785025425

![image.png](https://cdn.steemitimages.com/DQmTpn6zUWdjGU29Nv3Lcn4E2hk2Ltx22mN52CCA33yVBJ5/image.png)

## SPS
The initial work for this project is expected to begin around 9 May 2025. Planned tasks include:

- Remove support for Ubuntu 18.04
- Add a Dockerfile for Ubuntu 20.04
- Add a Dockerfile for Ubuntu 22.04
- Add a Dockerfile for Ubuntu 24.04
- Add a Dockerfile for Azure Linux 3 (more diverse)
- Write a README with local build instructions
- Integrated with CI (need help from steemit team)
- Fixing code issues

## Estimation
Fixing issues may take time — it's a tedious but important process that requires attention to detail. Let's demonstrate to investors that active development is ongoing through consistent GitHub activity.

It takes more time to test and get PR merged.

![image.png](https://cdn.steemitimages.com/DQmdevLqQNXRqivG1At9vT3fWvKXRo1wZMLV8iPv8XqBXzA/image.png)

## Why Multiple OS?
Supporting the software across multiple OS variants is always a plus. In my experience, many users prefer not to rely on Docker.

## Progress Updates (Posts/Reports)
Here are the [progress updates](https://steemyy.com/witness-posts.php?s=Proposal).

- [Call for Vote: Fixing a Mess in Steemd](https://steemit.com/sps/@justyy/call-for-vote-fixing-a-mess-in-steemd)
- [Proposal #98 likely to get approved for funding (start in 2 days)](https://steemit.com/sps/@justyy/proposal-98-likely-to-get-approved-for-funding-start-in-2-days)
- [Fix Steem Build - Definitely Not An Easy Task](https://steemit.com/steem/@justyy/fix-steem-build-definitely-not-an-easy-task)
- [Project Official Starts: Fixing Steemd!](https://steemit.com/sps/@justyy/project-official-starts-fixing-steemd)
- [Proposal Progress: Cleaning up steemd repo](https://steemit.com/witness-activities/@justyy/proposal-progress-cleaning-up-steemd-repo)
- [Proposal Progress: Cleaning up and Fixing Four Docker Files](https://steemit.com/witnesscategory/@justyy/proposal-progress-cleaning-up-and-fixing-four-docker-files)
- [Proposal Progress: Compilation Failed due to OOM](https://steemit.com/witness-activities/@justyy/proposal-progress-compilation-failed-due-to-oom)
- [Proposal Progress: Updating README and Testing with Ubuntu 20.04](https://steemit.com/witnesscategory/@justyy/proposal-progress-updating-readme-and-testing-with-ubuntu-20-04)
- [Proposal Progress: Ubuntu20.04 Hangs](https://steemit.com/witnesscategory/@justyy/proposal-progress-ubuntu20-04-hangs)
- [Proposal Progress: CMake Boost Version Error & Target Missing (chain_test, plugin_test)](https://steemit.com/witness-activities/@justyy/proposal-progress-cmake-boost-version-error-and-target-missing-chaintest-plugintest)
- [Proposal Progress: 67% on Ubuntu20.04](https://steemit.com/witness-activities/@justyy/proposal-progress-67-on-ubuntu20-04)
- [Proposal Progress: 81% on Ubuntu20.04](https://steemit.com/witnesscategory/@justyy/proposal-progress-81-on-ubuntu20-04)
- [Proposal Progress: 91% on Ubuntu20.04](https://steemit.com/witness-activities/@justyy/proposal-progress-91-on-ubuntu20-04)
- [Proposal Progress: 95% on Ubuntu20.04](https://steemit.com/witnesscategory/@justyy/proposal-progress-95-on-ubuntu20-04)
- [Proposal Progress: Upgrading websocketpp and rocksdb](https://steemit.com/witness-activities/@justyy/proposal-progress-upgrading-websocketpp-and-rocksdb)
- [Proposal Progress: Trying Upgrading Boost in Ubuntu20.04](https://steemit.com/witness-activities/@justyy/proposal-progress-trying-upgrading-boost-in-ubuntu20-04)
- [Proposal Progress: Boost 1.78 Breaks many C++ code](https://steemit.com/witness-activities/@justyy/proposal-progress-boost-1-78-breaks-many-c-code)
- [Proposal Progress: Ubuntu 20.04 Compilation Succeeds, Tests Failing](https://steemit.com/witness-activities/@justyy/proposal-progress-ubuntu-20-04-compilation-succeeds-tests-failing)
- [Proposal Not Approved for Funding: Calling for Vote/Support](https://steemit.com/witness-activities/@justyy/proposal-not-approved-for-funding-calling-for-vote-support)
- [Boost C++ won't even install on a 2GB Server](https://steemit.com/blog/@justyy/boost-c-won-t-even-install-on-a-2gb-server)
- [Proposal Progress: The Main Branch is Broken](https://steemit.com/witness-activities/@justyy/proposal-progress-the-main-branch-is-broken)
- [Proposal Progress: steemd runs on Ubuntu20.04! (At least a good sign)](https://steemit.com/witness-activities/@justyy/proposal-progress-steemd-runs-on-ubuntu20-04-at-least-a-good-sign)
- [Proposal Progress: steemd runs on Ubuntu20.04 normally for TWO days](https://steemit.com/witness-activities/@justyy/proposal-progress-steemd-runs-on-ubuntu20-04-normally-for-two-days)
- [Proposal Progress: Downloading the Latest Snapshot to Test Block Generation](https://steemit.com/witness-activities/@justyy/proposal-progress-downloading-the-latest-snapshot-to-test-block-generation)
- [Proposal Progress: Generated Two Blocks in a Row on Ubuntu20.04 (WSL)](https://steemit.com/witness-activities/@justyy/proposal-progress-generated-two-blocks-in-a-row-on-ubuntu20-04-wsl)
- [Proposal Progress: Submodules Fixed but some code fixes are required](https://steemit.com/witness-activities/@justyy/proposal-progress-submodules-fixed-but-some-code-fixes-are-required)
- [Proposal Progress: Update to Latest CyoEncode](https://steemit.com/witness-activities/@justyy/proposal-progress-update-to-latest-cyoencode)
- [Proposal Progress: Testing steemd with curl](https://steemit.com/witness-activities/@justyy/proposal-progress-testing-steemd-with-curl)
- [Proposal Progress: Drafting the First PR: Refactor and Cleanup: Ubuntu20.04 and Remove](https://steemit.com/witness-activities/@justyy/proposal-progress-drafting-the-first-pr-refactor-and-cleanup-ubuntu20-04-and-remove-ubuntu18-04-3699)
- [Proposal Progress: Final Testing and Mark the PR Ready for Review](https://steemit.com/witness-activities/@justyy/proposal-progress-final-testing-and-mark-the-pr-ready-for-review)
- [Proposal Progress: Fix Submodules in Dockerfile](https://steemit.com/witness-activities/@justyy/proposal-progress-fix-submodules-in-dockerfile)
- [Proposal Progress: Start working on Dockerfile.ubuntu22.04](https://steemit.com/witness-activities/@justyy/proposal-progress-start-working-on-dockerfile-ubuntu22-04)
- [Proposal Progress: 68% Compilation on Ubuntu22.04](https://steemit.com/witness-activities/@justyy/proposal-progress-68-compilation-on-ubuntu22-04)
- [Proposal Progress: 70% Compilation on Ubuntu22.04](https://steemit.com/witness-activities/@justyy/proposal-progress-70-compilation-on-ubuntu22-04)
- [Proposal Progress: 92% Compilation on Ubuntu22.04](https://steemit.com/witness-activities/@justyy/proposal-progress-92-compilation-on-ubuntu22-04)
- [Proposal Progress: Merged Ubuntu20.04 to steemit/steem:dev](https://steemit.com/witness-activities/@justyy/proposal-progress-merged-ubuntu20-04-to-steemit-steem-dev)
- [Proposal Progress: Still working on Ubuntu22.04 (Compiles with default parameters)](https://steemit.com/witness-activities/@justyy/proposal-progress-still-working-on-ubuntu22-04-compiles-with-default-parameters)
- [Proposal Progress: Built and Tested OK on Ubuntu22.04, However...](https://steemit.com/witness-activities/@justyy/proposal-progress-built-and-tested-ok-on-ubuntu22-04-however)
- [Proposal Progress: Latest Changes Break Ubuntu20.04](https://steemit.com/witness-activities/@justyy/proposal-progress-latest-changes-break-ubuntu20-04)
- [Proposal Progress: secp256k1 may break the build](https://steemit.com/witness-activities/@justyy/proposal-progress-secp256k1-may-break-the-build)
- [Proposal Progress: Added Ubuntu 22.04 Support for steemd](https://steemit.com/witness-activities/@justyy/proposal-progress-added-ubuntu-22-04-support-for-steemd)
- [Proposal Progress: Start working on Ubuntu24.04 for steemd](https://steemit.com/witness-activities/@justyy/proposal-progress-start-working-on-ubuntu24-04-for-steemd)
- [Proposal Progress: Working closely with steemit inc to get PR reviewed](https://steemit.com/witness-activities/@justyy/proposal-progress-working-closely-with-steemit-inc-to-get-pr-reviewed)
- [Proposal Progress: 96% compiled on Ubuntu24.04](https://steemit.com/witness-activities/@justyy/proposal-progress-96-compiled-on-ubuntu24-04)
- [Proposal Progress: Well, rocksdb fails with warnings](https://steemit.com/witness-activities/@justyy/proposal-progress-well-rocksdb-fails-with-warnings)
- [Proposal Progress: PR 3700 (Ubuntu22.04) Merged](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3700-ubuntu22-04-merged)
- [Proposal Progress: Steemd Images of Both Ubuntu20.04 and Ubuntu24.04](https://steemit.com/witness-activities/@justyy/proposal-progress-steemd-images-of-both-ubuntu20-04-and-ubuntu24-04)
- [Proposal Progress: Compiling steemd on Ubuntu24.04 requires more memory](https://steemit.com/witness-activities/@justyy/proposal-progress-compiling-steemd-on-ubuntu24-04-requires-more-memory)
- [Proposal Progress: steemd now compiled at Ubuntu24.04](https://steemit.com/witness-activities/@justyy/proposal-progress-steemd-now-compiled-at-ubuntu24-04)
- [Proposal Progress: Testing steemd on Ubuntu24.04](https://steemit.com/witnesscategory/@justyy/proposal-progress-testing-steemd-on-ubuntu24-04)
- [Proposal Progress: Ubuntu24.04 PR Ready for Review](https://steemit.com/sps/@justyy/proposal-fixing-steemd-build-dependencies-in-the-latest-os)
- [Proposal Progress: PR 3701 is still under review + I am still working on fixing the tests](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3701-is-still-under-review-i-am-still-working-on-fixing-the-tests)
- [Proposal Progress: Proposal Re-approved and Latest Status](https://steemit.com/witness-activities/@justyy/proposal-progress-proposal-re-approved-and-latest-status)
- [Proposal Progress: Ubuntu24.04 PR Merged! Fixing Packages for AzureLinux](https://steemit.com/witness-activities/@justyy/proposal-progress-ubuntu24-04-pr-merged-fixing-packages-for-azurelinux)
- [Proposal Progress: Fixing Steemd Packages (tdnf) on AzureLinux](https://steemit.com/witness-activities/@justyy/proposal-progress-fixing-steemd-packages-tdnf-on-azurelinux)
- [Proposal Progress: Fixing Cmake on AzureLinux](https://steemit.com/witness-activities/@justyy/proposal-progress-fixing-cmake-on-azurelinux)
- [Proposal Progress: Steemd Compiles at AzureLinux3](https://steemit.com/witness-activities/@justyy/proposal-progress-steemd-compiles-at-azurelinux3)
- [Proposal Progress: Steem Builds and runs on AzureLinux3.](https://steemit.com/witness-activities/@justyy/proposal-progress-steem-builds-and-runs-on-azurelinux3)
- [Proposal Progress: Initial Testing of AzureLinux3 Code Changes and Test Image](https://steemit.com/witness-activities/@justyy/proposal-progress-initial-testing-of-azurelinux3-code-changes-and-test-image)
- [Proposal Progress: Basic steemd Testing Done for AzureLinux3](https://steemit.com/witness-activities/@justyy/proposal-progress-basic-steemd-testing-done-for-azurelinux3)
- [Proposal Progress: AzureLinux3 PR Opened and Next Steps](https://steemit.com/witness-activities/@justyy/proposal-progress-azurelinux3-pr-opened-and-next-steps)
- [Proposal Progress: Trying some Low-hanging Fruits (Compiling on ARM platform)](https://steemit.com/witness-activities/@justyy/proposal-progress-trying-some-low-hanging-fruits-compiling-on-arm-platform)
- [Proposal Progress: Steemd Compiled at Debian13 (Trixie)](https://steemit.com/witness-activities/@justyy/proposal-progress-steemd-compiled-at-debian13-trixie)
- [Proposal Progress: PR 3703 Drafted (Debian13 Trinix)](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3703-drafted-debian13-trinix)
- [Proposal Progress: Debian13 (Trinix) Image](https://steemit.com/witness-activities/@justyy/proposal-progress-debian13-trinix-image)
- [Proposal Progress: Tested Steemd on Debian13 (Trinix)](https://steemit.com/witness-activities/@justyy/proposal-progress-tested-steemd-on-debian13-trinix)
- [Proposal Progress: Fixing test_block_log](https://steemit.com/witness-activities/@justyy/proposal-progress-fixing-testblocklog)
- [Proposal Progress: Not Trival to Build Steemd on ARM64](https://steemit.com/witness-activities/@justyy/proposal-progress-not-trival-to-build-steemd-on-arm64)
- [Proposal Progress: Two PRs Merged](https://steemit.com/witness-activities/@justyy/proposal-progress-two-prs-merged)
- [Proposal Progress: PR 3703 (Compile steemd on Debian 13 (Trinx)) is now ready for review](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3703-compile-steemd-on-debian-13-trinx-is-now-ready-for-review)
- [Proposal Progress: Definitely Not Trivial to Make Steemd Work on ARM64](https://steemit.com/witness-activities/@justyy/proposal-progress-definitely-not-trivial-to-make-steemd-work-on-arm64)
- [Proposal Progress: PR 3705 Merged, and What is Next?](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3705-merged-and-what-is-next)
- [Proposal Progress: PR 3706 - Adding a Basic CI to Build all Dockerfiles](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3706-adding-a-basic-ci-to-build-all-dockerfiles)
- [Proposal Progress: Compiling Time vs Number of Threads](https://steemit.com/witnesscategory/@justyy/proposal-progress-compiling-time-vs-number-of-threads)
- [Proposal Progress: PR 3706 Merged](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3706-merged)
- [Proposal Progress: curation_weight_test Fails](https://steemit.com/witness-activities/@justyy/proposal-progress-curationweighttest-fails)
- [Proposal Progress: Many tests are already broken in main](https://steemit.com/witness-activities/@justyy/proposal-progress-many-tests-are-already-broken-in-main)
- [Proposal Progress: PR 3707 - Enable Basic Tests and Use 4 Theads to Build](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3707-enable-basic-tests-and-use-4-theads-to-build)
- [Proposal Progress: Investigating the Performance Degrade at Replay](https://steemit.com/witness-activities/@justyy/proposal-progress-investigating-the-performance-degrade-at-replay)
- [Proposal Progress: PR 3707 Merged](https://steemit.com/witness-activities/@justyy/proposal-progress-pr-3707-merged)
- [Proposal Progress: Proposal #98 "Officially" Ended](https://steemit.com/witness-activities/@justyy/proposal-progress-proposal-98-officially-ended)
- [Proposal: Merging dev changes to main (DAO 98)](https://steemit.com/steem/@justyy/proposal-merging-dev-changes-to-main-dao-98)

Last updated: 2026-03-26

## Pull Requests
1. [PR 3699](https://github.com/steemit/steem/pull/3699): **Merged** Ubuntu20.04
2. [PR 3700](https://github.com/steemit/steem/pull/3700): **Merged** Ubuntu22.04
3. [PR 3701](https://github.com/steemit/steem/pull/3701): **Merged** Ubuntu24.04
4. [PR 3702](https://github.com/steemit/steem/pull/3702): **Merged** AzureLinux3
5. [PR 3703](https://github.com/steemit/steem/pull/3703): **Merged** Debian13 (Trinix)
6. [PR 3704](https://github.com/steemit/steem/pull/3704): **Merged** Fix test_block_log
7. [PR 3705](https://github.com/steemit/steem/pull/3705): **Merged** Fixes and Refactor the Docker files
8. [PR 3706](https://github.com/steemit/steem/pull/3706): **Merged** Adding a Basic CI to Build steemd
9. [PR 3707](https://github.com/steemit/steem/pull/3707): **Merged** Enable Basic Tests and Use 4 Theads to Build

## Prebuilt Images
- docker pull **justyy/steem:debian13**
- docker pull **justyy/steem:azurelinux3**
- docker pull **justyy/steem:ubuntu24.04**
- docker pull **justyy/steem:ubuntu22.04**
- docker pull **justyy/steem:ubuntu20.04**

All prebuilt steemd images can be found at: https://hub.docker.com/r/justyy/steem/tags

## Vote to support!
If you think this is useful - please vote to support my proposal thanks! You can do it:
- https://steemitwallet.com/proposals
- https://steemworld.org/proposals
- https://steemdao.com/fund

**Please vote for Proposal 98 - Thank you!** 

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
- You can swap the STEEM/SBD to SOL Solana via [steem2sol](https://steemyy.com/steem2sol.php)!
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)


<a href="https://justyy.com/out/bmc"><img src="https://cdn.steemitimages.com/DQmbux3pRFf41cbK2yxTXS2pJMrkLSSwcFuhVTELz4XQ8sw/image.png" /></a>

## Support me,  thank you!
**[Why you should vote me? My contributions](https://steemit.com/witness-activities/@justyy/witness-vote-application-why-you-should-vote-me-thanks)**
Please vote me as a witness or set me as a proxy via https://steemitwallet.com/~witnesses

![image.png](https://cdn.steemitimages.com/DQmXXmCoY2PHfjumAbKhWWzbsMSUfn3aEZtMNgWTXoZ6EBq/image.png)
