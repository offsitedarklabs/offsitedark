---
title: "Japan Digital Agency: My Number Portal Application Systems Breached, About 300,000 People Affected"
slug: "japan-digital-agency-my-number-portal-breach-dec-2026"
date: 2026-12-28
type: news
category: news
tags: [japan, digital-agency, my-number, mynaportal, government, data-breach]
excerpt: "Japan's Digital Agency says attackers accessed the electronic application system and the company establishment one-stop service that run through the My Number Portal. About 300,000 people may be affected, including My Number IDs for about 9,000 and bank account numbers for about 11,000. Services have been down since 19 December. No CVE."
source: "Digital Agency of Japan"
sourceUrl: "https://www.digital.go.jp/press/20261225_01"
draft: false
---

## Summary

On **25 December 2026** Japan's **Digital Agency** disclosed unauthorized external access to the **electronic application system** and the **one-stop service for company establishment** that it runs through the **My Number Portal** (Mynaportal). It detected multiple errors on **19 December 2026**, found the intrusion, and stopped both services the same day. The notice was last updated on 28 December. Status: **Actively Exploited** (confirmed unauthorized access). No CVE has been published.

## What is confirmed and what is not

| Question | Status | Notes |
|-----|--------|-------|
| How many people? | Confirmed, may change | About 300,000 in total. The agency says the figures may change as the investigation continues. |
| What data? | Confirmed | Application data for local government e-applications and the company establishment service, including forms left unfinished. Names and addresses for about 300,000, My Number IDs for about 9,000, bank account numbers written on applications for about 11,000. Email addresses and phone numbers are still being counted. No account balances. |
| Which services are down? | Confirmed | The e-application service and the company establishment one-stop service. BleepingComputer reports this takes passport, pension, driver's license, corporate registration and tax applications offline. |
| Misuse of the data? | Not seen | The agency says it has found no secondary damage so far. |
| How did attackers get in? | Not stated | The notice does not name a flaw or an attacker. |
| When does service return? | Target only | As early as possible in January 2027. |

## Operator actions

1. If you run services in Japan that accept My Number or bank details by email or phone, expect phishing that impersonates the Digital Agency or ministries. The agency says it never asks for passwords or card details by email or phone.
2. Staff who used the portal's company establishment service should watch for direct notices from the Digital Agency, which says it will notify affected people one by one.
3. Plan for paper or in-person filing for affected procedures until the agency restores service.

## Sources

- [Digital Agency notice, 25 December 2026, updated 28 December (Japanese)](https://www.digital.go.jp/press/20261225_01)
- [Digital Agency FAQ for the incident (Japanese)](https://www.digital.go.jp/press/20261225_01/FAQ)
- [BleepingComputer: Japan suspends some online services after My Number Portal breach](https://www.bleepingcomputer.com/news/security/japan-suspends-some-online-services-after-my-number-portal-breach/)
