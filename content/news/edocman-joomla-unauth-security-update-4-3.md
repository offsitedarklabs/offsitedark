---
title: "EDocman for Joomla 4.3: unauth SQLi and download ACL fixes"
slug: "edocman-joomla-unauth-security-update-4-3"
date: 2026-12-01
type: news
category: news
tags: [joomla, edocman, joomdonation, sqli, access-control, cve-2026-136336, cve-2026-133348, cve-2026-133351]
excerpt: "EDocman before 4.3: unauth SQLi (CVE-2026-136336 / CVE-2026-133348, CVSS 4.0 8.7 score) and download ACL bypass (CVE-2026-133351). Vendor fix Edocman 4.3. Not in CISA KEV."
source: "JoomDonation"
sourceUrl: "https://joomdonation.com/forum/edocman/83181-edocman-4-3-released---important-security-update.html"
draft: false
---

## Summary

JoomDonation released **Edocman 4.3** as an important security update for the Joomla document-management extension, citing multiple issues in older trains spanning database query handling, download access control, upload/save workflows, and related paths. Same-day CVE assignments covering unauthenticated impact include **CVE-2026-136336** and **CVE-2026-133348** (SQLi; CVSS **4.0 8.7** score each) and **CVE-2026-133351** (download access-control bypass). **Not in CISA KEV** (catalog 2026.11.30).

## Details

Vendor forum post ([Edocman 4.3 Released — Important Security Update](https://joomdonation.com/forum/edocman/83181-edocman-4-3-released---important-security-update.html)): upgrade all older Edocman installs after backup; changelog highlights SQL injection protection and download access-control improvements.

CVE summaries (cve.now / CVE records):

- **CVE-2026-136336** — unauth SQLi via user-documents sorting `ORDER BY` without allowlist (versions **1.0–4.2**).
- **CVE-2026-133348** — unauth SQLi in mass-download document IDs not cast before query use (&lt; **4.3**).
- **CVE-2026-133351** — unauth download of restricted documents via a request parameter that skipped access checks (&lt; **4.2** per that record’s title line; confirm against 4.3 release notes for your build).

## Status

Vendor fix: **Edocman 4.3**. CVE rows published **2026-12-01**. Not in KEV.

## Mitigation

Back up the site and upgrade to **Edocman 4.3**. Prioritize internet-facing document libraries still on 4.2.x or earlier.

## Sources

- [JoomDonation forum — Edocman 4.3 security update](https://joomdonation.com/forum/edocman/83181-edocman-4-3-released---important-security-update.html)
- [CVE.org — CVE-2026-136336](https://www.cve.org/CVERecord?id=CVE-2026-136336)
- [CVE.org — CVE-2026-133348](https://www.cve.org/CVERecord?id=CVE-2026-133348)
- [CVE.org — CVE-2026-133351](https://www.cve.org/CVERecord?id=CVE-2026-133351)
