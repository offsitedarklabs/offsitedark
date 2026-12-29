---
title: "Citrix Endpoint Management Cloud Breach: Attacker Used an Apache Axis 1.4 Flaw to Copy Customer Data and Secrets"
slug: "citrix-endpoint-management-cloud-breach-dec-2026"
date: 2026-12-28
type: news
category: news
tags: [citrix, citrix-endpoint-management, breach, credentials, apache-axis, cve-2026-90436, kev]
excerpt: "Citrix says an attacker took over a Citrix Endpoint Management (CEM) cloud server on 24 December 2026 through CVE-2026-90436 in Apache Axis 1.4 (CVSS 3.1 9.8) and copied customer data, credentials, tokens, certificates and keys. The entry bug was added to CISA KEV on 18 November 2026. Customers must rotate their own secrets."
source: "Citrix"
sourceUrl: "https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/"
draft: false
---

## Summary

Citrix published a notice on 28 December 2026: on 24 December an attacker got into the production environment of the Citrix Endpoint Management (CEM) cloud service and copied customer data. The way in was **CVE-2026-90436**, a known flaw in Apache Axis 1.4, an end-of-life component the hosted service still ran. From the first server the attacker reached service credentials, customer databases and backup data.

Citrix treats every credential and key stored in the service for an affected customer as exposed, including values that were encrypted. Citrix rotated the secrets it manages. The secrets you configured in CEM are yours to rotate.

Status: **Actively Exploited**. CVE-2026-90436 has been in CISA KEV since 18 November 2026.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Was CEM cloud breached? | Confirmed | Citrix notice, 28 December 2026 |
| Entry point | Confirmed by Citrix | CVE-2026-90436, Apache Axis 1.4, on one CEM cloud server |
| Data copied | Confirmed by Citrix, varies per customer | User names, email addresses, mobile numbers; device details including location history; directory and gateway settings; credentials, tokens, certificates and keys configured in the service |
| Other Citrix products | No evidence, per Citrix | Citrix says it has no evidence any other Citrix or Cloud Software Group product was accessed |
| On-prem XenMobile Server | Not part of the data incident | Citrix still says to install the patch in bulletin CTX697472 |
| Attribution | Not attributed | Citrix has not named a threat actor |
| Number of affected customers | Not stated | Citrix says it notified affected customers directly |

## The entry bug

CVE-2026-90436 is an Apache Axis 1.x issue (unsupported when assigned): an inbound SOAP fault with an `exceptionName` element makes Axis load and instantiate a class named by the attacker, without authentication. The Apache CVE record lists Axis up to 1.4 as affected. NVD shows CVSS 3.1 9.8. CISA added it to KEV on 18 November 2026 with a due date of 21 November 2026, so the bug was a known, listed risk five weeks before this breach.

Confidence: **High**. Citrix's own notice, the Apache CVE record and the CISA KEV feed agree.

## Operator actions

If you use CEM cloud, Citrix recommends these steps whether or not it contacted you:

1. Rotate the API keys and access tokens configured in CEM, including Apple VPP and DEP tokens.
2. Renew or replace certificates tied to your CEM instance, such as the APNs certificate. Renew APNs with the same organization name and Apple ID, or devices have to re-enroll.
3. Reset the Active Directory and Microsoft Entra ID credentials provisioned to or through CEM, including the LDAP bind service account password in the CEM LDAP settings.
4. Change passwords set in device policies, such as Wi-Fi and VPN passwords.
5. Review devices enrolled and accounts provisioned through CEM for activity since 24 December 2026.
6. Warn users about phishing that uses their name, email address or mobile number.
7. Check whether the data you keep in CEM triggers your own breach notification duties.

If you run XenMobile Server on your own hardware, install the patch from CTX697472. Anywhere else you still run Axis 1.x, find it now: the KEV due date passed on 21 November.

## Sources

- [Citrix: Notice of Security Incident, Citrix Endpoint Management Cloud Service](https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/)
- [CVE-2026-90436 record (Apache)](https://cveawg.mitre.org/api/cve/CVE-2026-90436)
- [NVD: CVE-2026-90436](https://nvd.nist.gov/vuln/detail/CVE-2026-90436)
- [Citrix: CTX697472, impact of CVE-2026-90436 on XenMobile Server](https://support.citrix.com/support-home/kbsearch/article?articleNumber=CTX697472)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [CISA KEV index on offsitedark](/signals/cisa-kev-late-2026-cluster)
