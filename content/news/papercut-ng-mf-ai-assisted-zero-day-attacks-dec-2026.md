---
title: "PaperCut NG/MF Servers Hit by AI-Assisted Zero-Day Chains Ahead of Dec 28 Patch"
slug: "papercut-ng-mf-ai-assisted-zero-day-attacks-dec-2026"
date: 2026-12-24
type: news
category: news
tags: [papercut, zero-day, actively-exploited, ai, print-server, emergency-patch]
excerpt: "PaperCut issued an advance notice on 24 December 2026 confirming targeted, AI-assisted multi-step zero-day attacks against internet-facing PaperCut NG and MF servers, including 26.0.7 and 25.0.14. Emergency releases 26.0.8 and 25.0.15 are scheduled for 28 December at 23:00 UTC. No CVE IDs assigned yet; not in CISA KEV."
source: "PaperCut"
sourceUrl: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
draft: false
---

## Summary

Block all inbound internet access to **PaperCut NG** and **PaperCut MF** servers immediately and prepare to deploy **26.0.8** or **25.0.15** on **28 December 2026 at 23:00 UTC** (Tuesday, 29 December at 10:00 AM AEDT; 28 December at 5:00 PM CST). On 24 December 2026, PaperCut confirmed that attackers are developing and using complex AI-generated multi-step exploit chains in targeted attacks against internet-exposed servers. Status: **Actively Exploited**. No CVE identifiers have been published yet; not in CISA KEV as of 24 December 2026.

## Incident details

| Field | Detail |
|-------|--------|
| Affected software | PaperCut NG and PaperCut MF (confirmed to include recently released `26.0.7` and `25.0.14`; full version range pending post-patch disclosure) |
| Scheduled fix | **26.0.8** and **25.0.15** on **28 December 2026 at 23:00 UTC** |
| Unsupported branches | Version **24 and earlier** will not receive backported fixes; operators must upgrade to a supported branch |
| Attack profile | Complex AI-generated multi-step exploit chains targeting internet-facing servers |
| Disclosure partners | External security intelligence groups and Anthropic's security research lab under Coordinated Vulnerability Disclosure |

- PaperCut noted this is the second wave of AI-assisted attacks targeting its customers in recent months and warned that automated tooling across the industry is reverse-engineering and weaponizing security patches within 24 to 48 hours of release.
- Technical details and CVE identifiers are withheld until after the 28 December releases ship.

## Exploitation status

- **In the wild:** Confirmed by PaperCut ("aware of targeted exploitation of servers").
- **Public PoC:** None publicly released; technical details embargoed until patches are live.
- **KEV:** Not listed in CISA KEV as of 24 December 2026 (no CVE IDs published yet).
- **Confidence:** High (vendor advance security notice corroborated by BleepingComputer and The Hacker News).

## Operator actions

1. **Audit external exposure now:** Check firewall rules, port forwarding, reverse proxies, load balancers, and published services to verify whether any PaperCut NG/MF server is reachable from the internet.
2. **Block inbound internet access:** Temporarily block all inbound internet traffic to PaperCut servers at the firewall or reverse proxy until patched.
3. **Hunt for compromise:** Check servers against the Indicators of Compromise listed in PaperCut's 24 December advance notice and review authentication, print-script, and administrative logs.
4. **Patch immediately on release:** Deploy `26.0.8` or `25.0.15` via the built-in Check for Upgrades workflow as soon as they publish on 28 December at 23:00 UTC. Migrate any v24 or older servers to a supported branch.

## Sources

- [PaperCut Advance Notice: Security Update Scheduled for 29 December 2026 AEDT](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/)
- [BleepingComputer: PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/)
- [The Hacker News: PaperCut Warns of AI-Generated Attacks Targeting Internet-Facing NG/MF Servers](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html)
