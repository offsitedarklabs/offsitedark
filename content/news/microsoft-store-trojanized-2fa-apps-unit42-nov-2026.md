---
title: "Unit 42: Trojanized 2FA and AI Apps on the Microsoft Store Backdoored 220 Victims"
slug: "microsoft-store-trojanized-2fa-apps-unit42-nov-2026"
date: 2026-11-30
type: news
category: news
tags: [microsoft-store, windows, malware, credentials, malvertising, electron]
excerpt: "Unit 42 found four trojanized Microsoft Store apps (2FA Code Engine, Ascalora, Velora Auth, Vespera Auth) live between September and November 2026. The MSIX apps used runFullTrust to leave the sandbox, pulled C2 from Telegram dead drops and planted backdoors posing as Boost Note and GitHub Desktop. Unit 42 counted 220 active victims. Removed from the Store. No CVE, so Not in CISA KEV."
source: "Palo Alto Networks Unit 42"
sourceUrl: "https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-11-29-Trojanized-applications-in-app-store.txt"
draft: false
---

## Summary

Palo Alto Networks **Unit 42** published a timely-threat-intel note (added to its GitHub repo on **30 November 2026**) on **four trojanized apps in the Microsoft Store**: **2FA Code Engine**, **Ascalora** (AI image upscaler), **Velora Auth** and **Vespera Auth**. Unit 42 says it coordinated with Microsoft to remove them. Victims found the apps by searching for "authenticator" and following SEO-poisoned or malvertised links to real `apps.microsoft[.]com` listings, so the installer was Microsoft-signed and SmartScreen stayed quiet. Unit 42 reports **220 active victims** across two campaigns from its tracking of the operators' C2.

This follows [eSentire's report](https://www.esentire.com/blog/vinci-rat-lives-in-the-microsoft-store) (24 November) of a Microsoft Store app, "Setup Assistant", delivering Vinci RAT. Two campaigns in a month: a Store listing is not a trust signal.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Which apps? | Confirmed (Unit 42) | 2FA Code Engine v93.11.1 (Store ID `XP8C94NJ9JQ6B9`), Vespera Auth (`9nd3qbr2cz92`), Ascalora (`9p95dxd16db6`), Velora Auth (package `Maurodevps.VeloraAuth`) |
| When? | Confirmed (Unit 42) | Wave 1, 2FA Code Engine (Win32/WinGet, installer signed by FILIP KOZJAK and Caphyon SRL): 22 September to 15 October 2026. Wave 2, MSIX/Electron apps: late October into November |
| How did they escape the sandbox? | Confirmed (Unit 42) | MSIX apps request `runFullTrust` and run outside the AppContainer. Malicious code sits in a ~182 MB Electron build, in `resources\app.asar` |
| Did the apps work? | Confirmed (Unit 42) | Yes. Working TOTP generator or image upscaler. Generating a 2FA code could trigger a C2 check-in |
| C2 | Confirmed (Unit 42) | Gateway domains pulled from Telegram channel previews using an XOR marker. AES-256-GCM traffic with a hardcoded key |
| Defense evasion | Confirmed (Unit 42) | Stops if it sees a non-Defender AV or EDR. On Defender-only hosts it asks for UAC and adds an exclusion for `C:\` |
| Persistence | Confirmed (Unit 42) | PowerShell stagers drop trojanized Electron shells named `Boost Note.exe` or `GitHubDesktop.exe`, run from scheduled tasks and Run keys, plus a reserve implant posing as `Fileside.exe` |
| Victim count | Reported by Unit 42 | 220 active victims from live C2 tracking. Not independently verified |
| Download counts | Not confirmed | BleepingComputer says "hundreds of downloads". Unit 42's note gives no figure |
| Attribution | Unknown | No actor named |

## Indicators (from Unit 42, defanged)

- Stage-2 staging and gateways: `lodercheck[.]xyz`, `lodertech[.]xyz`, `lodereservehost[.]xyz`, `yg2gh9erfyh5f4g[.]top`, `fruwertrwasq23[.]top`
- Wave-1 infrastructure: `dir.sonikjp[.]org`, `load.kokas4d[.]org`, `pub.futsalbandung[.]org`
- Payload hosting: `github[.]com/Mikepreston1/pssw13`
- Wave-1 artifacts: `%LOCALAPPDATA%\Notonlycode\2FA Code Engine\2FA Code Engine.exe`, `%TEMP%\vxhpejAggregate.ps1`
- Full hash list in the Unit 42 note.

## Operator actions

1. Hunt for the four packages: `Get-AppxPackage -AllUsers | Where-Object Name -match 'Velora|Vespera|Ascalora'` and look for `2FA Code Engine` under `%LOCALAPPDATA%\Notonlycode`.
2. Check Defender for a `C:\` path exclusion: `Get-MpPreference | Select-Object -ExpandProperty ExclusionPath`.
3. Look for scheduled tasks and Run keys that start `Boost Note.exe`, `GitHubDesktop.exe` or `Fileside.exe` from user-writable paths, and for DNS or proxy hits on the domains above.
4. Any account enrolled in Velora Auth, Vespera Auth or 2FA Code Engine: treat it as compromised, rotate the password and re-enroll MFA in a trusted authenticator (Unit 42).
5. Unit 42 recommends disabling consumer Microsoft Store apps by Group Policy and blocking packaged apps with `runFullTrust` where you can.

## Sources

- [Unit 42 timely threat intel: Trojanized programs from app store](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-11-29-Trojanized-applications-in-app-store.txt)
- [eSentire: Vinci RAT delivered through a malicious Microsoft Store app](https://www.esentire.com/blog/vinci-rat-lives-in-the-microsoft-store)
- [BleepingComputer: Fake 2FA and AI apps on Microsoft Store hide backdoors](https://www.bleepingcomputer.com/news/security/fake-2fa-and-ai-apps-on-microsoft-store-hide-backdoors/)
