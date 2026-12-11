---
title: "Operation Checkmate: German Police Seize Chaos Ransomware Sites, Tie the Group to BlackSuit and Royal"
slug: "chaos-ransomware-operation-checkmate-blacksuit-royal-dec-2026"
date: 2026-12-08
type: news
category: news
tags: [chaos, blacksuit, royal, ransomware, takedown, law-enforcement, malware]
excerpt: "German prosecutors and the LKA Niedersachsen said on 8 December 2026 that they took over the onion leak and extortion sites of the Chaos ransomware group, which they say is the same crew as BlackSuit and Royal. Four suspects were arrested in Ukraine. Over 670 victims, about USD 370 million in damage. No CVE, not in CISA KEV."
source: "LKA Niedersachsen"
sourceUrl: "https://www.presseportal.de/blaulicht/pm/105578/6405831"
draft: false
---

## Summary

On **8 December 2026** the Zentralstelle Cybercrime Niedersachsen (ZCN) at the Generalstaatsanwaltschaft Oldenburg and the Lower Saxony State Criminal Police Office (**LKA Niedersachsen**) announced that they had shut down the technical infrastructure of the **Chaos** ransomware group under the name **Operation Checkmate**.

The investigators say Chaos is the same group whose infrastructure they took down in July 2025 as **BlackSuit**, and which ran an earlier campaign as **Royal**. They kept watching the group after the BlackSuit takedown and already knew the new Chaos infrastructure.

No CVE is involved, so nothing applies to CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Chaos = BlackSuit = Royal | Stated by German investigators | Same group across all three brands, per the joint release |
| Leak and extortion sites | Taken over | The LKA took over several onion domains under a seizure order obtained by the ZCN. Visitors now see a law enforcement seizure banner |
| Timeline | Per the release | Chaos first appeared in February or March 2025. An LKA-initiated action in April 2026 seized the leak and extortion sites. A further international operation followed in November 2026 |
| Partners | Per the release | BKA, Europol, Homeland Security Investigations, FBI, the Polish Central Cybercrime Bureau, the French cybercrime office and the Ukrainian Cyber Police |
| Arrests | Ukrainian Cyber Police, per the release | 70 searches, four suspects aged 24 to 34 arrested. At least three more suspects identified and not yet in custody |
| Victims and damage | German authorities' estimate | Over 670 victims worldwide across all campaigns, 40 in Germany. About USD 370 million in damage, more than USD 500 million demanded |
| Targeting | Per the release | "Big game hunting", focus clearly on the USA. One affected company in Germany known for the Chaos campaign |
| Earlier BlackSuit action, 24 July 2025 | Per the release | Four central servers taken offline, nine clear and dark web domains seized, nearly USD 900,000 frozen and seized |
| Affiliates and decryptors | Not stated | The release does not mention decryption keys or affiliate data |

## Why it matters

This crew has now survived two rebrands. Seizing a leak site disrupts extortion, it does not remove access the group already has inside networks. Expect the people still at large to come back under a new name, with the same tooling and the same habit of going after high-value targets.

## Operator actions

1. If you were a Chaos, BlackSuit or Royal victim, report it. The LKA explicitly asks companies to file reports, and in Germany that goes to the ZCN or your state LKA. In the US, report to the FBI at ic3.gov.
2. Do not treat the takedown as the end of the threat. Keep hunting for the access paths ransomware crews use: exposed remote access, unpatched edge devices, and help-desk social engineering.
3. Check whether your data appeared on the Chaos leak site before the seizure, and treat any listed data as public.

## Sources

- [LKA Niedersachsen and ZCN Oldenburg: joint press release, Operation Checkmate (German), 8 December 2026](https://www.presseportal.de/blaulicht/pm/105578/6405831)
- [NDR: Schlag gegen Darknet-Gruppe "Chaos" (German), 8 December 2026](https://www.ndr.de/nachrichten/niedersachsen/oldenburg_ostfriesland/erfolg-fuer-cybercrime-ermittler-schlag-gegen-darknet-gruppe-chaos,cybercrime-154.html)
- [BleepingComputer: Police seize Chaos ransomware sites, confirm link to BlackSuit, 11 December 2026](https://www.bleepingcomputer.com/news/security/police-seize-chaos-ransomware-sites-confirm-link-to-blacksuit/)
