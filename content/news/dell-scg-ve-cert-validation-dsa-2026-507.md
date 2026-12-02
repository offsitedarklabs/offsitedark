---
title: "Dell Secure Connect Gateway VE improper cert validation (DSA-2026-507 / CVE-2026-81068)"
slug: "dell-scg-ve-cert-validation-dsa-2026-507"
date: 2026-11-30
type: news
category: news
tags: [dell, secure-connect-gateway, certificate, dsa-2026-507, cve-2026-81068]
excerpt: "DSA-2026-507: Dell SCG Virtual Edition before 5.36.00.16 improper certificate validation. CVSS 3.1 9.1 score. Upgrade to 5.36.00.16. Not in CISA KEV."
source: "Dell"
sourceUrl: "https://www.dell.com/support/kbdoc/en-us/000534756/dsa-2026-507-security-update-for-dell-secure-connect-gateway-virtual-edition-multiple-vulnerabilities-version-2"
draft: false
---

## Summary

**DSA-2026-507** covers Dell **Secure Connect Gateway — Virtual Edition** versions **prior to 5.36.00.16**. Lead CVE **CVE-2026-81068** is an improper certificate validation issue; CNA CVSS **3.1 9.1** score. Vendor remediation target cited by the CVE record / cve.now: **5.36.00.16**. Published into tracking feeds **2026-11-30**. **Not in CISA KEV** (catalog 2026.11.30).

## Details

CVE text: SCG VE before **5.36.00.16** contains improper certificate validation; impact described as denial of service and information exposure. Dell’s KB for DSA-2026-507 (doc id **000534756**) is the primary bulletin; the HTML KB returned **HTTP 403** from this research host, so version/fix claims above are taken from the CVE record and cve.now’s vendor-advisory citation rather than a freshly scraped KB body. Treat the live Dell KB as authoritative for the full multi-CVE package list under DSA-2026-507.

## Status

Fixed train **5.36.00.16** per CVE/advisory metadata. Not in KEV. Dell KB not re-readable here due to access restriction — re-check the KB before closing change tickets.

## Mitigation

Upgrade Secure Connect Gateway Virtual Edition to **5.36.00.16** or later per DSA-2026-507. Confirm any sibling CVEs in the same DSA against the Dell bulletin once accessible.

## Sources

- [Dell DSA-2026-507 KB 000534756](https://www.dell.com/support/kbdoc/en-us/000534756/dsa-2026-507-security-update-for-dell-secure-connect-gateway-virtual-edition-multiple-vulnerabilities-version-2)
- [CVE.org — CVE-2026-81068](https://www.cve.org/CVERecord?id=CVE-2026-81068)
- [cve.now — CVE-2026-81068](https://cve.now/CVE-2026-81068)
