---
title: "Nestlé Confirms Unauthorized Access to Employee, Consumer and Partner Data After Extortion Claims"
slug: "nestle-confirms-data-breach-employee-consumer-partner-dec-2026"
date: 2026-12-07
type: news
category: news
tags: [nestle, breach, data-breach, extortion, emperador, phishing, incident]
excerpt: "On 10 December Nestlé confirmed unauthorized third-party access to some company data, including employee information and certain consumer and partner data. It says the incident is contained and operations are unaffected. Emperador and The CABAL had claimed the breach, per BleepingComputer. No attribution, no victim count, no CVE. Not in CISA KEV."
source: "Nestlé"
sourceUrl: "https://www.nestle.com/ask-nestle/our-company/answers/cyber-security-incident"
draft: false
---

## Summary

Nestlé moved from "investigating" to "confirmed" in three days. On 7 December 2026 its incident page said it was investigating indications of a cybersecurity incident and had seen no impact on operations. On **10 December 2026** it updated the page: it has identified **unauthorized third-party access** to some company data, including **information on employees** and **certain consumer and partner data**.

Nestlé says it contained the incident with external cybersecurity specialists, that business operations are unaffected, and that it is informing authorities and, where appropriate, individuals. It will contact anyone affected once the investigation is complete.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Was data accessed? | **Confirmed** by Nestlé | Employee information, certain consumer data and certain partner data |
| Operations disrupted? | **No**, per Nestlé | "Our business operations and ability to serve our customers and consumers remain unaffected" |
| Who did it? | **Not attributed** by Nestlé | BleepingComputer reports claims by two extortion groups, Emperador and The CABAL |
| How much data? | **Not disclosed** by Nestlé | Emperador claimed 51 GB and 360,000 files with an $80 million demand, and The CABAL posted an archive it says holds 987,400 Microsoft Entra ID records, per BleepingComputer. Not verified here |
| Initial access | **Not disclosed** | No CVE or technique named |
| Victim count | **Not disclosed** | Notifications to follow after the investigation |

BleepingComputer says samples from both groups held matching employee and external guest account records, which points to a common data source. That is BleepingComputer's assessment, not Nestlé's.

## Why it matters

Directory records for employees and external guests are phishing fuel. Anyone who works with Nestlé as a supplier, distributor or agency should expect lures that reference real names, roles and account formats.

## Operator and user actions

1. **Partners and suppliers:** warn finance and AP teams. Verify any change to Nestlé banking details or payment instructions by a known phone number, not by reply.
2. **Nestlé guest accounts in your tenant or theirs:** review Entra ID guest access you hold with Nestlé and remove what is no longer needed.
3. **Everyone:** Nestlé's own advice is to watch for unexpected emails, texts or calls asking for login details or payment information, and not to open links or attachments from unknown senders.

Earlier Emperador coverage: [Emperador ransomware and the SystemKiller BYOVD tool](/signals/emperador-ransomware-systemkiller-byovd-dec-2026).

## Sources

- [Nestlé: Cybersecurity incident (updates of 7 and 10 December 2026)](https://www.nestle.com/ask-nestle/our-company/answers/cyber-security-incident)
- [BleepingComputer: Nestlé confirms cyberattack impacting customer, partner data (10 December 2026)](https://www.bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data/)
