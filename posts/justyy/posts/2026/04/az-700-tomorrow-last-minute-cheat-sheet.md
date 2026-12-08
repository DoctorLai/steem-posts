---
type: post
author: justyy
permlink: az-700-tomorrow-last-minute-cheat-sheet
title: AZ-700 Tomorrow! Last Minute Cheat Sheet
category: blog
tags: [blog, exam, az700, microsoft, cheatsheet, study, learning]
created: '2026-04-09T13:40:24Z'
updated: '2026-04-09T13:40:24Z'
url: /blog/@justyy/az-700-tomorrow-last-minute-cheat-sheet
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png
children: 4
votes: 109
payout: 14.69
---

# ⚡ AZ-700 Last-Minute Cheat Sheet (Brutal Edition)

## 🧠 1. Core Decision Tree (THIS is what you must run in your head)

**Inbound global?**  
→ 🌍 **Azure Front Door** (Layer 7, global, HTTP/HTTPS)

**Inbound regional?**  
→ ⚖️ **Application Gateway** (WAF, Layer 7)  
→ ⚖️ **Load Balancer** (Layer 4, TCP/UDP)

**Outbound scaling problem?**  
→ 🚀 **NAT Gateway** (always the best answer unless trick)

**Private access to PaaS?**  
→ 🔒 **Private Endpoint**

**Service accessible from subnet only?**  
→ 🔌 **Service Endpoint**

**Hybrid connectivity?**  
→ 🧵 VPN = quick/cheap  
→ 🧵 ExpressRoute = stable/private/high throughput

---

## 🔥 2. NAT Gateway (Exam Favorite)

👉 You WILL get this wrong if you hesitate.

**Facts:**
- Replaces SNAT from Load Balancer
- Attached to **subnet**
- Provides **64k ports per IP**
- Can scale with multiple public IPs

**Trigger:**
> “many outbound connections / SNAT exhaustion / scale outbound”

✅ Answer = **NAT Gateway**

❌ Trap:
- Load Balancer outbound rules → inferior  
- Instance-level public IP → not scalable

---

## 🌐 3. Private Endpoint vs Service Endpoint

### 🔒 Private Endpoint (HIGH priority)
- Gets **private IP in your VNet**
- Uses **Private DNS**
- Traffic stays on Microsoft backbone
- Works with **on-prem**

👉 Trigger:
> “secure / private / no public exposure / on-prem access”

✅ Answer = Private Endpoint

---

### 🔌 Service Endpoint
- Extends VNet identity to service
- Still uses **public endpoint**
- No private IP

👉 Trigger:
> “restrict access to subnet only”

---

💀 Trap:
> “must NOT traverse public internet”

→ ONLY Private Endpoint

---

## 🧱 4. NSG vs UDR vs Azure Firewall

### NSG
- Allow/Deny only  
- L3/L4  
- No routing  

### UDR
- Controls **where traffic goes**

👉 Trigger:
> “force traffic through appliance”

→ UDR

---

### Azure Firewall
- L7 + FQDN filtering  
- Centralized security  

👉 Trigger:
> “inspect / log / control outbound domains”

---

💀 Trap combo:
> “force all traffic through firewall”

✅ Answer = **UDR + Firewall**

---

## 🌍 5. Load Balancing Stack

### Azure Front Door
- Global  
- HTTP/HTTPS  
- WAF  
- CDN-like  

### Traffic Manager
- DNS-based  
- Failover / geo routing  
- NO real-time health at TCP level  

### Application Gateway
- Regional  
- WAF  
- Path-based routing  

### Load Balancer
- TCP/UDP only  
- Ultra fast  

---

💀 Trap:
> “real-time failover”

→ NOT Traffic Manager (DNS cached)

---

## 🔗 6. VNet Peering & Hub-Spoke

### Key flags:

| Setting | Meaning |
|--------|--------|
| Allow forwarded traffic | Needed for hub routing |
| Allow gateway transit | Hub shares gateway |
| Use remote gateway | Spoke uses hub gateway |

👉 Trigger:
> “spokes use central VPN/ER”

✅ Hub: enable **Allow gateway transit**  
✅ Spoke: enable **Use remote gateway**

---

💀 Trap:
- Forgetting **forwarded traffic** → breaks routing

---

## 🧵 7. VPN vs ExpressRoute

| Feature | VPN | ExpressRoute |
|--------|-----|-------------|
| Internet | Yes | No |
| SLA | Lower | Higher |
| Speed | Lower | Higher |

👉 Trigger:
> “predictable latency / private / high throughput”

→ ExpressRoute

---

💀 Critical:
- **FastPath ONLY for ExpressRoute**  
- Needs **UltraPerformance / ErGw3AZ**

---

## 🧠 8. Azure DNS + Private DNS

### Private Endpoint requires:
- Private DNS zone  
- Link to VNet  

👉 Trigger:
> “name resolution fails after private endpoint”

✅ Fix = DNS zone + VNet link

---

💀 Trap:
- Forgetting DNS = everything breaks

---

## 🧪 9. Azure Firewall Gotchas

- Requires **/26 subnet**  
- Needs **standard public IP**  
- Can do DNAT, SNAT, filtering  

👉 Trigger:
> “central secure outbound”

---

## 🚪 10. Inbound vs Outbound Rules

### Inbound:
- Load Balancer  
- App Gateway  
- Front Door  

### Outbound:
- NAT Gateway (BEST)  
- LB outbound (legacy)  

---

## 💀 11. Common Exam Traps (Read Carefully)

### Trap 1:
> “minimize latency globally”

❌ Traffic Manager  
✅ Front Door  

---

### Trap 2:
> “secure PaaS from internet”

❌ Service Endpoint  
✅ Private Endpoint  

---

### Trap 3:
> “scale outbound connections”

❌ Load Balancer  
✅ NAT Gateway  

---

### Trap 4:
> “force traffic inspection”

❌ NSG  
✅ UDR + Firewall  

---

### Trap 5:
> “hybrid + high performance”

❌ VPN  
✅ ExpressRoute  

---

## ⚡ Final Mental Model (Memorize This)


Inbound:
Global → Front Door
Regional → App GW / LB

Outbound:
Scale → NAT Gateway

Private access:
Strong → Private Endpoint
Weak → Service Endpoint

Routing:
Control path → UDR
Control traffic → NSG
Inspect → Firewall

Hybrid:
Cheap → VPN
Premium → ExpressRoute


---

## 🧠 Last Advice (Don’t Ignore This)

You don’t fail AZ-700 because you don’t know things.  
You fail because you:

- mix up **Private Endpoint vs Service Endpoint**
- forget **NAT Gateway exists**
- underestimate **UDR role**
- confuse **Front Door vs Traffic Manager**

If a question feels confusing →  
👉 it’s usually testing ONE of those 4.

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
