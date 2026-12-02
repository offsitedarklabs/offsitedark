---
title: "easyDNS data breach (November 2026)"
slug: "easydns-data-breach-nov-2026"
date: 2026-11-27
type: news
category: news
tags: [easydns, breach, dns, aws, incident]
excerpt: "easyDNS confirmed unauthorized AWS access on 26 November 2026 exposing customer contact data and unsalted easyMail password hashes; domains and DNS stayed up. Founder post 27 November; not in CISA KEV."
source: "easyDNS"
sourceUrl: "https://easydns.com/blog/easydns-data-breach/"
draft: false
---

## Summary

On **27 November 2026** easyDNS founder Mark E. Jeftovic posted **[easyDNS Data Breach](https://easydns.com/blog/easydns-data-breach/)**. On the morning of **26 November**, easyDNS detected unauthorized login to its AWS account and reports of unauthorized use of some customers’ **BYOK** keys stored for **easyRoute53**. By about **5 p.m. ET** forensics identified the entry point; the breach extended beyond AWS keys. Domains, DNS, email, SSL certs, and web forwarding were **not** operationally impacted; easyRoute53 integration was taken offline temporarily. The company states the incident was **not** related to php2shell (**CVE-2026-109618 / CVE-2026-109619** — [dedicated Signal](/signals/php2shell-unauth-rce-cve-2026-109618)).

## What was exposed (vendor list)

May include, varying by customer: name; email; phone/fax; limited billing metadata (last 4 of card, expiry, postal code, billing contact — **no full card numbers**; Stripe/PayPal process cards). If **easyMail** was enabled: mailbox address and **unsalted SHA256** password hashes (plaintext passwords were not stored; weaker passwords may be crackable).

**Not** exposed per vendor: control-panel passwords/hashes; REST API keys and Argon2id hashes; DYN tokens and salted hashes; secret question/answer pairs and recovery codes. Forced control-panel password resets on next login anyway.

## Operator actions (vendor)

1. Change **easyMail** mailbox passwords if that service is used.
2. Watch for phishing; contact data may be in attacker hands.
3. Follow easyDNS support / founder guidance for account resets; rotate any BYOK AWS keys that were stored for easyRoute53 (vendor also posted an urgent rotate advisory).

## Sources

- [easyDNS Data Breach — Mark E. Jeftovic, 27 November 2026](https://easydns.com/blog/easydns-data-breach/)
