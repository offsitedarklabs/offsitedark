---
title: "Principal Financial Group Confirms a Security Incident After Days Offline, Says No Customer Data Impact So Far"
slug: "principal-financial-group-security-incident-systems-offline-dec-2026"
date: 2026-12-04
type: news
category: news
tags: [principal-financial, insurance, finance, breach, incident, outage, us]
excerpt: "Principal Financial Group says it found suspicious activity late on 2 December 2026 and took all systems offline. Its website, portals, app and call centers were down for days. Principal first said it found no impact to customer data or accounts; on 11 December it said the investigation into what information was involved is still ongoing, and retirement account transactions are still not processing. Attack type and entry point not disclosed. No CVE. Not in CISA KEV."
source: "Principal Financial Group"
sourceUrl: "https://www.principal.com"
draft: false
---

## Summary

**Update, 11 December 2026:** Principal's [service update page](https://www.principal.com/service-update) (last updated 11 December) and a [letter from CEO Deanna Strable](https://www.principal.com/letter-from-our-ceo) add detail. Principal says it began containment within minutes of spotting the activity late on 2 December, taking certain back-end systems offline, and took customer-facing systems offline on 3 December. Its investigation "into the nature and scope of this incident, including what information was involved, remains ongoing," and it says it will contact individuals if personal information was affected. That is less definite than the earlier "no impact found so far" line. Retirement savings remain invested and core trading and asset management run, but retirement account transactions still cannot be processed. Automated electronic payments for pension and annuity have been restored and insurance claims are being paid, some with delays. The Record reports that payments by physical check are delayed and that customers filed a class action on 9 December. Principal still names no attack type or attacker and gives no restoration date.

Principal Financial Group, a US retirement, insurance and investment company, now says a **security incident** caused the outage that has kept its public systems down since the first week of December 2026. The company's homepage notice, read on **6 December 2026**, says it identified **suspicious activity late on 2 December**, took **all systems offline** as a protective measure, contained the activity and is monitoring.

Principal says its investigation **has not found any impact to customer data or customer accounts**. That describes the investigation today, not a final result. Principal has not said what kind of attack it was, how the attackers got in, or whether any data was taken. No group has claimed it in the sources checked. No CVE is named, so CISA KEV does not apply. Status: confirmed incident, scope unconfirmed.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Security incident | Confirmed by Principal | Homepage notice and statement to BleepingComputer, 6 December 2026 |
| Detection time | Stated by Principal | Late on 2 December 2026 |
| Response | Stated by Principal | All systems taken offline, activity "mitigated" and contained, monitoring continues |
| Customer impact | Outage confirmed | Website, online portals, mobile app and call centers, per BleepingComputer; a "system disruption" notice was reported by local TV station KCCI on 4 December without naming a cause |
| Customer data or accounts | Under investigation | Principal earlier said no impact found; on 11 December it said what information was involved is still being determined |
| Attack type and entry point | Not disclosed | No ransomware, malware or vulnerability named |
| Attribution or claim | None seen | No leak-site or group claim in the sources checked |
| Size of customer base | About 83 million customers worldwide | Figure as reported by BleepingComputer, not from Principal's notice |
| Recovery | In progress | Principal warns some customers may still see delays and has given no restoration date |

## Why it matters

Principal handles workplace retirement plans, so a multi-day total outage hits plan participants and employers who cannot reach balances or support. The company described the problem only as a disruption for about three days before it called it a security incident. For defenders the useful detail is the response: a full proactive shutdown stopped the activity, at the price of days of downtime. That is a decision to rehearse before you need it.

## Operator and user actions

1. Principal customers and plan participants: expect phishing and fake "account restored" or "verify your identity" messages that use the outage. Go to principal.com by typing the address, not through links in email or text.
2. Watch retirement and bank account activity for changes you did not make, and do not give out credentials or one-time codes to anyone who contacts you first.
3. Employers and plan sponsors who use Principal: ask your account contact for incident updates, and check what your contract says about notification.
4. Security teams: write down who can authorize a full shutdown, how customers are told it is a security event, and how long you can run without your portals.

## Sources

- [Principal Financial Group homepage notice (read 6 December 2026)](https://www.principal.com)
- [Principal: system disruption customer updates (last updated 11 December 2026)](https://www.principal.com/service-update)
- [Principal: letter from CEO Deanna Strable (11 December 2026)](https://www.principal.com/letter-from-our-ceo)
- [The Record: Cyberattack on Principal bars millions from accessing retirement accounts (11 December 2026)](https://therecord.media/principal-investments-cyberattack-disruption-for-customers)
- [BleepingComputer: Principal Financial Group hit by cyberattack, takes systems offline (6 December 2026)](https://www.bleepingcomputer.com/news/security/principal-financial-group-cyberattack-forces-systems-offline/)
- [KCCI: Principal Financial Group reports technology disruptions in Des Moines (4 December 2026)](https://www.kcci.com/article/principal-financial-group-reports-technology-disruptions-in-des-moines/74614940)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
