---
title: "Fake IT Support Delivers SynkLoader and Uploads 43.8 GB with AzCopy"
slug: "synkloader-fake-it-support-azcopy-exfiltration-dec-2026"
date: 2026-12-29
type: news
category: news
tags: [unit-42, synkloader, malware, windows, stealer, social-engineering]
excerpt: "Unit 42 reports that attackers posing as IT support installed SynkLoader on Windows systems between 20 November and 10 December 2026. In one intrusion they uploaded about 43.8 GB to Azure storage in roughly 80 minutes. No CVE is involved."
source: "Unit 42"
sourceUrl: "https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-29-Fake-IT-Support-Campaign-Delivers-SynkLoader-Variants-and-28-Extension-Cloud-Exfiltration.txt"
draft: false
---

## What happened

Unit 42 published a report on 29 December 2026 about a fake IT support campaign that delivers variants of the **SynkLoader** backdoor. The attackers contacted employees through external chats and voice calls and persuaded them to run remote-support tools, droppers or shell commands. Status: **Actively Exploited**, Medium confidence.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| When did it happen? | Reported by Unit 42 | Between 20 November and 10 December 2026 |
| How many victims? | Partially known | Three confirmed intrusions at one organization. Two other organizations connected to or looked up the same staging and command-and-control hosts |
| How much data was stolen? | Reported by Unit 42 | About 43.8 GB uploaded in roughly 80 minutes during the 27 November intrusion |
| Who is behind it? | Not stated | Unit 42 does not name a threat actor in this report |

## How the backdoor ran

- A batch script, `DefenderUpdate.bat`, downloaded from Azure storage, unpacked portable Python into a random nine-character folder under `%LOCALAPPDATA%`. It installed packages including `web3` and ran the backdoor as `nn.py` with `pythonw.exe`. The operators created scheduled tasks with random seven-character names.
- An MSI installer, `wmbupd.msi`, named FactAuth, was run after a remote-support session. It set up the same kind of Python backdoor and also queried the public Ethereum Sepolia test network.
- In two intrusions, the operators used `azcopy.exe` to upload 28 types of files modified since 1 January 2019, including Outlook mailboxes, Office documents, databases, backups and QuickBooks files.

## Operator actions

1. Look for `pythonw.exe` or `python.exe` running `nn.py` or `start.py` from nine-character folders under `%LOCALAPPDATA%`.
2. Check for pip installs of `web3`, `pywinpty`, `pywin32` and `pythonnet` on ordinary workstations.
3. Search for MSI installations with UpgradeCode `{BD8D1EDE-0B01-44A4-83F7-00382729959B}` or the custom action `LaunchGUP`.
4. Alert on `azcopy.exe` running from user Downloads folders, especially recursive uploads of many file types.
5. Block the exact hosts `gearstechlow.blob.core.windows[.]net`, `cloudmint.blob.core.windows[.]net`, `tracemesh.blob.core.windows[.]net`, `devanvil.blob.core.windows[.]net` and `servpackage[.]com`, plus the other command servers in Unit 42's report. Do not block the parent Azure domains. Unit 42 also says not to block the legitimate Sepolia RPC service.
6. Limit external chats and calls to employees where possible, and tell staff to verify unexpected support contacts through the internal help desk.

## Sources

- [Unit 42: Fake IT Support Campaign Delivers SynkLoader Variants and Cloud Exfiltration](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-29-Fake-IT-Support-Campaign-Delivers-SynkLoader-Variants-and-28-Extension-Cloud-Exfiltration.txt)
- [Unit 42: earlier fake IT support campaign, 9 December 2026](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-09-Fake-IT-support-for-Mister-Shell-RAT-and-EtherRAT-Dropper.txt)
