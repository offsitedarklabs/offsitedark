---
title: "Avant Data Breach Hits 10.99 Million People After Attacker Used a Vendor's Credentials"
slug: "avant-data-breach-11-million-vendor-credentials-dec-2026"
date: 2026-12-07
type: news
category: news
tags: [avant, breach, credentials, third-party, fintech, data-breach]
excerpt: "Online lender Avant reported 10,986,148 people affected to the Oregon Department of Justice on 7 December 2026. An attacker used a third-party vendor's credentials to reach stored data from 8 April to 26 October 2026, including SSNs, government IDs and bank account and routing numbers. No CVE, not in CISA KEV."
source: "Avant"
sourceUrl: "https://www.avant.com/consumer-notice/"
draft: false
---

## Summary

Chicago-based online lender **Avant, LLC** posted a notice of data breach and reported the incident to state regulators on **7 December 2026**. Its filing with the Oregon Department of Justice lists **10,986,148** people affected and a breach period of **8 April 2026 to 26 October 2026**.

Avant says an unauthorized third party got in "by using the credentials of a third-party vendor". It spotted an alert on 27 October 2026 and confirmed on 7 November that personal information was involved.

No CVE is involved, so nothing applies to CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| People affected | 10,986,148, per the Oregon DOJ filing | Reported 7 December 2026 |
| Entry point | Confirmed by Avant | Credentials of a third-party vendor. Avant revoked them |
| Dwell time | Per Avant and the Oregon filing | Earliest access 8 April 2026, detected 27 October 2026 |
| Data exposed | Confirmed by Avant, varies per person | SSN, date of birth, phone, address, email, internal customer ID, government ID, bank account and/or routing number. Credit card data for a "limited subset" of Avant-branded card holders |
| Attacker | Not named by Avant | SecurityWeek reports the N0n extortion group listed Avant on its leak site on 2 December. Not confirmed by Avant |
| Data published | Claimed by N0n, per SecurityWeek | Not verified here |
| Remediation for victims | Per Avant | 24 months of TransUnion credit monitoring at no charge |

## Why it matters

One vendor login gave an attacker more than six months of access to a lender's data. SSNs plus bank account and routing numbers is the set used for account takeover and fraudulent ACH pulls. If you run a business that gives vendors standing credentials to production data, this is the failure mode.

## Operator actions

1. **Affected people:** freeze your credit with all three bureaus, enroll in the offered monitoring, and watch bank accounts for small test debits and new ACH payees. Expect phishing that quotes your Avant details.
2. **Security teams:** inventory vendor accounts with access to customer data. Require MFA, scope them to what the vendor needs, alert on use outside expected hours and volumes, and expire them by default.
3. Treat a long dwell time as the main lesson. Avant's detection came from an alert more than six months after first access. Review whether your logging would catch a valid vendor login pulling data at scale.

## Sources

- [Avant: Notice of Data Breach](https://www.avant.com/consumer-notice/)
- [Oregon Department of Justice: data breach reports (Avant, LLC, 7 December 2026)](https://justice.oregon.gov/consumer/DataBreach/Home/)
- [SecurityWeek: Avant Data Breach Impacts Close to 11 Million People, 11 December 2026](https://www.securityweek.com/avant-data-breach-impacts-close-to-11-million-people/)
