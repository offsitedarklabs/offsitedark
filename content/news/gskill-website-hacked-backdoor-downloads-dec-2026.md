---
title: "G.SKILL Website Download Links Hijacked to Push a JavaScript Backdoor"
slug: "gskill-website-hacked-backdoor-downloads-dec-2026"
date: 2026-12-04
type: news
category: news
tags: [g-skill, supply-chain, malware, backdoor, windows, breach]
excerpt: "BleepingComputer confirmed that software download links on gskill.com pointed to gskill[.]cfd, serving an unsigned MSI that hides a backdoor inside a signed Twake Desktop app. If you installed G.SKILL software recently, treat the PC as compromised. No CVE. G.SKILL has not commented. Not in CISA KEV."
source: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/gskill-website-hacked-to-distribute-malware-in-software-downloads/"
draft: false
---

## Summary

Memory and peripherals maker **G.SKILL** had software download links on its own website, `gskill.com`, changed to point at an outside domain, `gskill[.]cfd`. BleepingComputer reported it on **4 December 2026** after a reader tip and says it independently confirmed both the changed links and the malware. G.SKILL had not responded when the story ran.

The fake downloads are ZIPs with an unsigned MSI. The MSI drops a legitimately signed **Twake Desktop** executable whose `resources/app.asar` archive was modified to carry a backdoor in `gui/main.js`. The signed binary loads the attacker's JavaScript, so the payload runs under a trusted signature.

Status: **Actively Exploited** (live malicious downloads, at least one victim reported on Reddit). Confidence: **Medium**. Everything below is reported by BleepingComputer; there is no second primary source yet.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Were gskill.com download links changed? | Confirmed by BleepingComputer | Links pointed to `gskill[.]cfd`. An archived page from 23 November still showed files on G.SKILL's own domain |
| Does the outside domain serve malware? | Confirmed by BleepingComputer | Analysis of a fake "Trident Z Lighting Control" installer |
| Domain details | Reported by a reader to BleepingComputer | Registered 1 December 2026 via NiceNIC, hosted at `91.219.238[.]66` (Hungary) |
| What the malware does | Reported by BleepingComputer | Installs to a `TechMaxliteTechSoft` folder, runs at logon, makes a victim ID, sends computer name, Windows username and campaign IDs to `privatel11ayer[.]com`, polls about every 3 minutes, can run JavaScript and download more malware. Campaign ID `gskill03` |
| When the site was compromised | Unknown | Somewhere between 23 November and 4 December, going by the archive and the domain date |
| How many people downloaded it | Unknown | |
| Follow-on payloads | Unknown | |
| G.SKILL statement | None at time of writing | |

## Operator actions

1. Do not download software from gskill.com until G.SKILL confirms the site is clean.
2. Block `gskill[.]cfd`, `privatel11ayer[.]com` and `91.219.238[.]66` at DNS and egress.
3. Hunt for a `TechMaxliteTechSoft` folder, a Twake Desktop install nobody asked for, and new logon autostart entries on Windows machines, especially gaming and workstation builds that use G.SKILL RGB tools.
4. If you find it: isolate the machine, change passwords from a clean device, and reinstall Windows. BleepingComputer recommends a clean install because the operator could have run anything.
5. Check proxy logs for connections to the domains above since 23 November.

## Sources

- [BleepingComputer: G.SKILL website hacked to distribute malware in software downloads](https://www.bleepingcomputer.com/news/security/gskill-website-hacked-to-distribute-malware-in-software-downloads/)
- [G.SKILL official website](https://www.gskill.com/)
