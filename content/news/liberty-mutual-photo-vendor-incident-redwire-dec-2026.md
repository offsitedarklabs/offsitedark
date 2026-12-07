---
title: "Liberty Mutual Investigates a Photo-Vendor Incident After Redwire Emails Customers, Claims Unconfirmed"
slug: "liberty-mutual-photo-vendor-incident-redwire-dec-2026"
date: 2026-12-06
type: news
category: news
tags: [liberty-mutual, insurance, breach, extortion, redwire, third-party, supply-chain]
excerpt: "Liberty Mutual confirms it is investigating an incident at a third-party vendor used for homeowner claim photos in its mobile app. A new extortion group, Redwire, emailed customers claiming 165,014 records and 257,063 home photos. Liberty Mutual has not confirmed the count or scope. No CVE. Not in CISA KEV."
source: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/liberty-mutual-investigates-data-breach-after-hackers-email-customers/"
draft: false
---

## Summary

Liberty Mutual told BleepingComputer on **6 December 2026** that it is **investigating a security incident at a third-party vendor** used to submit photos for homeowners claims in its mobile app. It says the issue is limited to customers who sent photos through that vendor in the app, that photos sent by text or email are not affected, and that its own systems had no operational impact. It **suspended the vendor's access** in the claims app.

The theft claims come from the attacker. **Redwire**, a new data extortion group, emailed Liberty Mutual customers on Friday 4 December, reported by BleepingComputer. The emails say insurance records (names, home addresses, property details and conditions, claim information) and home-scan photos were stolen and published. Redwire's leak listing claims **165,014 insurance project records and 257,063 photographs, about 47 GB**. Liberty Mutual has not confirmed the number of customers or the data taken, and has not named the vendor. No CVE, so CISA KEV does not apply.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Incident at a third-party vendor | Confirmed by Liberty Mutual | Photo submission for homeowners claims in the mobile app |
| Vendor access suspended | Confirmed by Liberty Mutual | In the mobile claims application |
| Operational impact on Liberty Mutual systems | None, per Liberty Mutual | Not independently verified |
| Data stolen | Claimed by Redwire | Records and home photos, reported by BleepingComputer, not confirmed by Liberty Mutual |
| Counts (165,014 records, 257,063 photos, 47 GB) | Redwire's leak-site listing | Unverified here |
| Customer emails | Seen by BleepingComputer | Sent on 4 December, no payment demand, links to Redwire's site |
| Vendor identity | Not disclosed | Liberty Mutual did not answer BleepingComputer |
| Link to other Redwire listings | Unclear | Redwire also lists healthcare organizations, and BleepingComputer says it is unclear whether a common provider is involved |

## Why it matters

Home-scan photos of interiors and roofs plus names, addresses and claim details are good material for targeted fraud and fake claim or contractor scams. The pattern is also familiar: the insurer's own systems were not the entry point, a vendor was. Redwire emailing victims directly puts pressure on the company through its customers, with no ransom demand in the email itself.

## Operator and user actions

1. Liberty Mutual customers who submitted homeowner claim photos in the app: treat unexpected emails, texts and calls about your claim or your home as hostile. Do not open Redwire's site or links in those emails. Contact Liberty Mutual through the number on your policy.
2. Watch for scams that quote your address or claim details, such as fake contractors or "claim adjustment" payment requests.
3. Security teams: inventory vendors that handle customer uploads, check what they can reach, and make sure you can cut a vendor off quickly, as Liberty Mutual says it did.
4. Treat Redwire's counts and data descriptions as claims until Liberty Mutual or a regulator confirms them. Principal Financial also confirmed an incident the same day, covered in a [separate Signal](/signals/principal-financial-group-security-incident-systems-offline-dec-2026); BleepingComputer reports no link between the two.

## Sources

- [BleepingComputer: Liberty Mutual investigates data breach after hackers email customers (6 December 2026)](https://www.bleepingcomputer.com/news/security/liberty-mutual-investigates-data-breach-after-hackers-email-customers/)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
