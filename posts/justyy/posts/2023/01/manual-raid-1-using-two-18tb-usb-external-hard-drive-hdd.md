---
type: post
author: justyy
permlink: manual-raid-1-using-two-18tb-usb-external-hard-drive-hdd
title: Manual RAID-1 using Two 18TB USB External Hard Drive (HDD)
category: raid
tags: [raid, blog, backup, data, raid-1]
created: '2023-01-12T17:58:12Z'
updated: '2023-01-12T17:58:12Z'
url: /raid/@justyy/manual-raid-1-using-two-18tb-usb-external-hard-drive-hdd
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2023/01/raid-1.jpg
children: 0
votes: 159
payout: 28.622
---

Data backup is essential. If you don't have <a href="https://helloacm.com/personal-cloud-options-to-backup-data-and-photos/" title="Personal Cloud Options to Backup Data and Photos">backup</a>, when hard drives are broken, you are likely to lose the data. Ideally, you would need at least 1 copy of important data which is in a separate place, e.g. Cloud. However, using the Cloud services such as <a href="/out/dropbox" rel="noopener nofollow" target="_blank">Dropbox</a>, Apple iCloud, Google One, Microsoft Onedrive could be costly especially if you have TB's of data such as photos/videos.

I purchased Two 18TB USB External Hard Drive (HDD) last year. One attached to the Mini PC Box in my bedroom/office, another attached to <a href="https://helloacm.com/review-hpz800-server-workstation-hp-z800-workstation-desktop-pc-tower-computer-powerhouse-2x-intel-xeon-x5650-48gb-ddr3-memory-2tb-hdd-1gb-nvidia-quadro/" title="Review – HPZ800 Server WorkStation HP Z800 Workstation Desktop PC Tower Computer POWERHOUSE (2x Intel Xeon X5650 – 48GB DDR3 Memory – 2TB HDD – 1GB Nvidia Quadro)">HPZ800 Server</a> which is in the garage. Unfortunately, a few days ago, the <a href="https://helloacm.com/best-way-to-cool-down-cpu-temperature-by-increasing-the-cpu-fan-speed-in-bios-of-hpz800-server/" title="Best way to Cool Down CPU Temperature by Increasing the CPU Fan Speed in BIOS of HPZ800 Server">HPZ800</a> Server couldn't boot and shows SAS Discovery Error. I had to take the 18TB HDD and attach it to the <a href="https://helloacm.com/hp-stream-7-signature-edition-tablet-review/" title="HP Stream 7 Signature Edition Tablet Review">Mini PC Box</a>.

Now I see two 18TB <a href="https://helloacm.com/hpz800-server-does-not-support-hard-drives-larger-than-2tb/" title="HPZ800 Server Does Not Support Hard Drives Larger Than 2TB">HDD</a> which means that I can do <a href="https://helloacm.com/how-to-re-mount-a-raid-1-array-into-a-raid-0-on-linux-vps/" title="How to Re-mount a RAID-1 Array into a RAID-0 on Linux VPS?">RAID</a>, the simplest is RAID-1 (Mirror) to ensure that I have at least Two Copies of Data.

[caption id="attachment_151834" align="alignnone" width="346"]<a href="https://helloacm.com/wp-content/uploads/2023/01/raid-1.jpg"><img src="https://helloacm.com/wp-content/uploads/2023/01/raid-1.jpg" alt="RAID-1 Mirror" width="346" height="500" class="size-full wp-image-151834" /></a> RAID-1 Mirror[/caption]

I consider the option of <a href="https://helloacm.com/how-to-use-windows-10-storage-space-to-combine-multiple-physical-harddrives/" title="How to Use Windows 10 – Storage Space to Combine Multiple Physical Harddrives?">Window Storage Space</a> which is a Software RAID conceptually. The RAID-1 offers speed up of read because Reading data could be done in parallel which is 2x speed in theory. However, if <a href="https://helloacm.com/are-vps-or-shared-servers-free-from-data-corruptions-due-to-disk-failures-raid-support/" title="Are VPS or Shared Servers Free from Data Corruptions due to Disk Failures? (RAID Support)">RAID</a> is installed (software or hardware), there is only 1 single disk - and you won't see the individual disks. That also indicates that the disks need to be together all the time in order for RAID to work. It is tightly coupled.

I would go for a loosely-coupled option which is Manual RAID-1, that is, I just manually sync the files from time to time using FreeFileSync or G-Sync software. And the disks are monitored using <a href="https://helloacm.com/replace-harddrives-when-crystaldiskinfo-shows-caution-health-status/" title="Replace Harddrives when CrystalDiskInfo Shows Caution Health Status">CrystalDiskInfo</a> software. This is working for me as my data are photos and videos which are read-only. Once sync-ed, they never get modified.

And the good thing about this is that I can safely turn one off to save energy and prolong its lifespan if there is no more data so sync (I can just use one of them for reading). Of course, the drawbacks are: It is not automatic, and the reading speed is not improved. Of course, the <a href="https://helloacm.com/using-the-windows-hardware-tool-to-error-checking-and-optimize-your-harddrives/" title="Using the Windows Hardware Tool to Error Checking and Optimize Your HardDrives">Operating System</a> sees two different/individual disks!

[caption id="attachment_61090" align="alignnone" width="517"]<a href="https://justyy.com/wp-content/uploads/2023/01/raid-1-two-disks-mirror-manually.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/raid-1-two-disks-mirror-manually.jpg" alt="Manual RAID-1 Mirror using Two Disks" width="517" height="92" class="size-full wp-image-61090" /></a> Manual RAID-1 Mirror using Two Disks[/caption]

[caption id="attachment_61089" align="alignnone" width="1346"]<a href="https://justyy.com/wp-content/uploads/2023/01/raid-1-on-crystaldiskinfo.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/raid-1-on-crystaldiskinfo.jpg" alt="CrystalDiskInfo showing status of RAID-1 Disks" width="1346" height="702" class="size-full wp-image-61089" /></a> CrystalDiskInfo showing status of RAID-1 Disks[/caption]

[caption id="attachment_61087" align="alignnone" width="904"]<a href="https://justyy.com/wp-content/uploads/2023/01/freefilesync.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/freefilesync.jpg" alt="FreeFileSync Software" width="904" height="546" class="size-full wp-image-61087" /></a> FreeFileSync Software[/caption]

[caption id="attachment_61088" align="alignnone" width="912"]<a href="https://justyy.com/wp-content/uploads/2023/01/freefilesync-completed.jpg"><img src="https://justyy.com/wp-content/uploads/2023/01/freefilesync-completed.jpg" alt="FreeFileSync Completed Sync - RAID-1" width="912" height="551" class="size-full wp-image-61088" /></a> FreeFileSync Completed Sync - RAID-1[/caption]

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Reposted to [Blog](https://helloacm.com/manual-raid-1-using-two-18tb-usb-external-hard-drive-hdd/)
