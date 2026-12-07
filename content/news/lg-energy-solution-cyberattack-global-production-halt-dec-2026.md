---
title: "LG Energy Solution Halts Production at Every Plant Worldwide After a Cyberattack"
slug: "lg-energy-solution-cyberattack-global-production-halt-dec-2026"
date: 2026-12-07
type: news
category: news
tags: [lg-energy-solution, lg-cns, manufacturing, ransomware, incident, south-korea]
excerpt: "LG Energy Solution told Korea's DART regulator it confirmed an external cyberattack early on 6 December 2026, shut down its network and stopped production at all domestic and overseas plants. No restart date. Yonhap reports the company suspects ransomware. LG CNS separately found intrusion signs in affiliate cloud PCs. No CVE. Not in CISA KEV."
source: "LG Energy Solution (DART filing)"
sourceUrl: "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261207800244"
draft: false
---

## Summary

LG Energy Solution, the South Korean battery maker that supplies major carmakers, filed a production-suspension notice with Korea's DART disclosure system on **7 December 2026** (receipt `20261207800244`, title "생산중단", production suspension). Per the filing text as quoted by Yonhap and Financial News, the company confirmed an **external cyberattack early on 6 December**, shut down its network systems to stop the spread, and stopped production at **all domestic and overseas plants**, including Ochang 1 and 2. The restart date is not set.

Yonhap reports that the company suspects **ransomware** and reported the attack to the Korea Internet & Security Agency (KISA). The company has not confirmed encryption, a ransom demand or data theft. No group has claimed it in the sources checked. No CVE is named, so CISA KEV does not apply. Status: confirmed incident, cause and scope unconfirmed.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Cyberattack | Confirmed by LG Energy Solution | DART filing, 7 December 2026 |
| Detection | Early on 6 December 2026 (KST) | Per the filing |
| Response | Proactive network shutdown | Domestic and overseas systems, per the filing and company statements |
| Production | Stopped at all plants worldwide | Restart undetermined. Company says it will restart entity by entity after security and safety checks |
| Ransomware | Suspected, not confirmed | Reported by Yonhap and MoneyToday |
| Reported to authorities | KISA and others | Reported by Yonhap and MoneyToday |
| Data theft | Not disclosed | No statement either way on LG Energy Solution data |
| LG CNS cloud PC intrusion | Confirmed by LG CNS | Intrusion signs found on 6 December in VDI it runs for some LG affiliates. Access suspended, KISA notified, no personal or customer data leak confirmed so far, some systems restored |
| Link between the two | Not confirmed | Neither company has said the VDI incident is how the attack spread |
| Link to the 27 November VARS leak | Under review | Employee email addresses leaked from a vendor account system in late November. The company is checking for a connection, per MoneyToday |
| Attribution or claim | None seen | |

## Why it matters

Shutting down every plant at once is a deliberate trade: days of lost output against ransomware spreading from office IT into factory systems. It is also a supply-chain event for battery customers. The LG CNS detail is the one to watch. A managed cloud PC platform shared across affiliates is a single control plane for many companies, and if it turns out to be the path in, every group that runs shared VDI for subsidiaries has the same exposure.

## Operator actions

1. LG Energy Solution suppliers and customers: expect delays and confirm any payment, bank-detail or delivery change by phone through a known contact. Attackers use outages for invoice fraud.
2. Anyone who runs shared VDI or managed desktops for several business units: check that one tenant's compromise cannot reach another's servers, that admin accounts for the VDI platform use phishing-resistant MFA, and that you can cut access per tenant.
3. Manufacturing security teams: confirm that office IT and plant networks are separated, that backups are offline, and that someone has written authority to stop production lines before an attacker forces the decision.

## Sources

- [DART filing listing: LG에너지솔루션 생산중단, receipt 20261207800244 (7 December 2026)](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261207800244)
- [Yonhap: LG Energy Solution halts global production after suspected ransomware attack (7 December 2026, Korean)](https://www.yna.co.kr/view/AKR20261207056351003)
- [Financial News: LG Energy Solution stops production at all sites (7 December 2026, Korean)](https://www.fnnews.com/news/202612071016202206)
- [Yonhap: LG CNS emergency response, affiliate cloud PC access blocked (7 December 2026, Korean)](https://www.yna.co.kr/view/AKR20261207084100017)
- [Chosunbiz: LG CNS activates emergency response over suspected cloud PC breach (7 December 2026)](https://biz.chosun.com/en/en-it/2026/12/07/UZICZPAFXJAARCQIO2WBV7BQCY/)
- [MoneyToday: LG Energy Solution global shutdown due to cyberattack (7 December 2026)](https://www.mt.co.kr/en/industry/2026/12/07/2026120710123680631)
- [AP: LG Energy Solution shuts down global production following a cyberattack](https://apnews.com/article/korea-lg-battery-cyberattack-hack-ec86433b2652a0286e93b670fc0fda2b)
