---
title: "Blackboard Takes LMS Offline Across SaaS Regions over Security Incident"
slug: "blackboard-lms-security-incident-dec-2026"
date: 2026-12-26
type: news
category: news
tags: [blackboard, anthology, lms, education, outage, security-incident]
excerpt: "Blackboard took its LMS offline on 26 December 2026 over a security incident. On 27 December it said attackers reached a limited number of customer LMS environments through a single sign-on configuration issue, that some of those institutions' data may have been affected, and that it rotated exposed credentials. Restoration began 27 December. No CVE."
source: "Blackboard"
sourceUrl: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
draft: false
---

## Summary

**Update, 28 December 2026 (service restoration):** At 07:35 CST, Blackboard said on its [status page](https://status.blackboard.com/incidents/c35ypdd8l8zq) that all Blackboard LMS instances had been restored except for the small number of customers affected by and notified about the security incident. Institutions still having SSO problems should follow Blackboard's instructions for updating SAML and contact support. Blackboard requires the identity provider to sign both the SAML response and the SAML assertion.

**Update, 28 December 2026:** In a letter on its [outage updates page](https://www.blackboard.com/outage-updates) (last updated 27 December, 17:30 CST), Blackboard said it found unauthorized access to a limited number of customer LMS environments through a configuration issue in single sign-on (SSO). It has contacted the institutions it believes were directly impacted, says data of a limited number of institutions may have been affected, and says no unauthorized data access happened outside them. It rotated credentials it identified as potentially exposed, changed its sign-in process and hired a forensics firm. Restoration began for most customers, with service expected back over 24 to 36 hours; some customers must change their configuration before access returns. Blackboard has not named an attacker or said what data was involved. Status: **Actively Exploited** (confirmed unauthorized access).

**Blackboard** took its learning management system offline as a precaution on **26 December 2026 at 03:47 CST** (09:47 UTC) while it investigates a security incident. The incident is still marked as under investigation. Status: **Disclosed**. No CVE has been associated with the incident.

## What is confirmed and what is not

| Question | Status | Notes |
|-----|--------|-------|
| Is the LMS offline? | Confirmed | Blackboard says it took the LMS offline as a precaution while investigating and restoring service. |
| Which services are affected? | Confirmed | The status page lists Blackboard SaaS in Africa, the US, Saudi Arabia, Asia Pacific and Europe, plus US Gov Cloud, Global, and mobile services in the Americas, Asia Pacific and Europe. |
| How many customers are impacted? | Under investigation | At 15:24 CST Blackboard said it believes an isolated subset of LMS customers is impacted. It did not give a number. |
| Was customer data accessed? | Not stated | Blackboard says it will contact customers directly if it determines their information was affected. |
| What caused the incident? | Not stated | Blackboard has not described the security issue or named an attacker. |
| When will service return? | Estimate only | At 15:24 CST on 26 December, Blackboard said restoration would take a minimum of an additional 24 hours. |

At 15:48 CST, Blackboard added the regional components to its status page. It said those regions had been affected since the start and that the change corrected the status page rather than reflecting a new or expanded outage.

## Operator actions

1. Follow the [Blackboard status page](https://status.blackboard.com/incidents/c35ypdd8l8zq) for restoration updates.
2. Tell students and staff which alternate channels to use for course materials, assignments and exams.
3. Watch for direct notices from Blackboard about affected customer information, and complete any SSO configuration change Blackboard asks for before access is restored.
4. Preserve your institution's identity provider logs for Blackboard sign-ins in case Blackboard later provides indicators to check.

## Sources

- [Blackboard status: Blackboard LMS Service Interruption - Global](https://status.blackboard.com/incidents/c35ypdd8l8zq)
- [Blackboard LMS outage updates and CEO letter](https://www.blackboard.com/outage-updates)
- [SecurityWeek: Blackboard breach triggers global learning platform outage](https://www.securityweek.com/blackboard-breach-triggers-global-learning-platform-outage/)
- [Blackboard status API: incident record](https://status.blackboard.com/api/v2/incidents/c35ypdd8l8zq.json)
- [The Next Web: Blackboard goes offline worldwide over a security incident](https://thenextweb.com/news/blackboard-outage-security-incident-universities-exams)
