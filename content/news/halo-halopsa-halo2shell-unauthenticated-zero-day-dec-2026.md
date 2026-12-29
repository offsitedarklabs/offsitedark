---
title: "HaloPSA Halo2Shell Zero-Day Exploited on Unpatched Self-Hosted Servers"
slug: "halo-halopsa-halo2shell-unauthenticated-zero-day-dec-2026"
date: 2026-12-27
type: news
category: news
tags: [halo, halopsa, halo2shell, zero-day, rce, auth-bypass]
excerpt: "Halo2Shell, a public unauthenticated exploit chain for self-hosted HaloPSA, is being used: Huntress saw exploitation from 08:47 UTC on 28 December 2026 and Halo confirms attacks on unpatched servers. Fixed in 2.250.115 (stable) and 2.264.9 (beta). Halo published IOC checks. No CVE. Not in CISA KEV."
source: "Halo"
sourceUrl: "https://status.haloservicesolutions.com/pages/incident/63ef45da7ee94905308a1a4a/6b318584f2a4d403d2308306"
draft: false
---

## Summary

Halo opened a security incident on 27 December 2026 after a researcher disclosed a zero-day in HaloPSA, known as Halo2Shell. The first issue Halo reported affected ticket creation through the API at `/api/tickets`, and Halo later found a second endpoint with the same vulnerability. Halo also confirmed some additional vulnerabilities published by the researcher.

At 09:58 CST (15:58 UTC) on 28 December 2026, Halo reported exploitation on some unpatched self-hosted instances. Status: **Actively Exploited**. Halo's incident page does not give a CVE ID, a CVSS score or the fixed version number.

**Update, 29 December 2026:** Halo published fixed versions and an IOC guide. Fixed builds are **2.250.115** (stable) and **2.264.9** (beta); every earlier stable or beta build is affected. Per Halo's guide, the exploit posts tickets to the API without a login to mint an administrator API key, then writes files through the stored email feature and runs them through the email template preview. Huntress reports that its SOC saw exploitation from 08:47 UTC on 28 December against one organization: 223 exploit requests from three IP addresses (`103.77.192[.]145`, `69.8.133[.]250`, `213.218.161[.]200`), contained before it escalated. Huntress identified about 56 likely HaloPSA servers running its agent. In its 18:50 UTC update, Halo said to keep any instance that was unpatched or reachable after 08:00 UTC on 28 December offline until patched and checked, to run the checks even on patched servers, and to make sure Halo's SQL Server login is not sysadmin and `xp_cmdshell` is disabled. Sources: [Halo: Checking for a Halo2Shell exploit](https://www.usehalo.com/checking-for-a-halo2shell-exploit), [Huntress](https://www.huntress.com/blog/halo2shell-halopsa).

## Vulnerability details

| Item | Details |
|------|---------|
| Product | HaloPSA |
| Endpoints named by Halo | `POST /api/tickets`, `POST /api/kbarticle/vote` |
| Hosted instances | All patched and back online, including trials and non-production |
| Self-hosted instances | Patched release available through Halo's standard channels |
| Fixed version | 2.250.115 (stable) and 2.264.9 (beta), per Halo's IOC guide |

Halo took its hosted instances offline as a precaution and restored them after patching. It disabled anonymous access and unauthenticated functions when bringing them back.

## Exploitation status

- **In the wild:** Halo observed exploitation in some unpatched self-hosted instances. Halo says hosted instances show no evidence of compromise.
- **Additional vulnerabilities:** At 09:41 CST on 28 December, Halo said it was not aware of any additional vulnerabilities affecting anonymous and unauthenticated endpoints, but still recommends keeping unauthenticated functionality disabled.
- **Public exploit:** The Hacker News reported that researcher Sean Bales published the exploit chain on 27 December 2026. The code was not opened or validated here.
- **KEV:** No CVE is listed for this issue, and no HaloPSA entry was found in CISA KEV catalog `2026.12.23` on 28 December 2026.
- **Confidence:** High for the vendor's statements on exploitation and patching. The public exploit report comes from The Hacker News.

## Operator actions

0. Before upgrading, copy the IIS logs and any `SentItems` folders and back up the database. Upgrade to 2.250.115 or 2.264.9, then run Halo's checks. Patching does not remove an API key, password change or Windows account an attacker already left behind.
1. If you run self-hosted HaloPSA and have not patched, take the instance offline and apply the patch Halo published through its standard channels.
2. Check unpatched self-hosted servers for signs of compromise. Halo has not published indicators on the incident page.
3. Keep anonymous and unauthenticated functionality disabled. Halo expects to say within 48 hours of its 28 December update when those functions can be re-enabled.
4. Halo's earlier temporary WAF mitigation was to block `POST` requests to `/api/tickets` and `/api/kbarticle/vote`. Its current advice for self-hosted customers is to go offline and patch.
5. Watch Halo's incident page for the root cause analysis, which Halo expects within seven days of 28 December 2026.

## Sources

- [Halo: Checking for a Halo2Shell exploit](https://www.usehalo.com/checking-for-a-halo2shell-exploit)
- [Huntress: Public Halo2Shell exploit gives unauthenticated attackers SYSTEM access](https://www.huntress.com/blog/halo2shell-halopsa)
- [Halo status page](https://status.haloservicesolutions.com/pages/63ef45da7ee94905308a1a4a)
- [Halo status: Zero day vulnerability found in the /api/tickets endpoint](https://status.haloservicesolutions.com/pages/incident/63ef45da7ee94905308a1a4a/6b318584f2a4d403d2308306)
- [The Hacker News: weekly security recap, 28 December 2026](https://thehackernews.com/2026/12/recap-iphone-0-day-halo2shell.html)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
