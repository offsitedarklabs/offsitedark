---
title: "Zapier Looker Breach Exposes Customer Records and Credentials in Zap Steps"
slug: "zapier-looker-customer-credentials-breach-dec-2026"
date: 2026-12-31
type: news
category: news
tags: [zapier, looker, breach, credentials, info-disclosure]
excerpt: "Zapier disclosed that an intruder used an employee account to query customer records and Zap configurations through Looker from 30 March to 27 July 2026. Credentials typed directly into Zap steps should be rotated. Actively Exploited. Not in CISA KEV."
source: "Zapier"
sourceUrl: "https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool"
draft: false
---

## Summary

Zapier customers should rotate any API keys, tokens or passwords they entered directly into Zap steps. Zapier disclosed on 31 December 2026 that an unauthorized third party used a team member's account to access Looker, its internal analytics tool. The intruder queried customer records and Zap configuration data between 30 March and 27 July 2026.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Which credentials may be exposed? | Treat as exposed | API keys, bearer tokens, authorization headers and passwords entered into Webhooks, Code by Zapier including StoreClient, URLs or other Zap steps |
| Does deleting an old Zap help? | No | Configuration data from paused and deleted Zaps was included in the queried dataset |
| Were standard App Connections exposed? | No evidence | Rotate credentials stored only through App Connections if the same credential was also entered directly into a Zap step |
| What other data was queried? | Confirmed by Zapier | Customer names, email addresses, hashed passwords and some support ticket content |
| Were Zap execution payloads accessed? | No evidence | Zapier also found no evidence that the intruder logged directly into customer Zapier accounts |
| How many customers are affected? | Unknown | Zapier is still determining the scope |
| How was the employee account compromised? | Not stated | The bulletin names no actor and no CVE |

Zapier suspended the account's access, revoked associated sessions and enforced SSO and multi-factor authentication on its internal analytics tools. Its forensic investigation is ongoing.

## Exploitation status

- **Status:** Actively Exploited. Zapier confirms unauthorized access and queries.
- **KEV:** no CVE was announced. Not in CISA KEV.
- **Confidence:** Medium. Zapier's own bulletin is the primary account; the press report below repeats its disclosure.

## Operator actions

1. Run Zapier's Credential Cleanup Tool, linked from the security bulletin. Zapier warns that the tool can miss credentials in web addresses or unusual headers and does not check deleted Zaps or older versions.
2. Review your records of paused and deleted Zaps and older workflow versions.
3. Rotate affected credentials at the issuing service, update dependent workflows and revoke the old credentials.
4. Store replacement credentials in standard App Connections. For custom API requests, use API by Zapier or a private app.
5. Check logs of connected services for unexpected API calls from 30 March 2026 onward.
6. Enable multi-factor authentication on Zapier accounts.

Related: [Foxit Admin Console breach](/signals/foxit-admin-console-entra-credentials-breach-dec-2026) exposed customer integration credentials.

## Sources

- [Zapier security bulletin, 31 December 2026](https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- [The Hacker News: Zapier breach](https://thehackernews.com/2027/01/zapier-breach-exposes-customer-records.html)
