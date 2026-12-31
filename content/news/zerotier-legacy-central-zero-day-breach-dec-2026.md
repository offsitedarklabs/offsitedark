---
title: "ZeroTier Breach Through a Legacy Central Zero-Day May Have Exposed Hosted Controller Keys"
slug: "zerotier-legacy-central-zero-day-breach-dec-2026"
date: 2026-12-24
type: news
category: news
tags: [zerotier, legacy-central, breach, zero-day, credentials, mfa]
excerpt: "ZeroTier says attackers used a previously unknown zero-day in Legacy Central to access its internal network, databases, limited billing data and possibly code repositories between 18 and 22 December 2026. Hosted controller keys may have been accessed. Recreate networks and reset MFA. No CVE. Not in CISA KEV."
source: "ZeroTier"
sourceUrl: "https://status.zerotier.com/posts/details/PEAUZTB"
draft: false
---

## Summary

ZeroTier detected unauthorized access to its systems on 21 December 2026 and disclosed it on 24 December at 5:00 PM PST. Its preliminary findings put the access between 18 and 22 December 2026. The attacker reached ZeroTier's internal network, databases and limited billing data, and potentially code repositories. ZeroTier says initial root cause analysis points to a previously unknown zero-day in the Legacy Central codebase, which is now patched. Status: **Actively Exploited** (zero-day used in a confirmed breach). No CVE has been published. Not in CISA KEV.

## What was exposed

| Item | ZeroTier's statement |
|---|---|
| Access window | 18 to 22 December 2026, detected 21 December |
| Systems reached | Internal network, databases, limited billing data, potentially code repositories |
| Hosted controller keys | The actor could have accessed them. ZeroTier cannot confirm they were accessed and has no evidence of it |
| Root cause | Initial analysis points to a zero-day in Legacy Central, now patched. The flaw was not described |
| Not affected | ZeroTier-hosted root servers, self-hosted controllers, the ZeroTier One software and protocol, ZeroTier Quantum, and traffic inside ZeroTier networks |

Why the controller keys matter: ZeroTier says a sophisticated adversary holding them could change network configurations, including adding unauthorized devices to a customer's network. Network IDs are tied to the controller keys, so rebuilt controllers do not fix existing networks.

ZeroTier says this was not a supply chain attack on ZeroTier One, and that source code and binary distributions are unaffected. It rotated all credentials and keys, deployed new servers and is reporting the incident to law enforcement.

## Exploitation status

- **In the wild:** confirmed unauthorized access, per ZeroTier's own incident notice. No evidence so far that controller keys were used.
- **KEV:** no CVE, not in CISA KEV catalog `2026.12.31`.
- **Confidence:** High for ZeroTier's own statements. The nature of the zero-day is not public.

## Operator actions

1. If you use ZeroTier-hosted controllers, create a new network and move every device to it. Only networks created after 24 December 2026 at 5:00 PM PST use the new keys. Use the "Duplicate this Network" tool, then join and authorize each device.
2. Delete the old network only after you have confirmed devices connect over the new one, or you may lose access.
3. Reset ZeroTier MFA: remove the current setup, delete the entry from your authenticator app and enroll again. Turn MFA on if you never did.
4. Review each network for devices, administrators or settings you do not recognize. Paid plans have audit logs; New Central Free plans get 30-day audit logs until 1 February 2027.
5. Self-hosted controllers are not affected, per ZeroTier.

## Sources

- [ZeroTier status: December 21, 2026 data security incident](https://status.zerotier.com/posts/details/PEAUZTB)
- [ZeroTier support FAQ for the incident](https://docs.zerotier.com/incident-support-faq/)
- [The Hacker News: ZeroTier discloses breach linked to suspected zero-day](https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html)
