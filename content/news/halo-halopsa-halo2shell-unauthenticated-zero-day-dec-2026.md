---
title: "HaloPSA Halo2Shell Zero-Day Exploited on Unpatched Self-Hosted Servers"
slug: "halo-halopsa-halo2shell-unauthenticated-zero-day-dec-2026"
date: 2026-12-27
type: news
category: news
tags: [halo, halopsa, halo2shell, zero-day, rce, auth-bypass]
excerpt: "Halo says attackers are exploiting a zero-day vulnerability on some unpatched self-hosted HaloPSA instances. All hosted instances are patched. Halo tells self-hosted customers to take their instances offline and apply the patch. Not in CISA KEV."
source: "Halo"
sourceUrl: "https://status.haloservicesolutions.com/pages/incident/63ef45da7ee94905308a1a4a/6b318584f2a4d403d2308306"
draft: false
---

## Summary

Halo opened a security incident on 27 December 2026 after a researcher disclosed a zero-day in HaloPSA, known as Halo2Shell. The first issue Halo reported affected ticket creation through the API at `/api/tickets`, and Halo later found a second endpoint with the same vulnerability. Halo also confirmed some additional vulnerabilities published by the researcher.

At 09:58 CST (15:58 UTC) on 28 December 2026, Halo reported exploitation on some unpatched self-hosted instances. Status: **Actively Exploited**. Halo's incident page does not give a CVE ID, a CVSS score or the fixed version number.

## Vulnerability details

| Item | Details |
|------|---------|
| Product | HaloPSA |
| Endpoints named by Halo | `POST /api/tickets`, `POST /api/kbarticle/vote` |
| Hosted instances | All patched and back online, including trials and non-production |
| Self-hosted instances | Patched release available through Halo's standard channels |
| Fixed version | Not stated on Halo's incident page |

Halo took its hosted instances offline as a precaution and restored them after patching. It disabled anonymous access and unauthenticated functions when bringing them back.

## Exploitation status

- **In the wild:** Halo observed exploitation in some unpatched self-hosted instances. Halo says hosted instances show no evidence of compromise.
- **Additional vulnerabilities:** At 09:41 CST on 28 December, Halo said it was not aware of any additional vulnerabilities affecting anonymous and unauthenticated endpoints, but still recommends keeping unauthenticated functionality disabled.
- **Public exploit:** The Hacker News reported that researcher Sean Bales published the exploit chain on 27 December 2026. The code was not opened or validated here.
- **KEV:** No CVE is listed for this issue, and no HaloPSA entry was found in CISA KEV catalog `2026.12.23` on 28 December 2026.
- **Confidence:** High for the vendor's statements on exploitation and patching. The public exploit report comes from The Hacker News.

## Operator actions

1. If you run self-hosted HaloPSA and have not patched, take the instance offline and apply the patch Halo published through its standard channels.
2. Check unpatched self-hosted servers for signs of compromise. Halo has not published indicators on the incident page.
3. Keep anonymous and unauthenticated functionality disabled. Halo expects to say within 48 hours of its 28 December update when those functions can be re-enabled.
4. Halo's earlier temporary WAF mitigation was to block `POST` requests to `/api/tickets` and `/api/kbarticle/vote`. Its current advice for self-hosted customers is to go offline and patch.
5. Watch Halo's incident page for the root cause analysis, which Halo expects within seven days of 28 December 2026.

## Sources

- [Halo status: Zero day vulnerability found in the /api/tickets endpoint](https://status.haloservicesolutions.com/pages/incident/63ef45da7ee94905308a1a4a/6b318584f2a4d403d2308306)
- [The Hacker News: weekly security recap, 28 December 2026](https://thehackernews.com/2026/12/recap-iphone-0-day-halo2shell.html)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
