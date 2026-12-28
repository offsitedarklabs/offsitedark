---
title: "EVE Online Breach: Stolen Login-Service Credential Links Characters to Real Players"
slug: "eve-online-fenris-account-data-breach-dec-2026"
date: 2026-12-11
type: news
category: news
tags: [eve-online, fenris-creations, gaming, breach, credentials, incident]
excerpt: "Fenris Creations, formerly CCP Games, says a third party took an internal credential for the EVE Online login service from one of its websites on 5 December and scraped account data at scale until 9 December. Emails, usernames and character names for most accounts, plus full name and date of birth for some older accounts, were taken. No passwords or payment data. No CVE. Not in CISA KEV."
source: "Fenris Creations"
sourceUrl: "https://www.eveonline.com/news/view/important-eve-online-security-update-11-december-2026"
draft: false
---

## Summary

On **11 December 2026** Fenris Creations (formerly CCP Games) disclosed a breach of **EVE Online** and **EVE Vanguard** account data. On **Saturday 5 December** a third party "obtained an internal credential for our login service from one of our websites and used it to collect account information at scale". Fenris found it on **Wednesday 9 December**, closed the hole and replaced the credential across its systems the same day.

For most accounts the data taken is **email address, account username and character names**. For some accounts, mostly created **before June 2019**, it also includes **full name and date of birth**. Fenris says passwords, payment information and access to characters, assets and ISK were not involved, and it has found no evidence of account takeover.

The problem is the combination. The dataset ties alts to each other, to the email address behind them and, for older accounts, to a real name. In a game where spy and neutral alts are part of the politics, that is the damage. Fenris says a character rename does not help because the character ID stays the same.

No CVE is involved, so CISA KEV does not apply.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Breach of account data | Confirmed by Fenris | Credential for the login service taken from one of its websites, 5 December 2026 |
| Detection and containment | Confirmed by Fenris | Found 9 December, credential replaced and vulnerability closed that day |
| Data for most accounts | Confirmed | Email, account username, character names |
| Full name and date of birth | Confirmed for some accounts | Mostly accounts created before June 2019. Some coverage describes this as all players; Fenris does not |
| Passwords, payment data | Not involved, per Fenris | FAQ: billing data was not touched |
| Account takeovers | None found, per Fenris | |
| Number of affected players | Not disclosed | |
| Which website, how the credential leaked | Not disclosed | |
| Attacker, extortion, data leak | Unknown | No public leak seen as of 12 December |
| Regulator | Icelandic Data Protection Authority being notified, per Fenris | |
| Steam-registered accounts | Only data on the EVE account, per the FAQ | Fenris receives no personal data from Steam |

## Why it matters

A service credential sitting where a website could hand it over gave bulk read access to the identity store. That pattern shows up in most "no passwords taken" breaches: the attacker does not need passwords when an internal API key can pull every profile. For players the risk is targeted phishing and doxxing, not lost ISK.

## User actions

1. Turn on two-factor authentication for your EVE account and for the email account behind it. Fenris notes many past EVE account thefts started with a compromised email.
2. If your EVE password is used anywhere else, change it there and on EVE. Attackers now know which addresses have EVE accounts and will try leaked passwords.
3. Treat anyone who uses your real name or character names to look trustworthy, in game, on Discord or by email, as a likely phisher. Fenris will never ask for passwords, authenticator codes or payment details.
4. Do not click login links in mail. Open the launcher or type eveonline.com.
5. If a service uses your date of birth as a security answer and yours was exposed, change that answer.
6. Notification emails come from `no-reply@notice.ccpgames.com`, per the Fenris FAQ, and can land in spam.

## Sources

- [EVE Online: Important EVE Online Security Update, 11 December 2026](https://www.eveonline.com/news/view/important-eve-online-security-update-11-december-2026)
- [EVE Online Forums: December 11 Security Update FAQ (12 December 2026)](https://forums.eveonline.com/t/december-11-security-update-faq/523714)
- [BleepingComputer: EVE Online data breach exposes players' real-world identities (12 December 2026)](https://www.bleepingcomputer.com/news/security/eve-online-data-breach-exposes-players-real-world-identities/)
