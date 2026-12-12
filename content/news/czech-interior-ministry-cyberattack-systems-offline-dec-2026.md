---
title: "Czech Interior Ministry Shuts Down Its Systems After a Cyberattack, ID and Passport Services Halted"
slug: "czech-interior-ministry-cyberattack-systems-offline-dec-2026"
date: 2026-12-10
type: news
category: news
tags: [czech-republic, government, incident, outage, eu]
excerpt: "The Czech Ministry of the Interior detected a cyberattack on 10 December 2026 and took its information systems offline. Citizen Portal, PVS and eDoklady went dark, and ID card, passport, driving licence and population register services stopped on 11 December. The minister says data was probably not stolen. Attack type and attacker not disclosed. No CVE. Not in CISA KEV."
source: "Digital and Information Agency (DIA)"
sourceUrl: "https://www.dia.gov.cz/cs/aktuality/docasna-nedostupnost-czechpoint-portalu-obcana-pvs-a-edokladu"
draft: false
---

## Summary

The Czech **Ministry of the Interior** detected a cyberattack on the evening of **10 December 2026** and shut down the information systems it runs as a precaution. The ministry posted on X shortly before 18:00 local time that "extraordinary security measures" required disconnecting its systems. Its own websites, and the police and fire service websites, went offline with it.

The ministry statement, republished by the Digital and Information Agency (DIA) on 11 December, says the shutdown covers mainly the **administrative registry systems**. Because of that, on Friday **11 December** offices could not handle population register tasks, **ID cards**, **travel documents** or **driving licences**. DIA says the **Citizen Portal**, the **Public Administration Portal (PVS)** and the **eDoklady** digital ID app are down because the ministry services under them are unavailable. A crisis team chaired by the minister is coordinating recovery.

Interior Minister Lubomír Metnar called the attack very serious and forceful and said data was probably not stolen, per ČTK as carried by Deník N. Forensic work is ongoing. No CVE, malware family or attacker has been named, so CISA KEV does not apply. Status: confirmed incident, cause and scope unconfirmed.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Cyberattack on the Interior Ministry | Confirmed by the ministry | X post on 10 December, statement republished by DIA on 11 December |
| Systems taken offline | Confirmed | Preventive shutdown, mainly the administrative registry systems |
| Services halted on 11 December | Confirmed by the ministry | Population register, ID cards, travel documents, driving licences |
| Citizen Portal, PVS, eDoklady | Down, per DIA | Caused by unavailable ministry services underneath them |
| Police and fire service websites | Down | Reported by ČTK; police said core operations were not affected |
| Data theft | Probably none, per the minister | Forensic analysis ongoing, not independently verified |
| Basic government registries | Not directly targeted, per Deputy Interior Minister Lukáš Klučka (BleepingComputer) | Deník N / ČTK report the basic registries are running again |
| Attack type and attacker | Not disclosed | Officials mention an unusually high volume of operations (BleepingComputer) |
| National cyber authority | Assisting | NÚKIB confirmed it is aware and supporting the ministry (ČTK) |
| Earlier incident | Related context | Citizen Portal and PVS were taken offline after an attack attempt on 29 November 2026 |

## Why it matters

This is a full network shutdown at the ministry that issues identity documents, not one broken portal. The decision cut off every agenda built on those systems for at least a working day, and the eDoklady app shows that digital ID inherits the outage of whatever backend it sits on. It is also the second hit on Czech e-government services in under two weeks. Metnar compared it to recent incidents in Brussels, Poland and Greece; no link between them has been shown.

## Operator and user actions

1. Czech residents: expect delays for ID cards, passports and driving licences. Treat any email, SMS or call that asks you to "re-verify" your eDoklady or Citizen Portal account as phishing. Go to the portal by typing its address.
2. Organisations that depend on Czech registry lookups or eDoklady verification: switch to manual identity checks for now and log what you skipped so you can re-check it later.
3. Public sector teams: test the shutdown decision path. Who can pull the whole network, how fast, and which citizen services stop when you do.

## Sources

- [DIA: Temporary unavailability of Citizen Portal, PVS and eDoklady, with the Interior Ministry statement (11 December 2026)](https://www.dia.gov.cz/cs/aktuality/docasna-nedostupnost-czechpoint-portalu-obcana-pvs-a-edokladu)
- [Deník N / ČTK: Metnar says the shutdown is preventive, data probably not leaked (11 December 2026)](https://denikn.cz/minuta/2286678/)
- [CNN Prima NEWS / ČTK: Interior Ministry under hacker attack, police and fire websites down (10 December 2026)](https://cnn.iprima.cz/ministerstvo-vnitra-celi-utoku-hackeru-nedostupne-jsou-i-weby-policie-a-hasicu-529534)
- [BleepingComputer: Czech government shuts down IT systems to contain cyberattack (11 December 2026)](https://www.bleepingcomputer.com/news/security/czech-government-shuts-down-it-systems-to-contain-cyberattack/)
