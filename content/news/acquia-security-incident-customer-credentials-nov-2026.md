---
title: "Acquia Security Incident: Customer Environment Configuration and Credentials May Have Been Copied"
slug: "acquia-security-incident-customer-credentials-nov-2026"
date: 2026-11-24
type: news
category: news
tags: [acquia, drupal, breach, credentials, supply-chain, saas]
excerpt: "Acquia detected unauthorized activity in its platform on 21 November 2026. It says configuration data in customer environments, including environment variables that may hold credentials, may have been copied. Every customer must delete and reissue stored credentials, SAML keys and older Cloud API tokens. No CVE. Not in CISA KEV."
source: "Acquia"
sourceUrl: "https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident"
draft: false
---

## Summary

If you host Drupal sites on **Acquia**, assume every secret in your Acquia environments is exposed and rotate it. Acquia says it **detected unauthorized third-party activity within its platforms and systems on 21 November 2026**. Its preliminary findings are that the activity **may have allowed unauthorized individuals to copy configuration data held in customer environments, including environment variables, which may include credentials**. The investigation is ongoing and Acquia says a root cause analysis will follow when it ends.

Acquia took Cloud API administration and other services offline to rotate credentials while customer sites kept serving traffic. Its customer actions page was first published on 24 November and was last updated on 3 December 2026.

No CVE is involved, so nothing applies to CISA KEV. Status: confirmed incident, scope still under investigation.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Unauthorized activity in Acquia systems | Confirmed by Acquia | Detected 21 November 2026 |
| Customer environment config copied | Possible, per Acquia's preliminary findings | Includes environment variables, which may hold credentials |
| Which customers were affected | Not known | Acquia says it will notify affected accounts with details and indicators where available |
| Attacker activity window | Partly stated | Acquia asks customers to review provider access logs from 19 November 2026 09:59 UTC and network logs from 16 November 2026 00:00 UTC |
| Attacker infrastructure | Published by Acquia | Malicious IPs and ranges listed on Acquia Status. Acquia blocks them and Tor for Platform CDN and Edge Managed Service customers |
| Attack method, attribution | Not disclosed | |
| Ongoing access | Acquia is in its recovery phase | It does not guarantee safety while the investigation continues |

## Why it matters

A hosting provider that holds your environment variables holds your database passwords, API keys for payment and email services, SSO keys and CI tokens. If those were copied, the risk moves to every service those secrets unlock, not just the Drupal site. That makes this a supply-chain problem for Acquia customers.

## Operator actions

Follow Acquia's customer actions page row by row. The core steps:

1. Delete and reissue every credential stored in Acquia environments and Pipelines: environment variables, Pipelines secrets, and secrets in files such as `secrets.settings.php` or the `nobackup` directory, in configuration and in the database. Delete old credentials, do not just disable them. If unsure, rotate it.
2. SAML SSO: generate a new private key and certificate (do not reuse the old key), register it, confirm sign-in, then delete the old key and certificate.
3. Replace Cloud API tokens created before 9 May 2025 and update scripts and CI/CD that use them.
4. Recreate log forwarding credentials. Delete Cloud IDEs and rotate every token used in them, including GitHub and GitLab tokens. Rotate Acquia DAM integration tokens as a precaution.
5. Block the IPs and ranges listed on Acquia Status at your CDN, WAF and third-party services. Block Tor if you use a CDN that Acquia does not manage.
6. Review each third-party provider's access logs from 19 November 2026 09:59 UTC for use of the old credentials, and network logs from 16 November 2026.
7. Recheck the customer actions page. Acquia adds steps as it learns more.

## Sources

- [Acquia: Customer and Partner actions, November 2026 security incident (updated 3 December 2026)](https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident)
- [Acquia Status: Incident Summary](https://status.acquia.com/incidents/y4by2386v6ht)
- [SecurityWeek: Acquia Data Breach Puts Customer Credentials at Risk (4 December 2026)](https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/)
