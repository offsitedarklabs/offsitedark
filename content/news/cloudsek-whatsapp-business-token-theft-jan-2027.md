---
title: "CloudSEK Reports Theft of More Than 23,900 WhatsApp Business Access Tokens"
slug: "cloudsek-whatsapp-business-token-theft-jan-2027"
date: 2027-01-02
type: news
category: news
tags: [cloudsek, whatsapp, whatsapp-business, meta, credentials, breach, agents]
excerpt: "CloudSEK reports an ongoing campaign that took at least 23,926 Meta access tokens from WhatsApp Business users and their providers, potentially affecting more than 16,000 organisations. Revoke and replace tokens and check webhook settings. Actively Exploited. Not in CISA KEV."
source: "CloudSEK"
sourceUrl: "https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed"
draft: false
---

## Summary

Businesses that send WhatsApp messages through Meta's API or a business solution provider should audit their access tokens now. CloudSEK published a report on 2 January 2027 describing an ongoing campaign that collected WhatsApp Business credentials. With sufficient permissions, an attacker can send messages from the real number of a business or government agency and can redirect customer replies. Status: **Actively Exploited**. No CVE was announced. Not in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| How much was taken? | Reported by CloudSEK | At least 23,926 Meta access tokens and 68,471 WhatsApp Business Account IDs. More than 16,000 organisations are potentially affected |
| Which providers were targeted? | Reported by CloudSEK | More than 90 business solution providers were targeted and more than 55 potentially compromised |
| Was WhatsApp itself breached? | No, per CloudSEK | The campaign targets business partners and the businesses using them. CloudSEK says personal WhatsApp accounts are safe |
| Are all stolen tokens usable? | Not established | CloudSEK does not claim every credential is valid or every named organisation was abused. It checked one token and found a valid system user token with no expiry |
| Who is responsible? | Unknown | CloudSEK says a human operator set goals for AI agents that carried out much of the work. It names no threat actor |

CloudSEK identified more than 13 ways the attacker gained initial access. It says compromising a provider had the widest effect, because one flaw at a provider can expose many customers. The stolen data also included login credentials and API keys for provider platforms.

The impact scenarios CloudSEK describes include fake bank app updates, false government messages and reading exposed chats. These are possible uses of the stolen access, not confirmed incidents in every case.

## Exploitation status

- **Status:** Actively Exploited. CloudSEK reports that credentials were exfiltrated and that the attack is ongoing.
- **Token risk:** Meta access tokens are bearer credentials. Some system user tokens never expire, so an old leak can remain usable.
- **KEV:** not in CISA KEV catalog `2026.12.31`, checked 2 January 2027.
- **Confidence:** Medium. One primary source, CloudSEK's report.

## Operator actions

1. List every system user, Meta app, provider and partner with access to your WhatsApp Business accounts. Save the current webhook and app subscription settings.
2. Rotate exposed app secrets, then revoke and replace tokens. Start with tokens that do not expire.
3. Review message templates, suspicious outgoing messages, webhook changes and administrator changes.
4. Ask your provider whether you were exposed and how it stores and rotates tokens. Scan code history, Postman collections, containers, storage buckets and CI/CD systems for secrets.
5. Providers: fix known vulnerabilities, preserve logs, end active sessions and rotate customer tokens and API keys that may be exposed. Review recently added authenticators and notify affected customers.
6. Limit token permissions, set rotation dates and alert on webhook changes.
7. Tell staff and customers not to share one-time codes, PINs or card numbers over chat, even with a verified account, and to confirm payment requests through another official channel.

## Sources

- [CloudSEK: large-scale attack on WhatsApp Business partners](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)
- [The Hacker News: WhatsApp Business token theft](https://thehackernews.com/2027/01/hackers-harvest-23900-whatsapp-business.html)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
