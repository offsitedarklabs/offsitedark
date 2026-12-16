---
title: "DEUTZ SerDia Updater Hijacked to Push a Credential Stealer to Hundreds of Organizations"
slug: "deutz-serdia-updater-supply-chain-credential-stealer-dec-2026"
date: 2026-12-04
type: news
category: news
tags: [deutz, serdia, supply-chain, credential-theft, stealer, malware, agents]
excerpt: "Microsoft Threat Intelligence says the official updater for DEUTZ SerDia engine diagnostic software delivered credential-stealing scripts to more than 1,000 devices at hundreds of enterprises from 2 December 2026. Microsoft assesses an agentic offensive framework, possibly ARTEX-derived, was used. No CVE. Not in CISA KEV."
source: "Microsoft Threat Intelligence"
sourceUrl: "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/"
draft: false
---

## Summary

The updater for **SerDia**, the engine diagnostic software from German engine maker **DEUTZ AG**, was turned into a delivery channel for credential-stealing malware. Microsoft Threat Intelligence says that starting **2 December 2026, 19:00 UTC**, `DeutzUpdateTool.exe` began installing beacons on devices, with widespread distribution from **3 December, 01:00 UTC**. In total the attack hit **more than a thousand devices across hundreds of enterprises**.

Field Effect first reported the campaign on 4 December 2026. No CVE is involved. Status: supply-chain compromise, actively used against customers.

## What happened

- The updater periodically pulls updates from `deutz-diagnose[.]de`. Microsoft says it could not confirm that specific update script was compromised, but calls it the likely path, since the attacker placed control PHP scripts on the same site and used it for exfiltration.
- The updater wrote scripts, `zz9911.exe` and `zz9911.lnk` to the all-users Startup folder, and `zz9911gpo.vbs` under the machine Group Policy startup scripts.
- Payloads staged under `C:\ProgramData\zz9911probe\`.
- Seven numbered script versions, `zz9911v8.vbs` through `zz9911v14.vbs`, appeared within 1 hour and 43 minutes on 3 December. Microsoft calls this pace consistent with agentic tooling and assesses an agentic offensive framework, "potentially ARTEX-derived", was used, while saying iterative scripts alone do not prove it.
- Field Effect lists the targets: saved browser credentials, DPAPI keys, Windows Credential Manager entries, SSH keys, AWS credentials, git credentials and stored Wi-Fi keys. Microsoft adds cloud, npm, VPN, email and SerDia/Sontheim configuration and license files.
- Data was POSTed to `deutz-diagnose[.]de/zz9911b/c.php`.
- Microsoft says the official deutz[.]com site showed no indication of being impacted.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Official SerDia updater delivered malware | Confirmed by Microsoft and Field Effect | `DeutzUpdateTool.exe` |
| Scale | Stated by Microsoft | 1,000+ devices, hundreds of enterprises |
| Update host deutz-diagnose[.]de compromised | Likely, per Microsoft | Not confirmed by Microsoft's research |
| Agentic framework used | Assessed by Microsoft | Lower confidence on which framework |
| deutz[.]com compromised | No indication, per Microsoft | |

## Operator actions

1. Find hosts with SerDia or `DeutzUpdateTool.exe` installed. Stop the updater until DEUTZ confirms a clean update channel.
2. Hunt for `C:\ProgramData\zz9911probe\`, `zz9911*` files in Startup folders, `zz9911gpo.vbs` in Group Policy startup scripts, and `rundll32.exe` loading `zzd64.dll` or `zzd32.dll`. Microsoft publishes hashes and Defender hunting queries.
3. Block `deutz-diagnose[.]de` and review proxy logs for past connections to it since late October 2026.
4. On any affected host, treat browser, SSH, cloud, git, VPN and Wi-Fi credentials as stolen. Rotate them and revoke sessions.

## Sources

- [Microsoft Threat Intelligence: Agentic offensive framework used in software supply chain attack affecting hundreds (14 December 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/)
- [Field Effect: credential-stealing VBS malware and DEUTZ (4 December 2026)](https://fieldeffect.com/blog/credential-stealing-vbs-malware-deutz)
- [BleepingComputer: AI-powered attack hijacked DEUTZ SerDia updates to push infostealer](https://www.bleepingcomputer.com/news/security/ai-powered-attack-hijacked-deutz-serdia-updates-to-push-infostealer/)
