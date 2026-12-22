---
title: "ClickDimensions Goes Offline as Customer App Secrets Are Abused Across 18 Tenants"
slug: "clickdimensions-customer-app-secrets-abused-dec-2026"
date: 2026-12-21
type: news
category: news
tags: [clickdimensions, click, entra-id, dataverse, credentials, supply-chain, huntress]
excerpt: "Click, formerly ClickDimensions, took its marketing platform offline on 21 December 2026 and told customers to delete its Entra ID client secret. Huntress reports abuse of ClickDimensions customer application secrets across 18 protected tenants since 18 December, with tokens issued for Dataverse, Azure Resource Manager and Microsoft Graph."
source: "ClickDimensions"
sourceUrl: "https://status.clickdimensions.com/incidents/ssjkfrq1f1h4"
draft: false
---

## Summary

If you use **Click**, formerly **ClickDimensions**, with Dynamics 365, delete the client secret on its Entra ID app registration now. Do not put a new one into Click until the company says it is safe. Click took the platform offline on 21 December 2026 while it investigates "unusual activity".

Huntress reports that a threat actor has abused ClickDimensions customer application secrets since 18 December, across **18 tenants** it protects. That is only Huntress's view, so the real number may be higher. Status: **Actively Exploited**.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Is the platform offline? | Confirmed | Click's status page, 21 December, 15:53 UTC |
| Are customer secrets being abused? | Reported by Huntress | 18 Huntress-protected tenants |
| What did attackers reach? | Reported by Huntress | Tokens for Dataverse, Azure Resource Manager and Microsoft Graph |
| Did they add persistence? | Reported in one tenant | They took over the app owner's password-only identity and added six secrets across three apps |
| Was Click itself breached? | Not confirmed | Click has not said how the secrets were exposed |
| Was customer data taken? | Not stated | Neither source gives a figure |

## Operator actions

1. **Online customers:** remove the client secret on the Click app registration in Microsoft Entra ID. Do not create or enter a replacement in Click yet.
2. **On-premises customers:** change the password on the service account Click uses.
3. Review the app's service principal sign-ins since 18 December for unfamiliar IPs and user agents.
4. Check for secrets or certificates you did not add, on this app and on every other app the same owner controls.
5. Secure the app owner's account. Reset the password, require MFA and review its recent activity.
6. Review Dataverse, Azure and Graph activity by the app. Compare it with the roles the app holds.

Indicators from Huntress:

- `38[.]179[.]74[.]0/24` and `149[.]126[.]93[.]0/24` (AS152179)
- `154[.]64[.]155[.]0/24` (AS215595)
- User agent `Python-urllib/3.12`. The Hacker News also lists `python-requests/2.34.2`

Those user agents are common in legitimate scripts. Use them together with the IP ranges.

## Related Signals

[Ivanti cloud ITSM credential theft](/signals/ivanti-cloud-itsm-credential-theft-storm-3429-dec-2026) follows the same pattern: a SaaS vendor's stored customer secrets used to sign in as an app. No source checked says the two are linked.

## Sources

- [ClickDimensions Status: service temporarily unavailable](https://status.clickdimensions.com/incidents/ssjkfrq1f1h4)
- [Huntress: thread on ClickDimensions secret abuse, 21 December 2026](https://x.com/HuntressLabs/status/2135095973110235579)
- [The Hacker News: ClickDimensions takes platform offline](https://thehackernews.com/2026/12/clickdimensions-takes-platform-offline.html)
