---
title: "Ivanti Takes Cloud ITSM Offline After Stolen Integration Secrets Are Used Against Microsoft 365"
slug: "ivanti-cloud-itsm-credential-theft-storm-3429-dec-2026"
date: 2026-12-21
type: news
category: news
tags: [ivanti, itsm, breach, credentials, entra-id, microsoft-graph, storm-3429, artex, supply-chain]
excerpt: "Ivanti suspended its cloud ITSM service on 21 December 2026 after a database of customer integration credentials was accessed. Microsoft tracks the follow-on abuse of Entra ID application credentials as Storm-3429, and Nomios confirmed successful sign-ins followed by suspicious Microsoft Graph activity. Rotate every secret shared with the platform."
source: "Ivanti"
sourceUrl: "https://status.ivanticloud.com/incidents/7s1snlgcr914"
draft: false
---

## Summary

If your organization connected anything to **Ivanti cloud ITSM**, rotate those credentials now. Do not wait for the service to come back. Ivanti suspended the service at 03:22 UTC on 21 December 2026 "to contain a security incident". It was still suspended in the 05:03 UTC update on 22 December.

Nomios UK, relaying Ivanti's advisory, says a database of credentials shared with ITSM was accessed and that some have been used against a limited number of environments. Microsoft tracks the campaign as **Storm-3429** and has seen it since 19 December. Status: **Actively Exploited**.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Is the service down? | Confirmed | Ivanti's status page lists 13 affected landscapes |
| Were stored credentials accessed? | Confirmed by Ivanti, per Nomios | Ivanti's full advisory needs a login, so it was not read directly here |
| Were they used against customers? | Confirmed | Nomios saw successful application sign-ins, then suspicious Microsoft Graph requests. Microsoft reports reconnaissance, mailbox searches and persistent access |
| How many customers? | Not public | Ivanti says a limited number |
| How did the attacker get in? | Not public | Ivanti does not currently believe a zero-day was used, per Nomios |
| Was AI tooling used? | Assessed | Microsoft assesses an agentic offensive framework was used. Ivanti names ARTEX, per Nomios |

## Timeline

- **17 December:** first suspicious activity in the WAZ environment, per Ivanti via Nomios.
- **19 December, 15:49 UTC:** Ivanti discloses a security matter in WAZ and says it has disabled access there. Microsoft dates the campaign from this day.
- **20 December, about 01:38 UTC:** Nomios starts seeing attempts to use ITSM integration credentials. Activity reaches other environments.
- **21 December, 03:22 UTC:** Ivanti suspends ITSM.

## Why MFA does not stop this

These integrations sign in as an application with a client secret. There is no user and no MFA prompt. Whoever holds the secret gets whatever the app was granted, such as `Mail.ReadWrite` or `Directory.Read.All`.

## Operator actions

1. List every credential you gave Ivanti ITSM: Entra app secrets, mailbox and SMTP passwords, LDAP bind accounts, SSO certificates, API keys and database logins.
2. Rotate email and identity credentials first, then the rest. Confirm the old secrets no longer work.
3. Review `AADServicePrincipalSignInLogs` from 17 December onward. Look for new source IPs, invalid-secret failures, and a success soon after failures.
4. Match those sign-ins to `MicrosoftGraphActivityLogs`. Check requests to `/users`, `/directoryRoles`, `/messages` and `/mailFolders`.
5. Look for credentials added to your applications that nobody on your team created. Rotating the original secret does not remove those.
6. Cut each app's permissions to what it needs, and preserve logs before they age out.

Ivanti-published IPs, as reproduced by Nomios: `43[.]135[.]41[.]35`, `43[.]135[.]19[.]148`, `43[.]129[.]162[.]44`, `43[.]135[.]87[.]132`, `43[.]135[.]15[.]21`, `43[.]132[.]198[.]185`, `43[.]132[.]192[.]10`, `101[.]32[.]202[.]214`, `124[.]156[.]107[.]54`, `43[.]159[.]193[.]195`, `129[.]226[.]67[.]248`, `150[.]109[.]104[.]46`, `101[.]32[.]207[.]229`. The list is incomplete, and a match alone does not prove compromise.

## Related Signals

- [ClickDimensions customer secrets abused across 18 tenants](/signals/clickdimensions-customer-app-secrets-abused-dec-2026): similar abuse in the same week. No source checked links the two.
- [Okta on O-UNC-103 and ARTEX](/signals/okta-o-unc-103-artex-attacks-chipmakers-media-dec-2026)
- [FBI FLASH on ARTEX intrusions](/signals/artex-fbi-flash-agentic-intrusions)

## Sources

- [Ivanti Cloud Status: ITSM down](https://status.ivanticloud.com/incidents/7s1snlgcr914)
- [Ivanti Cloud Status: earlier WAZ disruption](https://status.ivanticloud.com/incidents/25bwc1m88sl6)
- [Microsoft Threat Intelligence: Storm-3429 post, 21 December 2026](https://x.com/MsftSecIntel/status/2135135786915807389)
- [Nomios UK: Ivanti ITSM incident, SOC findings and guidance](https://www.nomios.co.uk/news-blog/ivanti-itsm-incident-nomios-soc-findings-guidance/)
- [The Hacker News: Ivanti takes cloud ITSM offline](https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html)
