---
title: "QuickFetch Supply Chain Card Skimming Hits DigiCert and Barnes & Noble Through Third-Party Scripts"
slug: "quickfetch-supply-chain-skimming-digicert-barnes-noble-dec-2026"
date: 2026-12-22
type: news
category: news
tags: [quickfetch, sansec, digicert, barnes-noble, supply-chain, skimmer, magecart, malware]
excerpt: "Sansec reports that the QuickFetch group compromised third-party scripts to skim payment cards: on 21 December 2026 it changed two Clarip-hosted scripts loaded by Barnes & Noble and sister sites, and on 22 December Sansec found a card skimmer on DigiCert's shopping cart injected through TransPerfect OneLink. QuickFetch has been active since at least June 2026. No CVE. Not in CISA KEV."
source: "Sansec"
sourceUrl: "https://sansec.io/research/quickfetch-supply-chain-attacks"
draft: false
---

## Summary

Sansec published research on 22 December 2026 on supply chain attacks by a group it calls QuickFetch against DigiCert and Barnes & Noble. The group attacked both through vendors whose scripts run on their sites. On DigiCert's shopping cart, Sansec found a skimmer that steals credit cards. QuickFetch has placed card skimmers on webshops since at least June 2026, moved to supply chain attacks in October, and moved to large retailers and ticket sellers in December. Sansec named the group after the loader it has used since November.

Status: **Actively Exploited**, based on Sansec's first-hand findings of compromised scripts and a live skimmer. No CVE applies. Not in CISA KEV catalog `2026.12.22`, checked on 23 December 2026.

## What is confirmed and what is not

| Question | Status | Notes |
|----------|--------|-------|
| Barnes & Noble scripts changed | Confirmed by Sansec | On 21 December the group changed two scripts hosted by Clarip, a privacy software provider. One ran on Barnes & Noble, SparkNotes and Paper Source, the other on Music & Arts and Musician's Friend. Sansec says both were reported and cleaned up the same day. |
| DigiCert checkout skimmer | Confirmed by Sansec | On 22 December Sansec found a QuickFetch card skimmer on DigiCert's shopping cart. The code came in through OneLink, a translation service by TransPerfect. |
| Data captured | Reported by Sansec, via BleepingComputer | BleepingComputer reports the skimmer captured card numbers, expiration dates, CVVs, names, addresses, phone numbers and email addresses, encrypted the data with an RSA public key and sent it out over WebRTC. |
| Earlier victims | Linked by Sansec | Sansec links earlier attacks, including Fandango, Gap, Lowe's and Spectrum, through the same RSA key, shared servers and domain registrations. |
| DigiCert specifically targeted | Sansec assessment | BleepingComputer reports Sansec found no malicious code in the configuration files of 77 other OneLink customers, which suggests DigiCert was specifically targeted. |
| How the scripts were altered | Suspected, not confirmed | Sansec suspects QuickFetch compromises legitimate JavaScript files hosted on Amazon S3, Microsoft Azure and Google Cloud using stolen credentials or misconfigurations. |

## Attack pattern

- Since October, most altered files were in cloud storage at Amazon S3, Microsoft Azure and Google Cloud, per Sansec's profile of the group.
- The skimmer is delivered by a loader script that fetches it from the attacker's server. Sansec lists Cloudflare Workers, Amazon S3 buckets, and since December six-letter .com domains hosted in Hong Kong as loader hosts.
- Sansec says the control server selusogrowh[.]com has been used since 21 December.
- Because the malicious code arrives through a trusted third-party script, it runs in the shopper's browser on the legitimate checkout page.

## Operator actions

1. Inventory every third-party script loaded on checkout and payment pages, including tag managers, translation services and privacy or consent tools.
2. Monitor third-party scripts for unexpected changes with file hashes, script integrity monitoring or a client-side security tool, and alert on new outbound destinations from checkout pages.
3. Use a Content Security Policy that limits which script sources and connection targets checkout pages may use.
4. Compare logs and observed domains against the indicators Sansec published with its research.
5. If a checkout page loaded a compromised script, treat payment data entered during the exposure window as at risk and follow your incident response and card brand obligations.

## Sources

- [Sansec: QuickFetch supply chain attacks hit DigiCert and Barnes & Noble, 22 December 2026](https://sansec.io/research/quickfetch-supply-chain-attacks)
- [BleepingComputer: DigiCert, Barnes & Noble sites compromised to steal credit cards, 23 December 2026](https://www.bleepingcomputer.com/news/security/digicert-barnes-and-noble-sites-compromised-to-steal-credit-cards/)
- [CISA Known Exploited Vulnerabilities JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
