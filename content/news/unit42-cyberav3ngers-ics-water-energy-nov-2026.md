---
title: "Unit 42: CyberAv3ngers Moved From HMI Defacement to Tampering With PLC Safety Logic at US Water and UK Energy Sites"
slug: "unit42-cyberav3ngers-ics-water-energy-nov-2026"
date: 2026-11-30
type: news
category: news
tags: [cyberav3ngers, ics, ot, plc, nation-state, critical-infrastructure, unit42]
excerpt: "Unit 42 says TGR-STA-1128 (CyberAv3ngers, Storm-0784) ran a sustained campaign against internet-exposed PLCs and HMIs at US water and wastewater and UK energy organizations, moving from defacement to changing control and safety logic. No CVE: the access came from devices left on the internet. Not in CISA KEV."
source: "Palo Alto Networks Unit 42"
sourceUrl: "https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/"
draft: false
---

## Summary

Palo Alto Networks **Unit 42** published research on **30 November 2026**, done with **Siemens ProductCERT**, on a group it tracks as **TGR-STA-1128**, also known as **CyberAv3ngers** and **Storm-0784**. The group targeted internet-exposed industrial control systems at **US water and wastewater** and **UK energy** organizations. In late 2023 this actor was known for defacing HMI screens with a political message. Unit 42 now describes hands-on-keyboard changes to the control and safety logic of physical processes, across devices from several vendors.

No CVE is involved. Unit 42 says the attacks relied on PLCs being reachable from the internet, and that this does not mean the products themselves are flawed. Status: **Actively Exploited** (confirmed intrusions, per Unit 42 and the CISA advisory it cites). No CVE, so nothing to list in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Intrusions into ICS at US water/wastewater and UK energy | Confirmed by Unit 42 | Targets were internet-exposed PLCs and HMIs |
| What the actor could do once connected | Stated by Unit 42 | Extract project files, modify and delete PLC logic including add-on instructions (AOIs), manipulate values shown on HMI and SCADA displays |
| Safety impact | Cited by Unit 42 from CISA advisory AA26-097A | Control and safety logic rewritten, alarms degraded, loss of view and control |
| Custom malware | Not stated | Unit 42 says the actor likely used standard engineering workstation software over legitimate industrial protocols |
| Infrastructure | Confirmed by Unit 42 | 65+ hosts on 11 distinct ports, leased from European VPS providers, some held since early 2024 |
| Which vendors' PLCs | Not named | Unit 42 describes "multi-vendor" tooling and EtherNet/IP (CIP), ISO-TSAP and OPC-UA services on actor hosts |

## Infrastructure Unit 42 published

Hosting providers: BelCloud (AS44901), Ultahost (AS214036), MivoCloud (AS39798), CDNEXT/Datacamp (AS212238), WorldStream (AS49981), M247 (AS9009).

| Indicator | Unit 42's description |
|-----------|-----------------------|
| `185.82.73[.]0/24` | Cluster 1, Ultahost / LayerSwitch (NL), engineering workstation environment for 13 months |
| `88.80.150[.]0/24` | Cluster 2 phase B, BelCloud (BG); `88.80.150[.]200` under actor control since January 2024 |
| `175.110.121[.]0/24` | Cluster 2 phase A, WorldStream (NL) |
| `141.11.164[.]153` | Dedicated multi-vendor engineering workstation, CDNEXT (CH) |
| `185.225.17[.]225` | MivoCloud node, active as of late September, tied to targeting port 44818 |

Ports seen on actor hosts include 44818 (EtherNet/IP), 102 (ISO-TSAP), 4840 (OPC-UA), 1801 (MSMQ) and 8082 (.NET Remoting).

## Operator actions

1. Find every PLC, HMI and engineering workstation reachable from the internet (start with TCP 44818, 102, 502, 4840 and vendor programming ports) and take them off it. Put remote access behind a VPN or jump host with MFA.
2. Block and search for the ranges above in firewall, NetFlow and remote access logs. Inbound EtherNet/IP or S7 sessions from VPS providers are a red flag on their own.
3. Compare running PLC logic and project files against a known-good offline copy. Unit 42 says the actor modified and deleted logic and AOIs.
4. Turn on CIP Security or the vendor's equivalent where the device supports it, and set controllers to run mode with key switch or password protection against remote program changes.
5. Check that alarms and safety functions still fire. Loss of view was part of the reported impact.

## Sources

- [Unit 42: The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting](https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/)
- [The Hacker News: Iran-Linked Hackers Escalate Campaign Targeting U.S. and U.K. Water and Energy Systems](https://thehackernews.com/2026/12/iran-linked-hackers-escalate-campaign.html)
