---
title: "Monash IVF Confirms Attackers Copied Patient Health and Treatment Data Through Phishing and a Website Flaw"
slug: "monash-ivf-patient-health-data-breach-dec-2026"
date: 2026-12-04
type: news
category: news
tags: [monash-ivf, healthcare, breach, data-breach, social-engineering, australia]
excerpt: "Monash IVF Group told the ASX on 4 December 2026 that attackers got in through a successful social engineering attempt and, separately, a website vulnerability, and copied health and treatment data for some patients, plus names, dates of birth, Medicare numbers and bank details for some. Number affected not yet known. No CVE. Not in CISA KEV."
source: "Monash IVF Group"
sourceUrl: "https://announcements.asx.com.au/asxpdf/20261204/pdf/077g9l9j6v30cd.pdf"
draft: false
---

## Summary

Monash IVF Group, one of Australia's largest fertility providers, told the Australian Securities Exchange on **4 December 2026** that it had found **material unauthorised access** to some of its data between 1 and 2 December. The attacker used **two pathways**: a successful social engineering attempt, and separate access through a website vulnerability.

Preliminary analysis, per the company, shows that for some individuals **health and treatment information was accessed and copied**. For some people the data may also include names, contact details, dates of birth, government identifiers including **Medicare numbers**, and **bank account and other financial details**. Monash IVF does not yet know how many people are affected and says it will contact them directly.

No CVE is named and the vulnerable website component is not identified, so nothing applies to CISA KEV. Status: confirmed breach, investigation at an early stage.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Unauthorised access and copying of data | Confirmed by Monash IVF | ASX announcement, 4 December 2026 |
| When it was found | Stated by Monash IVF | Between 1 and 2 December 2026 |
| How the attacker got in | Stated by Monash IVF | A successful social engineering attempt, plus separate access through a website vulnerability |
| Which website flaw | Not disclosed | No product or CVE named |
| Data types | Stated by Monash IVF | Health and treatment information for some patients; for some, names, contact details, dates of birth, government identifiers including Medicare numbers, bank and financial details |
| People affected | Not yet known | Monash IVF is working with external forensic experts |
| Data published or leaked | No evidence so far, per Monash IVF | |
| Ransomware claim | None at time of reporting | Reported by BleepingComputer on 6 December 2026 |
| Clinical impact | None, per Monash IVF | Clinics, labs and day hospitals operating; stored embryos, eggs and sperm not affected |
| Regulators | Notified | Office of the Australian Information Commissioner and the Australian Cyber Security Centre |

## Why it matters

Fertility treatment records are among the most sensitive health data there is, and they come here with Medicare numbers and bank details for some people. That combination supports targeted extortion and very convincing phishing. The two-pathway entry is also a reminder that a patched website does not close an incident when a staff account was phished at the same time.

## Operator and user actions

1. Monash IVF patients: be suspicious of any email, call or text that claims to be from Monash IVF and asks you to click a link, open an attachment or share passwords or payment details. The company's support line is 1800 628 533 and updates will go to monashivf.com.
2. Watch bank accounts for unexpected debits and be careful with anyone quoting your Medicare number as proof they are legitimate.
3. Healthcare providers: review the public web applications that sit next to patient systems, and check for help-desk and staff social engineering in the same window. Both paths were used here.
4. Australian security teams: brief staff on Monash IVF themed lures, alongside the recent [Woolworths breach](/signals/woolworths-customer-database-breach-14-million-dec-2026).

## Sources

- [Monash IVF Group ASX announcement: Material unauthorised data access (4 December 2026)](https://announcements.asx.com.au/asxpdf/20261204/pdf/077g9l9j6v30cd.pdf)
- [BleepingComputer: Monash IVF data breach exposes fertility, patient data (6 December 2026)](https://www.bleepingcomputer.com/news/security/monash-ivf-data-breach-exposes-fertility-patient-data/)
