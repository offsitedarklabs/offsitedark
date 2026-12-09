---
title: "Emperador Ransomware Uses SystemKiller, a Microsoft-Signed Driver Tool That Kills Security Software From 30+ Vendors"
slug: "emperador-ransomware-systemkiller-byovd-dec-2026"
date: 2026-12-09
type: news
category: news
tags: [ransomware, emperador, systemkiller, byovd, malware, windows]
excerpt: "Symantec says the Emperador ransomware group, which it tracks as Imperialis, used a new BYOVD tool called SystemKiller to kill security processes from at least 30 vendors, then encrypted a financial firm and its sister manufacturer at the same time. No CVE. Not in CISA KEV."
source: "Symantec"
sourceUrl: "https://www.security.com/threat-intelligence/emperador-ransomware-pivots-affiliate"
draft: false
---

## Summary

Symantec's Threat Hunter Team reports that **Emperador**, a ransomware operation run by a group it tracks as **Imperialis**, breached a financial services company in Asia, used that foothold to reach a high-tech manufacturer in the same corporate group, and timed encryption at both. Before encrypting, the attackers ran **SystemKiller**, a tool that loads a Microsoft-signed kernel driver to terminate security software. Symantec says SystemKiller linked all three victims it investigated and had not been seen in its telemetry or in public reporting before.

No CVE is involved. The driver abuse is a Bring Your Own Vulnerable Driver (BYOVD) technique. Not in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Who reports it | Confirmed | Symantec Threat Hunter Team, from its own investigations |
| Group activity | Reported by Symantec | Active since at least August 2026, 60+ claimed victims by end of November; the attacks it investigated were centered in Asia |
| SystemKiller driver | Confirmed by Symantec | Embeds an XOR-encrypted `KSLDriver.sys` with a genuine Microsoft signature (compile time September 2011), loads it as a kernel service named `SystemKiller` |
| What it kills | Confirmed by Symantec | Hashes process names (64-bit FNV-1a) against 1,210 entries; Symantec resolved 138, covering 30+ vendors including Microsoft Defender, CrowdStrike Falcon, SentinelOne, Sophos, ESET, Kaspersky, Trellix, Trend Micro and Bitdefender. Its attempt against Symantec products failed |
| Origin of the tool | Reported by Symantec | Extended version of the public DefenderKiller project: same driver and loading method, plus the encrypted driver, hash table, loop modes and `--kill-svc` |
| Encryptor | Confirmed by Symantec | Rust, ChaCha20, one hardcoded 32-byte key per build, header, partial and full modes. Deletes shadow copies, backup catalog, restore points and event logs |
| AI-assisted tooling | Symantec's assessment | Versioned scripts and a shared work-item counter across victims, "consistent with AI-assisted tooling or authoring". No sign of an autonomous agent |
| Russian or CIS operators | Low-confidence assessment by Symantec | Based on the country exclusion list in the config |
| Named victims | Not stated | Symantec does not name the two organizations |

## How the intrusion ran

Per Symantec:

- Remote execution through scheduled tasks with Impacket-style names (`smbexec`, `wmiexec`, `atexec`).
- `LocalAccountTokenFilterPolicy` set to `1` on about 98 machines, mostly in a four-hour window on 25 October, enabling local admin reuse and pass-the-hash.
- Tunnels: NetBird, Cloudflare tunnels and Chisel. Chisel was staged at both victims.
- Payload delivery: encryptor split into `.tt` chunks and rebuilt with `copy /b`, or pulled from an internal staging server with BITSAdmin or Certutil.
- Four days before encryption, a script at the first victim tested credentials against the second company's VPN portal and firewall management login.

## Operator actions

1. **Block the driver.** Add the `KSLDriver.sys` SHA-256 from Symantec's IOC list to your driver blocklist, and turn on Microsoft's vulnerable driver blocklist (HVCI or WDAC) where you can. Alert on new kernel services named `SystemKiller`.
2. **Hunt** for `LocalAccountTokenFilterPolicy` set to `1` across many hosts at once, `copy /b` reassembly of `.tt` files, `bitsadmin /transfer` from internal hosts, and NetBird or Chisel binaries on servers.
3. **Use unique local admin passwords** (Windows LAPS) so one hash does not open every machine.
4. **Alert on EDR going quiet.** SystemKiller repeats its kill loop every five seconds by default; watch for sensor heartbeat loss.
5. **Load the IOCs** from Symantec's post: ransomware builds, SystemKiller, the driver, chunk files and Chisel.

## Sources

- [Symantec: One Breach, Two Victims: Emperador Ransomware Group Pivots to Sister Company](https://www.security.com/threat-intelligence/emperador-ransomware-pivots-affiliate)
- [BleepingComputer: Emperador ransomware uses new SystemKiller tool to disable security](https://www.bleepingcomputer.com/news/security/emperador-ransomware-uses-new-systemkiller-tool-to-disable-security/)
- [DefenderKiller (the public project SystemKiller extends, per Symantec)](https://github.com/redteamfortress/DefenderKiller)
