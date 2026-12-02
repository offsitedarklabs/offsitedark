---
title: "Microsoft Ties a Fast ISP Intrusion to a CyberStrikeAI Console, Finds Seven Similar Cases"
slug: "microsoft-cyberstrikeai-isp-intrusion-dec-2026"
date: 2026-12-01
type: news
category: ai
tags: [microsoft, cyberstrikeai, artex, agentic, llm-agents, linux, breach, web-shell]
excerpt: "Microsoft says an intrusion at an internet service provider queried subscriber records about seven minutes after the first recovered command and put PHP shells on three peer servers within 13 minutes. Hosts talked to a CyberStrikeAI console. Microsoft assesses AI-assisted orchestration but not full autonomy. No CVE. Not in CISA KEV."
source: "Microsoft Threat Intelligence"
sourceUrl: "https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/"
draft: false
---

## Summary

Microsoft Threat Intelligence published a case study on **1 December 2026** about an intrusion at an unnamed **internet service provider**. Entry was command execution through a custom PHP application on a Linux server. From there the operation read the app's configuration, recovered database credentials, and used the application's own database helper to query **subscriber records about seven minutes after the first recovered command**. Within **13 minutes** it had uploaded **PHP shells to three peer servers** through an upload handler it found on a connected app. When direct outbound connections failed, it set up a peer with working connectivity as an **internal relay**.

The compromised hosts talked to `2[.]26[.]80[.]51`. When Microsoft looked, that address and the domain `internet-money[.]xyz` served a **CyberStrikeAI** console. CyberStrikeAI is an AI-native, self-hostable platform built for authorized penetration testing. Microsoft says the operator later replaced it on the same host with a modified **ARTEX** console rebranded as "Hounded", and warns that this alone does not tie the case to earlier ARTEX activity.

No CVE is involved. Status: **Actively Exploited** (confirmed intrusions). No CVE, so nothing to list in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Intrusion at an ISP with subscriber data accessed | Confirmed by Microsoft | Names, phone numbers, addresses, account and equipment identifiers. The post gives no count of affected customers |
| Infrastructure linked to CyberStrikeAI | Confirmed by Microsoft | Console at `2[.]26[.]80[.]51` / `internet-money[.]xyz` at analysis time |
| AI drove the operation | Assessed, not proven | Microsoft: AI capabilities "assisted portions of the operation"; the evidence does not establish complete autonomy or a continuous end-to-end C2 session |
| Initial access vector | Partly stated | Command execution through a custom PHP application. No CVE or product named |
| Other victims | Seven more intrusions | Shared task-ID naming, shell command patterns and fast retry loops. Microsoft's table lists a government organization, a retailer, a telecom and payments provider, a business school, a university and a shared hosting provider. No shared infrastructure and no known console linked |
| Attribution to a named actor | Not stated | Microsoft names no group |

## Why it matters

This month brought several "AI-enabled attack" claims from governments with no technical detail behind them. This one comes with telemetry, timings, a console link and IOCs. It also shows the limits: even Microsoft can show speed and adaptive retries, but not which steps a model chose. It fits the earlier [FBI FLASH on ARTEX](/signals/artex-fbi-flash-agentic-intrusions) and the [Swiss NCSC report](/signals/swiss-ncsc-agentic-ai-intrusions-2026), which named exposed ARTEX and CyberStrikeAI consoles.

## Operator actions

1. Hunt for web server or app-runtime processes (php-fpm, httpd, nginx workers, node, Java app servers) spawning `sh` or `bash`, especially followed by reads of app config files and a burst of database queries.
2. Look for new PHP files in upload directories on servers that talk to each other, and deny PHP execution in upload paths.
3. Do not limit hunting to binaries that connect to the internet. Microsoft notes the payloads talked to **local listeners** on a relay peer.
4. Block and search for the IOCs below in proxy, DNS, firewall and EDR data.
5. If you find application-origin shells: isolate the host but keep logs, rotate the database credentials stored in the app config, revoke tokens, and review the databases and identity systems that app could reach.

### Indicators (from Microsoft, defanged)

| Indicator | Type | Microsoft's description |
|-----------|------|-------------------------|
| `2[.]26[.]80[.]51` | IP | Console contact; active CyberStrikeAI infrastructure |
| `internet-money[.]xyz` | Domain | Associated with the console IP |
| `78[.]47[.]123[.]137` | IP | Executable downloads, connectivity tests, relay destination |
| `9c70b61a4c0da2dd6d8c998a52c7b60c9d4005e2e36e658e94af9f18fb4f13f1` | SHA-256 | PHP web shell |

Microsoft notes these describe this case and are not permanent reputation.

## Sources

- [Microsoft Security Blog: Threat actors use AI-assisted framework to target Linux systems (1 December 2026)](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/)
- [Microsoft Threat Intelligence: what defenders need to know about ARTEX (25 November 2026)](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/)
- [FBI FLASH on ARTEX (offsitedark Signal)](/signals/artex-fbi-flash-agentic-intrusions)
