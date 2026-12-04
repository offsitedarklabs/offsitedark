---
title: "DoorDash Confirms AI-Assisted Breach of User Contact Data, Active October 22 to November 25"
slug: "doordash-ai-assisted-breach-user-contact-data-dec-2026"
date: 2026-12-04
type: news
category: news
tags: [doordash, breach, ai-assisted-attack, data-breach, phishing, incident]
excerpt: "DoorDash says unauthorized actors used automated AI tools to exploit a vulnerability and access user information, mostly names, emails, phone numbers and delivery addresses. It reports no passwords, full bank details or payment cards. No CVE, no victim count, no technical detail. Not in CISA KEV."
source: "DoorDash"
sourceUrl: "https://help.doordash.com/en-us/consumers/article/november-2026-security-incident"
draft: false
---

## Summary

DoorDash published an incident FAQ, reported by BleepingComputer on **3 December 2026**, saying that in November it discovered **unauthorized actors used AI tools to gain access to information about its users**. The company says it shut down the access, launched an investigation and patched the affected systems. Most of the affected data was contact information: **names, email addresses, phone numbers and delivery addresses or drop-off locations**.

DoorDash says no full bank account information, payment card information or passwords were accessed. It has contacted law enforcement and hired an independent cybersecurity firm. It says it does not know who the attackers are or what they wanted.

No CVE is involved, so nothing applies to CISA KEV. Status: confirmed breach, vulnerability closed per DoorDash.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Unauthorized access to user data | Confirmed by DoorDash | Discovered in November 2026 |
| Data types | Stated by DoorDash | Vast majority contact information. For consumers, no government ID numbers, driver's license data, passwords, full bank account or payment card data |
| Attack method | Partly stated | "Automated AI tools" used to gain access. DoorDash says it "closed the vulnerability" but names no flaw, product or CVE |
| Dates | Reported by BleepingComputer from the notification | Probing between 22 October and 25 November 2026. First access date and dwell time not disclosed |
| Number of people affected | Not disclosed | |
| Attribution and motive | Not known | DoorDash says it has no evidence of identity or motive |
| Misuse of the data | None known | DoorDash says it has no evidence the data was used to cause harm |

## Why it matters

The data is the kind that makes phishing and delivery-themed scams convincing: a real name, phone number and home address. DoorDash itself warns that AI makes scam messages more polished, so a clean message proves nothing. The "AI" part of the claim is DoorDash's own description. There is no public telemetry to check how much of the intrusion was automated.

## Operator and user actions

1. If you use DoorDash, treat unexpected texts, emails and calls that mention your name or address as suspect. DoorDash says it will never ask for your password or login codes.
2. DoorDash says no password change is required. Enabling MFA or passkeys on the account is still reasonable.
3. Security teams: expect lures that use delivery details against staff who order to home or office addresses. Brief help desks on callbacks that quote an address.
4. Questions for affected users go to the DoorDash call center listed in its FAQ.

## Sources

- [DoorDash Help Center: What to know about a recent DoorDash security incident](https://help.doordash.com/en-us/consumers/article/november-2026-security-incident)
- [BleepingComputer: DoorDash discloses data breach caused by AI-powered cyberattack (3 December 2026)](https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/)
- [CBC News coverage (3 December 2026)](https://www.cbc.ca/news/canada/doordash-cyberattack-personal-info-accessed-9.7447175)
