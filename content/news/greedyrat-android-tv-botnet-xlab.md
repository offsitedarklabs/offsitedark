---
title: "GreedyRat: XLab Tracks Android TV Box Botnet Monetizing Bandwidth and Cloud Phones"
slug: "greedyrat-android-tv-botnet-xlab"
date: 2026-11-30
type: news
category: news
tags: [greedyrat, botnet, android-tv, proxyjacking, xlab, qianxin]
excerpt: "QiAnXin XLab details GreedyRat, a multi-year Android TV/box botnet; English write-up cites 450,000+ active nodes (28 Sep 2026 snapshot), 97.9% residential IPs, 660,000+ MACs; not in CISA KEV."
source: "QiAnXin XLab"
sourceUrl: "https://blog.xlab.qianxin.com/greedyrat-turns-android-tv-boxes-into-a-money-printing-cloud-phone-farm-proxyjacking-empire/"
draft: false
---

## Summary

On **30 November 2026**, **QiAnXin XLab** published analysis of **GreedyRat**, a botnet focused on **Android TV boxes / projectors** and monetization via bandwidth-selling platforms and cloud-phone style abuse rather than classic DDoS-only tooling. XLab’s English report (cross-checked with the same-day Chinese companion) attributes scale from platform statistics tied to eight operator emails observed over months of tracking.

Snapshot figures **as stated by XLab** for **28 September 2026**: **more than 450,000** active infected nodes, **97.9%** residential IPs, and **more than 660,000** collected MAC addresses. Device examples named include T95MAX, T95N, MXQ PRO, A95X F3, HK1 RBOX, and hy320 projector (TXCZ firmware). PassiveDNS and sample dating lead XLab to infer activity back to at least **late 2022 / August 2023** samples — “lurking ~4 years” is their assessment, not an OFFSITE.DARK measurement.

## Details

- Investigation started from ELF sample `daemon12138` and infrastructure around `aibigdatausa[.]com` / related C2 naming (XLab; treat as investigator IOCs).
- Monetization model: abuse of legitimate commercial bandwidth / residential-proxy ecosystems and cloud-phone farm style use of infected boxes.
- OFFSITE.DARK does not reproduce implant configuration, exploit chains against boxes, or operational playbooks.

## Status

Primary reporting is XLab’s **30 November 2026** research posts. No CVE is required for this botnet tracking card.

## Mitigation

1. Do not expose Android TV boxes / cheap ARM STB management to the internet; segment IoT/TV networks.
2. Replace or factory-reset suspicious consumer TV boxes used on business networks; monitor outbound residential-proxy / unusual sustained egress.
3. Track XLab IOC updates if you operate related honeypots or DNS telemetry.

## Sources

- [XLab (EN) — GreedyRat Android TV monetization](https://blog.xlab.qianxin.com/greedyrat-turns-android-tv-boxes-into-a-money-printing-cloud-phone-farm-proxyjacking-empire/)
- [XLab (ZH) — companion analysis](https://blog.xlab.qianxin.com/greedyrat-large-scale-malicious-resource-monetization-through-the-abuse-of-legitimate-commercial-ecosystems/)
