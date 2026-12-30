---
title: "PaperCut NG/MF AI-Assisted Zero-Day Chains: Fixes in 26.0.8 and 25.0.15 (CVE-2026-160619, CVE-2026-160620)"
slug: "papercut-ng-mf-ai-assisted-zero-day-attacks-dec-2026"
date: 2026-12-24
type: news
category: news
tags: [papercut, zero-day, rce, deserialization, privilege-escalation, cve-2026-160619, cve-2026-160620, emergency-patch, kev]
excerpt: "PaperCut released NG/MF 26.0.8 and 25.0.15 on 29 December 2026 (AEDT) for seven CVEs after targeted attacks that chained up to four of them for RCE. The two critical ones are CVE-2026-160619 and CVE-2026-160620, CVSS 4.0 9.2 each. No fix for 24.x or earlier. CVE-2026-160619, CVE-2026-160616, CVE-2026-160618 and CVE-2026-94182: added to CISA KEV on 30 December 2026."
source: "PaperCut"
sourceUrl: "https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/"
draft: false
---

## Summary

Block all inbound internet access to **PaperCut NG** and **PaperCut MF** servers immediately and prepare to deploy **26.0.8** or **25.0.15** on **28 December 2026 at 23:00 UTC** (Tuesday, 29 December at 10:00 AM AEDT; 28 December at 5:00 PM CST). On 24 December 2026, PaperCut confirmed that attackers are developing and using complex AI-generated multi-step exploit chains in targeted attacks against internet-exposed servers. Status: **Actively Exploited**. No CVE identifiers have been published yet; not in CISA KEV as of 24 December 2026.

**Update, 29 December 2026:** The fixes are out. PaperCut's bulletin of 29 December 2026 (AEDT; published 28 December CST) releases **26.0.8** and **25.0.15** and names seven CVEs. "Attacks chained up to 4 vulnerabilities and multiple steps to obtain remote code execution," the bulletin says. PaperCut has not said which combination was used in the attacks, and some of the seven were found during the follow-up investigation and testing. Install the update, then check every installation for compromise, including servers already upgraded and servers not reachable from the internet. Not in CISA KEV catalog `2026.12.28`. Source: [PaperCut NG/MF Security Bulletin (29 Dec 2026)](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/).

| CVE | Product | Issue | CVSS 4.0 (PaperCut) |
|-----|---------|-------|------|
| **CVE-2026-160619** | MF | Java deserialization in a device integration: an unauthenticated attacker with network access who can write a crafted file to a sensitive location runs code as the Application Server | 9.2 |
| **CVE-2026-160620** | NG and MF | Access rights taken from a normalized username: register a user whose name normalizes to an admin's and get admin rights | 9.2 |
| CVE-2026-160621 | MF | Legacy wildcard config on servers upgraded from before 22.1.1 lets unapproved card number conversion scripts run | 7.5 |
| CVE-2026-160616 | NG and MF | External API skips permission checks; non-privileged users can change restricted config | 7.1 |
| CVE-2026-160617 | MF | Incomplete deny list exposes sensitive settings to authenticated API callers | 7.1 |
| CVE-2026-150054 | NG and MF | Predictable Release Station tokens let an unauthenticated attacker bypass station authorization | 6.3 |
| CVE-2026-160618 | MF | Scan-to-folder destination not validated; privileged API users can write files anywhere the server can | 5.9 |

| Your version | Install |
|---|---|
| 26.x up to 26.0.7 | 26.0.8, even if you followed the 10 December bulletin |
| 25.x up to 25.0.14 | 25.0.15, or move to 26.0.8 |
| 24.x or earlier | Move to 26.0.8; no fix on these branches |

Upgrade note from PaperCut: Release Stations on separate computers stop connecting after the upgrade unless you completed the Release Station hardening from the 10 December bulletin. Hive, Pocket, Mobility Print and Print Deploy are not affected.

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

**Update, 30 December 2026:** Added to CISA KEV (catalog `2026.12.30`): CVE-2026-160619, CVE-2026-160616, CVE-2026-160618 and the earlier CVE-2026-94182. CVE-2026-94182 is a weak authentication flaw in the Release Station XML-RPC functionality that can give an unauthenticated attacker a valid token. CVE-2026-160619 and CVE-2026-94182 are due 2 January 2027, and CISA requires forensic triage for both. CVE-2026-160616 and CVE-2026-160618 are due 13 January 2027. Fixed in 26.0.8 and 25.0.15. PaperCut also added guidance on 30 December asking operators to check for unrecognized devices even if they already checked. Sources: [CISA KEV feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), [PaperCut bulletin](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/).

- **In the wild:** Confirmed by PaperCut ("aware of targeted exploitation of servers").
- **Public PoC:** None publicly released; technical details embargoed until patches are live.
- **KEV:** Not listed in CISA KEV as of 24 December 2026 (no CVE IDs published yet).
- **Confidence:** High (vendor advance security notice corroborated by BleepingComputer and The Hacker News).

## Operator actions

1. **Audit external exposure now:** Check firewall rules, port forwarding, reverse proxies, load balancers, and published services to verify whether any PaperCut NG/MF server is reachable from the internet.
2. **Block inbound internet access:** Temporarily block all inbound internet traffic to PaperCut servers at the firewall or reverse proxy until patched.
3. **Hunt for compromise:** Check servers against the Indicators of Compromise listed in PaperCut's 24 December advance notice and review authentication, print-script, and administrative logs.
4. **Patch now:** Install `26.0.8` or `25.0.15` on the Application Server, all Site Servers and secondary print servers together, on the same branch, using Check for updates or the installers from PaperCut. Migrate any v24 or older servers to 26.0.8. Then run the compromise checks from PaperCut's bulletin even on servers you already upgraded.

## Sources

- [PaperCut NG/MF Security Bulletin (29 Dec 2026)](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/)
- [CVE-2026-94182 record (PaperCut)](https://cveawg.mitre.org/api/cve/CVE-2026-94182)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [CVE-2026-160619 record (PaperCut)](https://cveawg.mitre.org/api/cve/CVE-2026-160619)
- [CVE-2026-160620 record (PaperCut)](https://cveawg.mitre.org/api/cve/CVE-2026-160620)
- [PaperCut Advance Notice: Security Update Scheduled for 29 December 2026 AEDT](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/)
- [BleepingComputer: PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/)
- [The Hacker News: PaperCut Warns of AI-Generated Attacks Targeting Internet-Facing NG/MF Servers](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html)
