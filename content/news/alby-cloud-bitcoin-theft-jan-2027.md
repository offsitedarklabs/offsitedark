---
title: "Alby Confirms Bitcoin Theft From Some Alby Cloud Customers"
slug: "alby-cloud-bitcoin-theft-jan-2027"
date: 2027-01-01
type: news
category: news
tags: [alby, alby-hub, alby-cloud, bitcoin, breach, crypto]
excerpt: "Alby says attackers gained access to some of its systems and drained funds from some Alby Cloud customers. Alby shut down its services and is still investigating. The entry point and total losses are unknown. Actively Exploited. Not in CISA KEV."
source: "Alby"
sourceUrl: "https://alby.instatus.com/cmydvj1ps051a1rntr53c4q8j"
draft: false
---

## Summary

Alby Cloud customers should check with Alby about the state of their hosted wallets. Alby reported at 9:40 PM CST on 1 January 2027 (03:40 UTC on 2 January) that attackers had gained access to some of its systems and that hosted Alby Hub instances were affected. Alby later said funds had been drained from some Alby Cloud customers. Status: **Actively Exploited**. No CVE was announced. Not in CISA KEV.

## What is confirmed and what is not

| Question | Status | Notes |
|---|---|---|
| Did attackers access Alby systems? | Confirmed by Alby | Alby's status page says attackers gained access to some systems and hosted Alby Hub instances are affected |
| Were funds stolen? | Confirmed by Alby | Alby posted on 2 January that some Alby Cloud users are affected and funds have been drained |
| What did Alby shut down? | Confirmed by Alby | Alby shut down its services. The status page lists major outages for Alby Hub, Relay, Account Dashboard and APIs |
| How did the attackers get in? | Unknown | Alby has not described the entry point or named a vulnerability |
| How many customers lost funds, and how much? | Unknown | Alby has not given figures in the statements cited here. Third-party on-chain estimates are not confirmed by Alby |
| Who carried out the attack? | Unknown | Alby names no threat actor |

In its latest status update, at 10:38 AM CST on 2 January, Alby said it was still investigating and bringing services back up for unaffected users.

## Exploitation status

- **Status:** Actively Exploited. Alby confirms unauthorized access and theft of funds.
- **Self-hosted hubs:** The Hacker News reports that Alby advised self-hosted Alby Hub users with a connected Alby account to shut down their Hub as a precaution. Alby has not said that any self-hosted hub lost funds.
- **KEV:** not in CISA KEV catalog `2026.12.31`, checked 2 January 2027.
- **Confidence:** Medium. Both primary statements come from Alby.

## Operator actions

1. Alby Cloud users: contact `support@getalby.com` as Alby instructs. Alby says it will contact affected users directly.
2. Never share a seed phrase or password with anyone claiming to help with this incident.
3. Self-hosted users with a connected Alby account should follow the precaution reported above and shut down the Hub until Alby says it is safe.
4. Check Alby's status page for updates before returning hosted services to use. Record any unexpected payments and preserve the relevant logs.

## Sources

- [Alby Status: security incident in services infrastructure](https://alby.instatus.com/cmydvj1ps051a1rntr53c4q8j)
- [Alby on X, 2 January 2027](https://x.com/getAlby/status/2139309567246848318)
- [The Hacker News: Alby bitcoin theft](https://thehackernews.com/2027/01/alby-confirms-bitcoin-theft-from-cloud.html)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
