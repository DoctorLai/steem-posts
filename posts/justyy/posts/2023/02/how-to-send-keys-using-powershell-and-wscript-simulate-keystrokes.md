---
type: post
author: justyy
permlink: how-to-send-keys-using-powershell-and-wscript-simulate-keystrokes
title: How to Send Keys using PowerShell and WScript (Simulate Keystrokes)
category: programming
tags: [programming, powershell, keystrokes, coding, blog]
created: '2023-02-21T21:56:36Z'
updated: '2023-02-21T21:56:36Z'
url: /programming/@justyy/how-to-send-keys-using-powershell-and-wscript-simulate-keystrokes
app: steemit/0.2
format: markdown
children: 2
votes: 180
payout: 30.164
---

Sometimes, you want to emulate keystrokes (key presses) for example, you want to automate some tasks which are easier to do by repeating keystrokes than looking up APIs and write a decent script/program. For example, you want to open any chat and type in "Hello!" 100 times, you can write a script using <a href="https://helloacm.com/how-to-solve-math-puzzle-using-powershell-script-with-bruteforce-algorithm/" title="How to Solve Math Puzzle using PowerShell script with Bruteforce Algorithm?">Powershell</a>, which first sleeps a few seconds, and then simulate keystrokes:

You can do this via Creating a <a href="https://helloacm.com/using-adodb-to-query-sqlite-in-vbscript/" title="Using ADODB to Query SQLite in VBScript">Wscript.Shell</a> COM (Component Object Model) object on Windows using Powershell script.

```powershell
$WShell = New-Object -com "Wscript.Shell"
$WShell.sendkeys("Hello!")
```

To repeat 100 times, simply do this in Powershell (<a href="https://codingforspeed.com/unrolling-the-loop/" rel="noopener" target="_blank">FOR loop</a>):

```powershell
$WShell = New-Object -com "Wscript.Shell"
for (($i = 0), ($j = 0); $i -lt 10; $i++)
{
    $WShell.sendkeys("Hello!")
    $WShell.sendkeys("{ENTER}")
}
```

<h3>Powershell Script to Stay Online/Available in Chat Software using Keystrokes</h3>
Based on this, we can send Scroll-Lock Keystrokes every few interval until script is terminated/killed. Some keyboards don't even have this scroll-lock keys. The idea is to emulate the <a href="https://helloacm.com/send-keystrokes-to-the-active-window-using-sendkeys-wsh/" title="Send Keystrokes to the Active Window using SendKeys (WSH)">keystrokes</a> so that your chat applications (Microsoft Teams, Slack, Discord, Google Chats, Telegram etc) assume you are still online - and thus will not make your status to "Away" (AFK - Away From Keyboard). 

```powershell
$WShell = New-Object -com "Wscript.Shell"

while ($true)
{
  $WShell.sendkeys("{SCROLLLOCK}")
  Start-Sleep -Milliseconds 100
  $WShell.sendkeys("{SCROLLLOCK}")
  Start-Sleep -Seconds 120
}
```

--EOF (<a title='The Ultimate Computing & Technology Blog' href='https://helloacm.com'>The Ultimate Computing & Technology Blog</a>) -- 

Post: [How to Send Keys using PowerShell and WScript (Simulate Keystrokes)](https://helloacm.com/how-to-send-keys-using-powershell-and-wscript-simulate-keystrokes/)
