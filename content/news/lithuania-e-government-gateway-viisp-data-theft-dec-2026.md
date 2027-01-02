---
title: "Lithuania's E-Government Gateway Breached on New Year's Eve, Data on 2.9 Million Users Taken"
slug: "lithuania-e-government-gateway-viisp-data-theft-dec-2026"
date: 2026-12-31
type: news
category: news
tags: [lithuania, vssa, viisp, e-government, breach, government]
excerpt: "Lithuania's State Digital Solutions Agency says attackers reached the E-Government Gateway (VIISP) through the Lithuanian Geological Survey's network on 31 December 2026 and took names, birth dates and personal codes of 2.9 million users. No CVE. Not in CISA KEV."
source: "VSSA"
sourceUrl: "https://vssa.lrv.lt/lt/naujienos/"
draft: false
---

## Summary

Lithuania's State Digital Solutions Agency (VSSA) detected unauthorized access to the State Information Resources Interoperability Platform (VIISP), known as the E-Government Gateway, on 31 December 2026. On 1 January 2027, VSSA said it and the National Cyber Security Center (NKSC) found that data on **2.9 million** platform users, both people and legal entities, had been taken. Lithuanians use the gateway to log in to most public e-services. Status: confirmed breach (**Actively Exploited**), confidence High for the facts VSSA stated.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| How did the attackers get in? | Stated by VSSA | They broke into the Lithuanian Geological Survey's network and connected to VIISP through the channels the Survey normally uses under its data-exchange agreement |
| What was taken? | Stated by VSSA | Names and surnames, dates of birth, personal codes, and names and codes of legal entities |
| What else was reachable? | Stated by VSSA | Bank account numbers, phone numbers and email addresses, where users had added them to their accounts |
| How long did it last? | Preliminary, VSSA | Up to 30 minutes, with commands generated and run at very high speed. Specialists suspect heavy use of automated AI tools |
| Who did it? | Not known | VSSA says the attackers used virtual servers and anonymizing servers abroad. The country, identity and location are not established |
| Which weakness was used at the Survey? | Not disclosed | VSSA has not named it |
| How many people, as opposed to companies? | Not stated | 2.9 million is user accounts, individuals and legal entities combined |
| Government response | Reported | Cybernews reports Prime Minister Mindaugas Sinkevičius convened the National Security Commission |
| Is there a CVE? | No | Not in CISA KEV catalog `2026.12.31` |

VSSA says it blocked the access when it detected it and is updating software and hardening the platform with its contractors. It says this data alone is not enough to log in to someone's account, but fraudsters can use it.

## Operator actions

1. If you run services for Lithuanian customers or staff, expect phishing, calls and SMS that quote real personal codes and birth dates. Do not treat knowledge of a personal code as proof of identity.
2. Tighten call center and help desk identity checks that rely on name, birth date or personal code.
3. Warn finance teams about payment-change requests that cite real company registration codes.
4. If you operate a national or shared identity hub, review which partner systems hold standing data-exchange access, what they can query in bulk, and whether bulk reads raise an alert.
5. Watch VSSA and NKSC for updates as the investigation continues.

## Sources

- [VSSA news: statements of 31 December 2026 and 1 January 2027](https://vssa.lrv.lt/lt/naujienos/)
- [LRT: VSSA statement on the 2.9 million users (Lithuanian)](https://www.lrt.lt/naujienos/mokslas-ir-it/11/3162109/per-30-min-ataka-pavoge-2-9-mln-naudotoju-duomenu-paaiskino-ko-nedaryti-gyventojams)
- [Cybernews: Prime Minister convenes the National Security Commission](https://cybernews.com/security/lithuania-e-government-hack-security-meeting/)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
