---
title: "Mixpanel Breach Through a Third-Party Open-Source Flaw Forces Credential Resets for Customers (Dec 2026)"
slug: "mixpanel-third-party-open-source-flaw-breach-dec-2026"
date: 2026-12-04
type: news
category: news
tags: [mixpanel, analytics, breach, credentials, supply-chain, saas]
excerpt: "Mixpanel says attackers exploited a vulnerability in third-party open-source software used by its web app and reached a subset of customers. Old API secrets, OAuth tokens and service accounts were invalidated and will not come back. Component, customer count and data exposed not disclosed. No CVE. Not in CISA KEV."
source: "Mixpanel"
sourceUrl: "https://www.mixpanelstatus.com/"
draft: false
---

## Summary

If you use **Mixpanel**, your old API credentials are dead and you should treat them as exposed. In a security update published on **4 December 2026**, Mixpanel said attackers exploited a vulnerability in "third-party, open-source software used by our web application" and gained unauthorized access affecting a subset of customers. It says it patched the flaw, blocked the access, signed out all users, rotated internal credentials, revoked third-party OAuth access, disabled project API secret authentication for the export and query APIs (service accounts only), and purged cached content. That update is quoted by BleepingComputer; Mixpanel declined to answer its follow-up questions.

The customer-visible side started earlier. From **1 December 14:42 PST** Mixpanel's status page described "an issue with authentication" on query and export endpoints. By 2 December it said previous API secrets, GDPR/OAuth tokens and service accounts "will not be restored". Fivetran's status page dates the first failing Mixpanel connections to **1 December 19:10 UTC**.

This is Mixpanel's second publicly reported incident in about a year, after the November 2025 SMS phishing breach.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Unauthorized access through a third-party open-source flaw | Confirmed by Mixpanel | Security update, 4 December, as quoted by BleepingComputer |
| Old credentials invalidated for good | Confirmed by Mixpanel | Status page: API secrets, GDPR/OAuth tokens and service accounts not restored |
| Start of the customer impact | 1 December | Mixpanel status 14:42 PST; Fivetran puts it at 19:10 UTC |
| Which open-source component or CVE | Not disclosed | |
| How many customers | Not disclosed | Mixpanel says affected customers were notified directly |
| What data was taken | Not disclosed | Mixpanel declined to say whether data was stolen |
| Project secret auth retirement | 3 March 2027 | Mixpanel status page, also repeated by Fivetran |

## Operator actions

1. Create new service accounts for every Query and Export API integration and update the integrations. Old ones will keep failing.
2. If you still use project API secrets, reset them now and plan the move to service accounts before 3 March 2027.
3. Reconnect OAuth integrations you trust; Mixpanel revoked them all.
4. Review Mixpanel audit logs for activity you do not recognise, and check downstream tools (ETL, BI, warehouse connectors) for failed or unusual pulls since 1 December.
5. Expect Mixpanel-themed phishing asking for credentials or payment. Mixpanel says it notified affected customers directly.

## Sources

- [Mixpanel status: Authentication issues affecting query/export endpoints (1 to 4 Dec 2026)](https://www.mixpanelstatus.com/)
- [Fivetran status: Mixpanel connections failing, API secret authentication is disabled](https://status.fivetran.com/incidents/874067a9-92e3-4d16-9af6-0a8af56faa16)
- [BleepingComputer: Mixpanel discloses new security breach impacting customers](https://www.bleepingcomputer.com/news/security/mixpanel-discloses-new-security-breach-impacting-customers/)
- [Mixpanel docs: Managing service accounts](https://docs.mixpanel.com/reference/service-accounts#managing-service-accounts)
