---
type: post
author: justyy
permlink: step-by-step-development-guide-for-tron-app-on-ledger-hardware-wallet
title: Step by Step Development Guide for Tron App on Ledger Hardware Wallet
category: tron
tags: [tron, ledger, tutorial, programming, whalepower, steem, steemdev, sct]
created: '2021-06-18T13:16:00Z'
updated: '2021-06-18T13:16:00Z'
url: /tron/@justyy/step-by-step-development-guide-for-tron-app-on-ledger-hardware-wallet
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmaiXm4QceNHeMrGETLTqwrPnfSd5wffFuvn325S9ciAG2/image.png
children: 7
votes: 79
payout: 15.556
---

This is a step-by-step tutorial to test Tron App code on Ledger Hardware Wallet. It is based on Ledger Nano S - but should also work for other hardware wallets such as Nano X

# Prerequisites
You need to have hardware wallets (at least one).
1. https://shop.ledger.com/pages/ledger-nano-x
2. https://shop.ledger.com/products/ledger-nano-s

Fork and clone https://github.com/LedgerHQ/app-tron

### Development OS
We can develop using Windows, MAC or Linux. But Linux (Ubuntu) is preferred.  Virtual Machine is a good idea such as VirtualBox

Download Ubuntu: https://ubuntu.com/download/desktop

# Fork and Compile
1. git clone https://github.com/LedgerHQ/app-tron
2. Download `clang` (for ARM) and unzip it
>  wget -c "https://releases.llvm.org/9.0.0/clang+llvm-9.0.0-x86_64-linux-gnu-ubuntu-18.04.tar.xz"
3. unzip it via
> tar -xvf "clang+llvm-9.0.0-x86_64-linux-gnu-ubuntu-18.04.tar.xz"
4. Download prebuilt gcc
>  wget -c "https://developer.arm.com/-/media/Files/downloads/gnu-rm/10-2020q4/gcc-arm-none-eabi-10-2020-q4-major-x86_64-linux.tar.bz2?revision=ca0cbf9c-9de2-491c-ac48-898b5bbc0443&la=en&hash=68760A8AE66026BCF99F05AC017A6A50C6FD832A"
5. Unzip it
>  tar -xvjf "the tar.bz2 file you downloaded in step 4"
6. rename both folders
>  mv clang+llvm-9.0.0-x86_64-linux-gnu-ubuntu-18.04 clang-arm-fropi
>  mv gcc-arm-none-eabi-10-2020-q4-major gcc-arm-none-eabi-5_3-2016q1

# Setting up the SDK
Now that you have your toolchain set up, you need to download / clone the SDK for the appropriate Ledger device you’re working with. Make sure you checkout the tag matching your firmware version.

1. Ledger Nano S SDK: https://github.com/LedgerHQ/nanos-secure-sdk
2. Ledger Nano X SDK: https://github.com/LedgerHQ/nanox-secure-sdk
3. Ledger Blue SDK: https://github.com/LedgerHQ/blue-secure-sdk

Finally, link the environment variable BOLOS_SDK to the SDK you downloaded.
> export BOLOS_SDK='/path/to/sdk'
> //for example, /home/justyy/tron/nanos-secure-sdk

Also, 

>  export BOLOS_ENV='/path/to/your/workspace' 
> //this is one directory up where you cloned app-tron

# Install Dependency
> sudo apt install libncurses5
> sudo pip3 install ledgerblue
> sudo pip install ledgerblue

# Change python to python3 in Makefile
![image.png](https://cdn.steemitimages.com/DQmaiXm4QceNHeMrGETLTqwrPnfSd5wffFuvn325S9ciAG2/image.png)

# Make some code changes
For example, let's modify the text at src/main.c

![image.png](https://cdn.steemitimages.com/DQmQubgZ1AYXyFpdHLFi8f6kE9UzVk3JmViA1PDN95bPjyE/image.png)

Run `make load` to compile your latest changes:


![image.png](https://cdn.steemitimages.com/DQmZs3UHiCYz9o9JBDX13pKbnFJtK4UPWgSP6mDmAzM9xMj/image.png)


"No dongle found" means that you need to plugin the Ledger Wallet.

# Testing
Allow Unsafe Manager
![b18392959c954d027b8b14138477c57.jpg](https://cdn.steemitimages.com/DQmeeyxji9jQoDEdGaz4StmCGg64LCS91QXTiis63Tx3WUx/b18392959c954d027b8b14138477c57.jpg)

Confirm Action
![image.png](https://cdn.steemitimages.com/DQmcCtPEmDyZ6unkuPYk15tba3DqE6uv1ek3y2TRwx6xBhv/image.png)

Loading 

![image.png](https://cdn.steemitimages.com/DQmUFe18ovmSh2iu9BbMxbGfDe4UMpNgy1FM2HR7qZH939a/image.png)

Install App Tron

![image.png](https://cdn.steemitimages.com/DQma2a3oJRTygRiSMyWmZPYSshNE4TVGxEmyW4ZrK5jKEB1/image.png)

Perform Action

![image.png](https://cdn.steemitimages.com/DQmY3y1gUawGPwm3qRLJ4YQrtYnKGHUds7bDBNjUrBqS42H/image.png)

And it works! 

![image.png](https://cdn.steemitimages.com/DQmRFZpdtvcwhf4h4oz4JJHMMDDjF6PYoWC13FBcg4rdd4H/image.png)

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


------------
