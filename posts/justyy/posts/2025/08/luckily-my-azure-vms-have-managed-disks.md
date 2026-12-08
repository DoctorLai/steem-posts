---
type: post
author: justyy
permlink: luckily-my-azure-vms-have-managed-disks
title: Luckily my azure vms have managed disks
category: blog
tags: [blog, azure, tech, cloud, managed, unmanaged, disk, tutorial]
created: '2025-08-27T16:02:48Z'
updated: '2025-08-27T16:03:42Z'
url: /blog/@justyy/luckily-my-azure-vms-have-managed-disks
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 1
votes: 132
payout: 20.378
---

Yesterday I posted: [Action required: Migrate your data from Azure unmanaged disk storage to managed disks](https://steemit.com/blog/@justyy/action-required-migrate-your-data-from-azure-unmanaged-disk-storage-to-managed-disks)

And today, I am happy to find out that all my 3 VMs at [Azure](https://helloacm.com/apim-azure-managed-api-difference-between-external-vs-internal-mode/) seem to have managed disks. I use the following commands to check:

If your disk is shown here, then it is managed:
> az disk list -o table

Also you can do:
> az vm show \
  --name \<YourVMName\> \
  --resource-group \<YourResourceGroup\> \
  --query "storageProfile.osDisk" -o json

If you see "managedDisk": { ... } → Managed Disk
If you see "vhd": { "uri": "https://\<storageaccount\>.blob.core.windows.net/vhds/..." } → Unmanaged Disk

Alternatively, Go to Azure Portal → Virtual Machines → Your VM → Disks.
Look at the OS disk:
- If it says Storage Account + VHD URI → Unmanaged
- If it shows a Disk resource with type Standard SSD LRS / Premium SSD / etc. → Managed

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
