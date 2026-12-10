---
title: "Latitude.sh Breach: Megaport Says 20 Customer Servers Accessed, 5 Compromised"
slug: "latitude-sh-megaport-breach-bare-metal-servers-dec-2026"
date: 2026-12-07
type: news
category: news
tags: [latitude-sh, megaport, breach, cloud, bare-metal, credentials, hosting]
excerpt: "Megaport told the ASX on 9 December 2026 that logs for about 13,000 of 16,000+ Latitude.sh customer servers show 20 physical servers accessed and 5 compromised, plus access to a back-office database with limited customer data. Credentials were reset and VMs suspended. No CVE, not in CISA KEV."
source: "Megaport"
sourceUrl: "https://status.latitude.sh/"
draft: false
---

## Summary

Latitude.sh, the bare-metal and VM hosting platform owned by Megaport, has been dealing with an intrusion since at least **7 December 2026**. Its status page shows virtual machines turned off at 20:50 UTC that day and API and control plane access restricted.

On **9 December 2026** Megaport filed an ASX announcement with numbers. After analysing logs for about **13,000** of its more than **16,000** active customer servers, it found **20 physical servers had been accessed, and 5 had been compromised**. A back-office database containing limited customer information "appears to have been accessed". The remaining servers are still being analysed, so these counts can grow.

No CVE is involved, so nothing applies to CISA KEV. Megaport has not said how the attacker got in.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Intrusion in the Latitude.sh environment | Confirmed by Megaport | ASX announcement 9 December 2026; status page incident from 7 December |
| Customer servers affected | Confirmed, partial | 20 physical servers accessed, 5 compromised, from logs of about 13,000 of 16,000+ servers |
| Customer data | Reported by Megaport | A back-office database with "limited customer information" appears to have been accessed. Data fields and whether anything was copied are not stated |
| Active bare-metal servers | Reported by Megaport | Remain operational |
| Virtual machines and API | Reported by Latitude.sh | VM access suspended; API and portal back online with limited functionality at the 9 December updates; VM restoration not yet started per BleepingComputer |
| Megaport network | Reported by Megaport | Runs on separate systems, not impacted |
| Entry point and actor | Not stated | Outside forensic specialists engaged, Australian Cyber Security Centre notified |
| Crypto wallet theft | Unconfirmed | One customer posted on X that wallets were drained where keys were kept on the server (as reported by Unchained). Megaport's filing does not mention it |

## Operator actions

Latitude.sh's own recommendation to all customers:

1. Change the root password on every server.
2. Review SSH keys for unexpected entries in `authorized_keys`.
3. Rotate secrets kept on your servers.
4. Monitor your account and servers for suspicious activity.

Also, if you run Latitude.sh servers:

- Treat any private key, API token or wallet seed stored on a Latitude.sh server as exposed until you have checked that server's auth logs. Move signing keys off hosted disks.
- Rotate your Latitude.sh API tokens and control plane credentials, and check that the account has no unexpected users or API keys.
- Pull the auth log, shell history and recent logins for each server and look for logins you do not recognize since 7 December.

## Sources

- [Latitude.sh status page: incident updates from 7 to 9 December 2026](https://status.latitude.sh/)
- [Megaport ASX announcement, "Cyber Security Incident", 9 December 2026 (Listcorp copy)](https://www.listcorp.com/asx/mp1/megaport-limited/news/cyber-security-incident-3449570.html)
- [Reuters: Australia's Megaport says 5 of 20 servers compromised in cybersecurity incident](https://www.reuters.com/world/asia-pacific/australias-megaport-says-20-servers-accessed-cybersecurity-incident-2026-12-09/)
- [BleepingComputer: Bare metal host Latitude.sh breach led to customer server hacks](https://www.bleepingcomputer.com/news/security/bare-metal-host-latitudesh-breach-led-to-customer-server-hacks/)
- [Unchained: Megaport discloses Latitude.sh breach a day after a user said wallets were drained](https://unchainedcrypto.com/megaport-discloses-latitude-sh-breach-a-day-after-a-user-said-wallets-were-drained/)
