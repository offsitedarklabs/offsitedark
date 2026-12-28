---
title: "ShadowWraith and FrostyStash: Microsoft Takes Apart Secret Blizzard's .NET Espionage Tooling"
slug: "microsoft-shadowwraith-frostystash-secret-blizzard-dotnet-dec-2026"
date: 2026-12-11
type: news
category: news
tags: [microsoft, secret-blizzard, turla, malware, nation-state, windows]
excerpt: "Microsoft Threat Intelligence published an analysis of ShadowWraith, a .NET backdoor that compiles and runs operator-sent C# in memory, used by Storm-2453, which it assesses with moderate confidence is a Secret Blizzard (Turla) sub-cluster. It also details the three-process FrostyStash framework and the FrostyMorph obfuscator, with hashes and Defender detections. No CVE. Not in CISA KEV."
source: "Microsoft Threat Intelligence"
sourceUrl: "https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/"
draft: false
---

## Summary

On **11 December 2026** Microsoft Threat Intelligence published a reverse-engineering write-up of three pieces of .NET tooling used by **Secret Blizzard**, the Russian state actor that CISA attributes to Center 16 of the FSB and that other vendors call **Turla**, VENOMOUS BEAR, Snake and Uroburos.

- **ShadowWraith**: a 64-bit .NET backdoor that compiles operator-supplied C# source **in memory**, either running it once or keeping it loaded as a module. Microsoft attributes it to **Storm-2453**, which it assesses "with moderate confidence" is a Secret Blizzard sub-cluster focused mainly on networks in **Asia and the Middle East**.
- **FrostyStash** (also tracked as STOCKSTAY): a framework split into three hidden WinForms processes, a bridge, a network component and a system component, that talk over local IPC and keep state in an on-disk SQLite database. Used by Secret Blizzard's Kazuar sub-cluster (Europe, Asia, South America). Google Threat Intelligence Group first exposed it in June 2026.
- **FrostyMorph** (also tracked as K1MORPHER): the obfuscator protecting FrostyStash and Kazuar. It derives its decryption key from the assembly's own .NET GUID metadata stream, so the key never sits in the normal code path.

Microsoft says both sub-clusters actively target networks in **Ukraine**. Secret Blizzard's usual targets are ministries of foreign affairs, embassies, government offices, defense departments and defense contractors. No CVE or initial-access exploit is described, so CISA KEV does not apply.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| ShadowWraith capabilities | Confirmed by Microsoft analysis | In-memory C# compile and execute, persistent modules, layered C2 transports, AES-encrypted embedded config |
| Storm-2453 as a Secret Blizzard sub-cluster | Moderate confidence, per Microsoft | |
| FrostyStash design | Confirmed by Microsoft analysis | Bridge, network (WebSocket C2) and system components; SQLite tables named Market, News, Trade |
| Initial access vector | Not described | |
| Victims | Not named | Regional focus only |
| IOCs | Published | Two ShadowWraith and three FrostyStash SHA-256 hashes; a C2 URL under a WordPress plugin path in the ShadowWraith config |

## Why it matters

Compile-on-the-host backdoors leave little on disk for file scanners. The operator ships source code, not binaries, and the payload lives only in memory. Hunting has to look at behavior: .NET processes invoking the compiler at runtime, hidden WinForms processes talking to each other, and long-lived WebSocket connections from user-space binaries.

## Defender actions

1. Pull the five SHA-256 hashes from Microsoft's IOC table into your EDR and retro-hunt.
2. If you run Defender, confirm these detections are present and not excluded: `Backdoor:Win64/ShadowWraith.A!dha`, `Backdoor:MSIL/ShadowWraith.B!dha`, `HackTool:MSIL/FrostyStash.*!dha`, `HackTool:MSIL/FrostyMorph.A!dha`, and the MDE alert "Secret Blizzard actor activity detected".
3. Microsoft's hardening list: network protection and tamper protection on, EDR in block mode, cloud-delivered and real-time protection on, ASR rules for obfuscated scripts, email executables, PsExec/WMI process creation and low-prevalence executables, and block outbound RDP to the internet.
4. Government, diplomatic and defense networks in Asia, the Middle East and Ukraine should treat this as a priority hunt.

## Sources

- [Microsoft Threat Intelligence: ShadowWraith and FrostyMorph, reverse engineering Secret Blizzard's .NET arsenal (11 December 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/)
- [The Hacker News: Microsoft details ShadowWraith Windows backdoor (12 December 2026)](https://thehackernews.com/2026/12/microsoft-details-shadowwraith-windows.html)
