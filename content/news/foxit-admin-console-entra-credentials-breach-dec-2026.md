---
title: "Foxit Admin Console Breach Exposes Customer Microsoft Entra ID Credentials"
slug: "foxit-admin-console-entra-credentials-breach-dec-2026"
date: 2026-12-31
type: news
category: news
tags: [foxit, foxit-admin-console, microsoft-entra-id, breach, auth-bypass, credentials]
excerpt: "Foxit confirmed that attackers used a cross-tenant authorization flaw in Foxit Admin Console to access customer integration credentials. Foxit estimates that 4,500 to 5,000 organisations may have had identity provider credentials exposed and says the incident is not fully contained. Actively Exploited. Not in CISA KEV."
source: "Foxit"
sourceUrl: "https://www.foxit.com/support/security-advisories/"
draft: false
---

## Summary

Foxit Admin Console customers using Microsoft Entra ID directory synchronization should delete their Foxit client secrets now. Foxit published a security advisory on 31 December 2026 confirming that attackers exploited a cross-tenant authorization vulnerability and accessed certain customer integration settings and credentials. Foxit released an emergency hotfix, but it does not revoke existing credentials.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| How did attackers get in? | Confirmed by Foxit | A cross-tenant authorization vulnerability in Foxit Admin Console. Foxit gave no CVE ID |
| When did it start? | Reported by Foxit | Linked unauthorized activity dates to 24 November 2026. Foxit detected unusual activity on 29 December at 4:52 PM CST |
| Were stolen credentials used? | Confirmed | Foxit observed unauthorized sign-ins to Microsoft Entra ID applications. eSentire said it notified customers where it observed successful use of a secret |
| How many customers are affected? | Estimated by Foxit | As of 1 January 2027, Foxit estimates that 4,500 to 5,000 organisations may have had identity provider credentials exposed. See the 2 January 2027 count update below |
| Who carried out the attack? | Unknown | Foxit calls it a coordinated cyberattack and names no threat actor |

What an exposed client secret can access depends on the application's permissions. Foxit says it may allow access to directory information through Microsoft Graph. An Azure role, mail permissions or any write permission requires a priority investigation.

## Exploitation status

- **Status:** Actively Exploited. Foxit confirms unauthorized access and unauthorized Entra ID sign-ins.
- **Indicator:** Foxit lists attacker IP address `149.88.98[.]71` and tells customers to look for other unexpected activity too.
- **KEV:** no CVE was announced. Not in CISA KEV.
- **Confidence:** High. Foxit and eSentire both report misuse of customer credentials.

**Update, 2 January 2027:** Foxit's status page update of 1 January 2027, posted at 2:16 PM CST (20:16 UTC), expands the incident. Foxit confirmed unauthorized access to Foxit eSign accounts, document downloads and unauthorized use of certain eSign API credentials. It is still investigating whether additional API keys were exposed. Foxit also identified potential exposure of additional customer integration settings and credentials, including those for Microsoft, Google and Okta.

Foxit confirmed unauthorized access to certain Foxit Account user email addresses and sign-in tokens. It says resetting a password alone does not end existing sessions and that it is working to invalidate affected tokens. Foxit gave no count of affected customers or organisations. Source: [Foxit Status](https://status.foxit.com/).

**Update, 2 January 2027:** Foxit's advisory now gives counts, based on information available as of 1 January 2027. Sign-on configuration information for approximately 11,000 customer organisations may have been accessed. Within that group, Foxit estimates that 4,500 to 5,000 organisations may have had identity provider credentials exposed. At least 114 organisations have reported actual or attempted unauthorized use of credentials. Foxit also identified unauthorized access to 920 Foxit eSign accounts, approximately 889 of them trial accounts. It confirmed 52 unauthorized document downloads from internal Foxit test accounts and says none of those documents included customer information. Foxit says the incident has not yet been fully contained. Source: [Foxit security advisory](https://www.foxit.com/support/security-advisories/).

## Operator actions

1. In the Entra admin center, open App registrations, select the Foxit directory synchronization application and open Certificates & secrets. Delete its client secret and any replacement or older Foxit secrets. Do this even if you have not seen suspicious activity.
2. Do not create a new secret or resume synchronization until Foxit's advisory says it is safe. Deleting this secret does not disable SAML sign-in. Review SAML configuration with your identity provider administrator.
3. Export and preserve sign-in and audit logs before they expire.
4. In Sign-in logs > Service principal sign-ins, filter for the Foxit application. Check for the listed IP address and other unexpected sources.
5. Check the application's API permissions and Azure roles. Review Entra audit logs, Microsoft Graph activity logs and, where applicable, the Azure Activity Log for data access, new credentials or permission changes. eSentire notes that already issued tokens remain valid until they expire, in approximately one hour.
6. If you manage multiple customers, review every customer's integrations. For another exposed integration, revoke its credential in the connected service and pause the integration.

7. Foxit eSign API users: replace API credentials and access tokens. After updating integrations, confirm that the old credentials no longer work, as Foxit instructs.
8. Review Microsoft, Google and Okta integration logs for unexpected activity. Keep Microsoft directory synchronization paused until Foxit confirms it is safe to resume. Foxit says it will provide separate guidance for Google, Okta and other affected integrations.

Related: [Zapier Looker breach](/signals/zapier-looker-customer-credentials-breach-dec-2026) exposed credentials to connected services.

## Sources

- [Foxit security advisory, 31 December 2026](https://www.foxit.com/support/security-advisories/)
- [Foxit Status: Data Security Incident, update of 1 January 2027](https://status.foxit.com/)
- [eSentire: Foxit application secrets used to access Microsoft cloud environments](https://www.esentire.com/security-advisories/foxit-application-secrets-used-to-access-microsoft-cloud-environments)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
