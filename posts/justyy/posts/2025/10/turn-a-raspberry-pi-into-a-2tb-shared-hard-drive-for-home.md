---
type: post
author: justyy
permlink: turn-a-raspberry-pi-into-a-2tb-shared-hard-drive-for-home
title: Turn a Raspberry Pi into a 2TB Shared Hard Drive for Home
category: blog
tags: [blog, raspberrypi, networkdrive, samba, bash, usbdrive, tech, harddrive]
created: '2025-10-02T20:21:36Z'
updated: '2025-10-02T20:21:36Z'
url: /blog/@justyy/turn-a-raspberry-pi-into-a-2tb-shared-hard-drive-for-home
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2025/10/found-2-tb-wd-drive-2025-10-01-09.12.09.jpg
children: 1
votes: 84
payout: 20.63
---

<blockquote>
“Create a 2TB Network Drive with Raspberry Pi for Your Family”

“Raspberry Pi + WD Hard Drive: Easy Network Storage for Kids’ Macs”

“Family File Sharing Made Easy: DIY Raspberry Pi Network Drive”

“Turn a Raspberry Pi into a 2TB Shared Hard Drive for Home”

“Save Space on Your Kids’ Macs with a Raspberry Pi Network Drive”
</blockquote>

A couple of years ago, I bought a MacBook Pro for each of my two kids. My younger son’s laptop cost around $600 at the time and had only a 256GB <a href="https://helloacm.com/how-to-check-hard-disk-type-nvme-ssd-on-servers-vms/" title="How to Check Hard Disk Type (NVMe SSD) on Servers/VMs?">SSD</a>, so the storage often filled up. He constantly had to delete downloaded files and DMG installers. After using it for a while, the MBP’s <code>~/Caches</code> directory also grew very large. Although you can temporarily clean it, it’s only a temporary fix.

I told my kids that they could move some files to cloud storage, like <a href="https://helloacm.com/store-and-backup-unlimited-photos-using-amazon-photos-prime/" title="Store and Backup Unlimited Photos using Amazon Photos (Prime)">OneDrive</a> or Google Drive, or I could connect a USB hard drive to their computers. OneDrive has a “files on-demand” mode where data is stored in the cloud without taking local space, which saves a lot of space, but the free storage is only 5GB. Google Drive offers 15GB of free storage shared across Gmail, Photos, and Drive.

My kids didn’t really like using a USB hard drive. First, it requires a power connection, and second, it needs a Type-C to USB adapter, which is inconvenient. They didn’t want to keep it plugged in all the time.

Then I thought of the Raspberry Pi at home. I could connect a portable <a href="https://helloacm.com/manual-raid-1-using-two-18tb-usb-external-hard-drive-hdd/" title="Manual RAID-1 using Two 18TB USB External Hard Drive (HDD)">hard drive</a> to it and use file sharing to make all our home computers access it as a network drive (Map Network Drive). So, I dug through some drawers and found a 2TB Western Digital (WD) 3.5-inch hard drive, which requires an external enclosure. Conveniently, I had bought a hard drive enclosure a few months ago while tinkering with data.

Previously, this hard drive had been used as the D drive on an <a href="https://helloacm.com/review-hpz800-server-workstation-hp-z800-workstation-desktop-pc-tower-computer-powerhouse-2x-intel-xeon-x5650-48gb-ddr3-memory-2tb-hdd-1gb-nvidia-quadro/" title="Review – HPZ800 Server WorkStation HP Z800 Workstation Desktop PC Tower Computer POWERHOUSE (2x Intel Xeon X5650 – 48GB DDR3 Memory – 2TB HDD – 1GB Nvidia Quadro)">HP Z800</a> server.

 The West Data Hard Drive that is used to install on the HPZ800 which takes at most 4 hard drives
<img src="https://helloacm.com/wp-content/uploads/2025/10/found-2-tb-wd-drive-2025-10-01-09.12.09.jpg" alt="The West Data Hard Drive that is used to install on the HPZ800 which takes at most 4 hard drives." width="753" height="1313" class="size-full wp-image-157451" />

<h3>Adding a Network Drive: Mounting the Portable Hard Drive via SAMBA on Raspberry Pi</h3>
To make sure the hard drive had no bad sectors, I checked it with CrystalDiskInfo and also had ChatGPT review its health status — 2.3 years of power-on time, no bad sectors, everything is fine.

The CrystalDiskInfo shows that the Drive is still healthy.
https://helloacm.com/wp-content/uploads/2025/10/crystaldiskinfo-wd-2tb-drive.jpg

<h4>Preparing to Mount the Hard Drive</h4>
The first step is to connect the hard drive to the Raspberry Pi via USB. It requires an external power supply. I found a socket that could barely fit two plugs in the small shoe cabinet: one for the 3.5-inch hard drive enclosure and the <a href="https://helloacm.com/monitoring-28-vps-machines-including-a-raspberry-pi-with-nezha-dashboard/" title="Monitoring 28 VPS Machines (Including a Raspberry Pi) with Nezha Dashboard">Raspberry</a> Pi 4B.

 The df confirms the USB hard drive has been connected and allocated/mounted.
<img src="https://helloacm.com/wp-content/uploads/2025/10/df-raspberrypi-2025-10-01-12.35.41.png" alt="The df confirms the USB hard drive has been connected and allocated/mounted." width="543" height="270" class="size-full wp-image-157450" /></a>

Then I SSH into the Raspberry Pi and found the hard drive is formatted as NTFS, so it needs to be mounted:

<pre lang=bash>
mkdir /mnt/usb
mount -t ntfs-3g /dev/sdb1 /mnt/usb
</pre>

Here, <code>/mnt/usb</code> is the target mount directory and needs to be created first.

If you want it to auto-mount on boot, just add a line to <code>/etc/fstab</code>:

<pre lang=bash>
UUID=&lt;ID&gt; /mnt/usb ntfs-3g defaults,uid=1000,gid=1000,umask=0000,nofail,x-systemd.device-timeout=10 0 0
</pre>

&lt;ID&gt; is the hard drive’s UUID, which you can find with <code>lsblk -f</code>.

<h4>SAMBA Network Drive</h4>
The easiest way to share files is to install Samba:

<pre lang=bash>
sudo apt install -y samba
</pre>

<p>After installation, edit <code>/etc/samba/smb.conf</code> and add:</p>

<pre lang=bash>
[usb2share]
   path = /mnt/usb
   browseable = yes
   writable = yes
   guest ok = no
   create mask = 0777
   directory mask = 0777
   valid users = pi
</pre>

<strong>Note:</strong> <code>valid users</code> can list multiple users separated by spaces or use <code>@</code> for a group. The user must exist on the <a href="https://helloacm.com/why-a-leading-space-in-linux-shell-commands-can-matter/" title="Why a Leading Space in Linux Shell Commands Can Matter?">Linux</a> system.

Set the SMB password:

<pre lang=bash>
sudo smbpasswd -a pi
</pre>

Restart the Samba service:

<pre lang=bash>
sudo systemctl restart smbd
</pre>

<h4>Map the Network Drive</h4>
On Windows, right-click “This PC” → “Map network drive” and enter the address:

<pre lang=bash>
\\192.168.IP_ADDRESS\usb2share
</pre>

Enter the username and password, check “Remember my credentials,” and the network drive behaves like a local drive.

On a Mac, open Finder, press <code>Command + K</code>, add the server, and enter the <a href="https://helloacm.com/what-is-my-ip/" title="IP Address" rel="noopener" target="_blank">IP Address</a> of the Raspberry Pi, username, and <a href="https://helloacm.com/password-protect-or-ip-restriction-on-wordpress-wp-admin-folder-htaccess-and-htpasswd/" title="Password Protect or IP Restriction on WordPress wp-admin Folder (htaccess and htpasswd)">password</a>.

I created a folder for each of my two kids and my wife, so they can put their data in their own directories. The 2TB drive should last a while.

With this network drive, sharing data (movies, photos, etc.) is much easier. No more using WeChat, WhatsApp, or Google Drive — those are inconvenient for finding old files, and photos usually get compressed.

It’s great — the Raspberry Pi now has another use and is no longer just gathering dust.

I could still put another Raspberry Pi Server or another Hard Disk in there.
https://helloacm.com/wp-content/uploads/2025/10/add-usb-to-raspberry-pi-server-2025-10-01-12.34.43.jpg

Map Network Drive to Z - the drive letters usually are backwards from Z to A.
https://helloacm.com/wp-content/uploads/2025/10/network-drive-2025-10-01-12.35.38.png

You can view the property of the network drive: used and remaining space.
https://helloacm.com/wp-content/uploads/2025/10/network-drive-2025-10-01-12.35.45.png

The mapped network drives become one of the system resources. It is just like a local drive.
https://helloacm.com/wp-content/uploads/2025/10/network-drives-this-pc.jpg

https://helloacm.com/wp-content/uploads/2025/10/samba-access2025-10-01-12.35.43.png
Enter Network Credentials to access the network drive.

I found a nice place to host the USB external 3.5 hard drive in the shoe closet.
https://helloacm.com/wp-content/uploads/2025/10/usb-drive-2025-10-01-12.34.47-scaled.jpg

See Also: <a href="https://steemit.com/blog/@justyy/found-a-2tb-old-hard-drive-still-young-and-healthy">Found a 2TB Old Hard Drive - Still Young and Healthy</a>

<h4>Raspberry Pi</h4>
<ul>
<li><a href="https://helloacm.com/turn-your-raspberry-pi-into-a-family-network-drive-2tb-wd-hard-drive-setup-for-kids-macs/" title="Turn Your Raspberry Pi into a Family Network Drive: 2TB WD Hard Drive Setup for Kids' Macs">Turn Your Raspberry Pi into a Family Network Drive: 2TB WD Hard Drive Setup for Kids' Macs</a></li>
<li><a href="https://helloacm.com/the-latest-raspberry-pi-5-comes-with-up-to-16gb-of-ram-but-its-a-bit-pricey/" title="The Latest Raspberry PI 5 Comes with Up to 16GB of RAM, but It's a Bit Pricey">The Latest Raspberry PI 5 Comes with Up to 16GB of RAM, but It's a Bit Pricey</a></li>
<li><a href="https://helloacm.com/turning-a-dusty-raspberry-pi-into-a-home-server-for-blockchain-monitoring/" title="Turning a Dusty Raspberry PI into a Home Server for Blockchain Monitoring">Turning a Dusty Raspberry PI into a Home Server for Blockchain Monitoring</a></li>
<li><a href="https://helloacm.com/visiting-the-raspberry-shop-in-cambridge-uk/" title="Visiting The Raspberry Shop in Cambridge UK">Visiting The Raspberry Shop in Cambridge UK</a></li>
<li><a href="https://helloacm.com/overclocking-raspberry-pi-4-and-400-with-temperature-cooling/" title="Overclocking ARM CPU of Raspberry PI 4 and 400 with Temperature Cooling Measures">Overclocking ARM CPU of Raspberry PI 4 and 400 with Temperature Cooling Measures</a></li>
<li><a href="https://helloacm.com/bash-script-to-monitor-the-cpu-frequency-and-temperature-on-raspberry-pi/" title="BASH Script to Monitor the CPU Frequency and Temperature on Raspberry PI">BASH Script to Monitor the CPU Frequency and Temperature on Raspberry PI</a></li>
<li><a href="https://helloacm.com/all-in-one-raspberry-pi-400-kit-personal-computer-kit-with-raspbian-os/" title="All-In-One Raspberry PI 400 Kit - Personal Computer Kit with Raspbian OS">All-In-One Raspberry PI 400 Kit - Personal Computer Kit with Raspbian OS</a></li>
<li><a href="https://helloacm.com/how-to-monitor-the-cpu-temperature-of-raspberry-pi-using-python-script/" title="How to Monitor the CPU Temperature of Raspberry PI using Python Script?">How to Monitor the CPU Temperature of Raspberry PI using Python Script?</a></li>
<li><a href="https://helloacm.com/use-php-script-to-monitor-temperature-and-uptime-for-raspberry-pi-in-the-browser/" title="Use PHP Script to Monitor Temperature and Uptime for Raspberry PI in the Browser">Use PHP Script to Monitor Temperature and Uptime for Raspberry PI in the Browser</a></li>
<li><a href="https://helloacm.com/review-raspberry-pi-b-plus-model/" title="Review: Raspberry PI B Plus Model">Review: Raspberry PI B Plus Model</a></li>
<li><a href="https://helloacm.com/different-approaches-to-reduce-the-cpu-temperature-of-raspberry-pi/" title="Different Approaches to Reduce the CPU Temperature of Raspberry PI">Different Approaches to Reduce the CPU Temperature of Raspberry PI</a></li>
<li><a href="https://helloacm.com/test-sd-card-speed-on-raspberry-pi/" title="Test SD Card Speed on Raspberry PI">Test SD Card Speed on Raspberry PI</a></li>
<li><a href="https://helloacm.com/remote-desktop-connection-for-raspberry-pi-xrdp/" title="Remote Desktop Connection for Raspberry PI (xrdp)">Remote Desktop Connection for Raspberry PI (xrdp)</a></li>
<li><a href="https://helloacm.com/using-a-external-usb-cooler-fan-to-drop-temperature-of-raspberry-pi-model-b-from-51-degrees-downto-40-degrees-for-just-ten-minutes/" title="Using a external USB cooler fan to drop temperature of Raspberry PI (Model B) from 51 degrees downto 40 degrees for just ten minutes">Using a external USB cooler fan to drop temperature of Raspberry PI (Model B) from 51 degrees downto 40 degrees for just ten minutes</a></li>
<li><a href="https://helloacm.com/cpu-temperature-on-raspberry-pi/" title="How to Get the CPU Temperature on Raspberry PI using BASH Script?">How to Get the CPU Temperature on Raspberry PI using BASH Script?</a></li>
<li><a href="https://helloacm.com/apache-server-php-mysql-on-raspberry-pi/" title="Apache Server (PHP + MySQL) on Raspberry PI">Apache Server (PHP + MySQL) on Raspberry PI</a></li>
</ul>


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
