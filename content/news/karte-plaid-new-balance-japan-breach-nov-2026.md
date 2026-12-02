---
title: "PLAID KARTE Intrusion Hits New Balance Japan Customer Data"
slug: "karte-plaid-new-balance-japan-breach-nov-2026"
date: 2026-11-13
type: news
category: news
tags: [karte, plaid, new-balance, data-breach, japan, supply-chain]
excerpt: "PLAID reports unauthorized access to KARTE beginning 13 November 2026; New Balance Japan says up to about 3.74 million official online-store customer records linked via KARTE were affected. Names, phones, card data, and passwords were not included in NB’s disclosed set; not in CISA KEV."
source: "PLAID / New Balance Japan"
sourceUrl: "https://plaid.co.jp/news/20261120/"
draft: false
---

## Summary

**株式会社プレイド (PLAID)** disclosed unauthorized access to its **KARTE** CX platform beginning in the early hours of **13 November 2026**. PLAID’s **20 November** investigation update describes abuse of a vulnerability on a public data-acquisition path, theft of credentials, and admin-console access, followed by a full KARTE service shutdown. **New Balance Japan** stated on **26 November 2026** that customer data it had linked into KARTE for the official online store was affected—**up to about 3.74 million** records for some fields.

## What happened (vendor attributions)

- **PLAID (13–20 Nov):** Third parties probed multiple paths; a vulnerability in internal processing on a public data path was abused; obtained credentials were used to access the KARTE admin UI. PLAID invalidated stolen credentials, blocked attacker traffic, and stopped all KARTE services the same day.
- **PLAID impact categories (20 Nov investigation):** Among customer-entrusted data, PLAID reports affected or potentially affected sets including linked customer data (**570** companies), end-user analytics data (**487**), end-user cache data (**409** estimated maximum), and external-integration credentials (**754** companies). Some formerly contracted (not currently contracted) tenants’ retained data was also in scope; PLAID corrected earlier “current customer only” wording.
- **New Balance Japan (26 Nov):** After PLAID’s notice, NB Japan found impact to official online-store member data linked into KARTE:
  - Customer number, gender, date of birth, last purchased product name — **max ~3.74 million**
  - Email addresses — **~120,000** (NB says hashed/irreversibly transformed)
  - **Not included (per NB):** name, phone number, credit-card data, login passwords

## Impact and status

This is a vendor-platform compromise with downstream retail customer exposure. PLAID’s FAQ states the Personal Information Protection Commission was being notified and police consulted; KARTE remained stopped pending remediation/restart planning as of the cited notices. No CVE identifier is assigned in the PLAID/NB materials reviewed for this Signal.

## Mitigation / operator notes

1. KARTE customers should follow PLAID’s tenant notices, rotate any external integration secrets KARTE held, and treat linked customer tables as potentially disclosed.
2. End users of New Balance Japan’s official store should watch for phishing; NB states it will not ask for account/card secrets by phone/email/SMS about this incident.
3. Review which first-party customer fields are mirrored into CX SaaS “join tables”; minimize and tokenize where possible.

## Sources

- [PLAID — 20 Nov 2026 investigation / restart outlook](https://plaid.co.jp/news/20261120/)
- [PLAID — 13 Nov 2026 initial unauthorized-access report](https://plaid.co.jp/news/20261113/)
- [PLAID — end-user FAQ](https://plaid.co.jp/notice/202611-faq/)
- [New Balance Japan — personal-info leak apology/notice (26 Nov 2026)](https://company.newbalance.jp/press/2026/p-74134)
