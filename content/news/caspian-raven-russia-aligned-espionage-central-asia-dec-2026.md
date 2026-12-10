---
title: "Caspian Raven: Russia-Aligned Espionage Sprays FortiGate VPNs and OWA to Steal Exchange Mail in Central Asia"
slug: "caspian-raven-russia-aligned-espionage-central-asia-dec-2026"
date: 2026-12-09
type: news
category: news
tags: [caspian-raven, tag-110, apt28, espionage, credentials, fortigate, exchange]
excerpt: "Check Point Research reports Caspian Raven, a suspected Russian state-aligned actor it links to TAG-110, targeted 36 energy, defense, government and aviation organizations in Central Asia and the Caucasus from April to early November 2026. It used password spraying on FortiGate SSL VPN and OWA, macro documents, Plink and cloudflared tunnels, and an EWS mailbox downloader. No CVE, not in CISA KEV."
source: "Check Point Research"
sourceUrl: "https://research.checkpoint.com/2026/caspian-raven-targets-energy-and-defense-across-the-caucasus/"
draft: false
---

## Summary

Check Point Research (CPR) published its **Caspian Raven** report on 9 December 2026. Check Point assesses it as a likely **Russian state-aligned espionage** actor. It has tracked the activity since April 2026 and first identified it in October 2026 while following Plink SSH tunnels.

Check Point counts **36 targets** between April and early November 2026 in energy, defense, government and aviation. Observed targets sit in **Kazakhstan, Uzbekistan, Armenia, Azerbaijan, Georgia and Türkiye**, with most of the focus on Kazakhstan and Uzbekistan.

Status: active espionage campaign, as reported by Check Point. No CVE is involved. Initial access is credential-based.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Victims compromised | Reported by Check Point | Data exfiltration in two cases in Kazakhstan. Three machines in one network in Uzbekistan. One computer in Armenia. No exfiltration established in Uzbekistan or Armenia |
| What was stolen | Not stated | Check Point says the goal is Exchange mailbox content. It does not say what left the two Kazakh networks |
| Initial access | Reported by Check Point | Password spraying against internet-facing edge devices, Fortinet FortiGate firewalls and SSL VPN gateways, and Outlook Web Access. Spear-phishing with macro Word documents |
| Exploited CVE | None reported | No vulnerability exploitation is described |
| Attribution | Check Point assessment | Phishing document shares persistence and response-checking code with TAG-110 Word templates. TAG-110 overlaps UAC-0063, which CERT-UA links to APT28 with medium confidence |
| Operator location | Uncertain | Activity fits Monday to Friday UTC+3 working hours. Some sessions came from Starlink ranges geolocated to Bulgaria, which Check Point says does not pin down location |

## Tradecraft, from the report

- **Tunnels:** reverse SSH tunnels with PuTTY's `plink.exe`, then **Cloudflare Tunnel (`cloudflared`) installed as a Windows service** for persistent access.
- **Discovery:** internal scanning for SMB services.
- **Spraying tool:** Omnispray, an open-source framework for username enumeration and password spraying against Microsoft 365 and OWA.
- **Collection:** a Python EWS downloader (`download.py`, built on `exchangelib`) that logs in to on-prem Exchange with NTLM **pass-the-hash** and pulls Inbox, Sent, Drafts, Trash and Junk in bulk.
- **Follow-on:** compromised mailboxes likely used to send the next round of phishing.
- **OPSEC:** up to three VPS hops before touching the target. Connections to a victim FortiGate came from the last hop, which ran OpenVPN.

Check Point also lists probing outside the region, including scanning of IP cameras in Ukraine in August.

## Operator actions

1. **FortiGate SSL VPN and OWA:** look for low-and-slow failed logins across many accounts from VPS ranges, then a success. Enforce MFA on both.
2. **Hunt for tunnels:** `plink.exe` in `C:\ProgramData`, and any `cloudflared` Windows service you did not deploy. Block or alert on outbound connections to Cloudflare Tunnel from servers that have no reason to use it.
3. **Exchange:** review EWS access from unexpected hosts and NTLM logons that hit many mailboxes in a short window.
4. **Use Check Point's IOC list.** The report publishes IPs, the C2 domain `regiontoday[.]com`, and hashes. One listed IP is a Starlink address Check Point marks as benign. Do not block it blindly.

## Sources

- [Check Point Research: Caspian Raven Targets Energy and Defense Across the Caucasus](https://research.checkpoint.com/2026/caspian-raven-targets-energy-and-defense-across-the-caucasus/)
- [Check Point blog: Caspian Raven, Cyber Espionage Targets Central Asia's Energy and Defense Sectors](https://blog.checkpoint.com/security/caspian-raven-cyber-espionage-targets-central-asias-energy-and-defense-sectors/)
- [The Hacker News: Russia-Linked Caspian Raven Hackers Target 36 Entities](https://thehackernews.com/2026/12/russia-linked-caspian-raven-hackers.html)
